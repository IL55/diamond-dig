import { type Cell, EMPTY, type Position, STEEL, parseCave } from './cave';

export type Command = 'up' | 'down' | 'left' | 'right' | 'none';
export type LevelStatus = 'playing' | 'won' | 'lost';
/** Something that happened during a tick, so the view can react to it, for example with sound. */
export type GameEvent = 'dig' | 'collect' | 'push' | 'land' | 'explode' | 'exitOpen' | 'won' | 'lost';
export type PlayerStatus = 'playing' | 'exited' | 'dead';

export interface Level {
  readonly map: string;
  /** In ticks. */
  readonly timeLimit: number;
  readonly diamondsNeeded: number;
  readonly pointsPerDiamond: number;
}

export interface PlayerState extends Position {
  readonly status: PlayerStatus;
}

/** Everything the view may read. */
export interface GameState {
  readonly width: number;
  readonly height: number;
  readonly ticks: number;
  readonly timeLeft: number;
  readonly score: number;
  readonly diamondsCollected: number;
  readonly diamondsNeeded: number;
  readonly exitOpen: boolean;
  readonly status: LevelStatus;
  readonly players: readonly PlayerState[];
  /** What happened in the latest tick. */
  readonly events: readonly GameEvent[];
  /** Anything outside the cave is steel wall. */
  cellAt(x: number, y: number): Cell;
}

/** The speed the game is designed for. The view does the actual timing. */
export const TICKS_PER_SECOND = 8;
/** How many ticks a player must push before a boulder moves one cell. */
export const PUSH_TICKS = 3;
export const EXPLOSION_TICKS = 4;

const STEPS: Record<Exclude<Command, 'none'>, Position> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

interface Player {
  x: number;
  y: number;
  status: PlayerStatus;
  push: { direction: Command; ticks: number };
}

const noPush = (): Player['push'] => ({ direction: 'none', ticks: 0 });

export class Game implements GameState {
  readonly width: number;
  readonly height: number;
  readonly diamondsNeeded: number;
  ticks = 0;
  timeLeft: number;
  score = 0;
  diamondsCollected = 0;
  status: LevelStatus = 'playing';
  readonly players: Player[];
  events: GameEvent[] = [];

  private readonly cells: Cell[];
  private readonly pointsPerDiamond: number;
  /** Cells already updated in this tick, so nothing moves twice. */
  private readonly done = new Set<number>();

  constructor(level: Level) {
    const cave = parseCave(level.map);
    this.width = cave.width;
    this.height = cave.height;
    this.cells = cave.cells;
    this.players = cave.players.map((p) => ({ ...p, status: 'playing', push: noPush() }));
    this.timeLeft = level.timeLimit;
    this.diamondsNeeded = level.diamondsNeeded;
    this.pointsPerDiamond = level.pointsPerDiamond;
  }

  get exitOpen(): boolean {
    return this.diamondsCollected >= this.diamondsNeeded;
  }

  cellAt(x: number, y: number): Cell {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return STEEL;
    return this.cells[y * this.width + x] ?? STEEL;
  }

  /**
   * Advances one step, with one command per player. Players move first, in order,
   * then the cave is updated row by row from the top left.
   * After a loss the cave keeps moving, so explosions can finish, but players do not.
   */
  tick(commands: readonly Command[]): void {
    this.events = [];
    if (this.status === 'won') return;
    this.ticks++;
    this.done.clear();

    if (this.status === 'playing') {
      this.players.forEach((player, i) => this.movePlayer(player, i, commands[i] ?? 'none'));
      if (this.players.every((p) => p.status === 'exited')) {
        this.finish('won');
        return;
      }
    }

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) this.updateCell(x, y);
    }

    if (this.status === 'playing') {
      this.timeLeft--;
      if (this.timeLeft <= 0) this.finish('lost');
    }
  }

  private finish(status: 'won' | 'lost'): void {
    if (this.status !== 'playing') return;
    this.status = status;
    this.events.push(status);
  }

  private set(x: number, y: number, cell: Cell): void {
    this.cells[y * this.width + x] = cell;
    this.done.add(y * this.width + x);
  }

  private movePlayer(player: Player, index: number, command: Command): void {
    const push = player.push;
    player.push = noPush();
    if (player.status !== 'playing' || command === 'none') return;

    const step = STEPS[command];
    const x = player.x + step.x;
    const y = player.y + step.y;
    const target = this.cellAt(x, y);

    switch (target.kind) {
      case 'empty':
        break;
      case 'dirt':
        this.events.push('dig');
        break;
      case 'diamond':
        this.diamondsCollected++;
        this.score += this.pointsPerDiamond;
        this.events.push('collect');
        if (this.diamondsCollected === this.diamondsNeeded) this.events.push('exitOpen');
        break;
      case 'exit':
        if (!this.exitOpen) return;
        this.clear(player.x, player.y);
        player.x = x;
        player.y = y;
        player.status = 'exited';
        return;
      case 'boulder': {
        const canPush = step.y === 0 && !target.falling && this.cellAt(x + step.x, y).kind === 'empty';
        if (!canPush) return;
        const ticks = push.direction === command ? push.ticks + 1 : 1;
        if (ticks < PUSH_TICKS) {
          player.push = { direction: command, ticks };
          return;
        }
        this.cells[y * this.width + x + step.x] = target;
        this.events.push('push');
        break;
      }
      default:
        return;
    }

    this.clear(player.x, player.y);
    this.cells[y * this.width + x] = { kind: 'player', player: index };
    player.x = x;
    player.y = y;
  }

  private clear(x: number, y: number): void {
    this.cells[y * this.width + x] = EMPTY;
  }

  private updateCell(x: number, y: number): void {
    if (this.done.has(y * this.width + x)) return;
    const cell = this.cellAt(x, y);
    if (cell.kind === 'explosion') {
      this.set(x, y, cell.ticksLeft > 1 ? { kind: 'explosion', ticksLeft: cell.ticksLeft - 1 } : EMPTY);
    } else if (cell.kind === 'boulder' || cell.kind === 'diamond') {
      this.updateFalling(x, y, cell.kind, cell.falling);
    }
  }

  private updateFalling(x: number, y: number, kind: 'boulder' | 'diamond', falling: boolean): void {
    const below = this.cellAt(x, y + 1);
    if (below.kind === 'empty') {
      this.drop(x, y, x, y + 1, kind);
    } else if (falling && below.kind === 'player') {
      this.explode(x, y + 1);
    } else if (isRounded(below) && this.canRoll(x, y, -1)) {
      this.drop(x, y, x - 1, y, kind);
    } else if (isRounded(below) && this.canRoll(x, y, 1)) {
      this.drop(x, y, x + 1, y, kind);
    } else if (falling) {
      this.set(x, y, { kind, falling: false });
      this.events.push('land');
    }
  }

  private canRoll(x: number, y: number, side: -1 | 1): boolean {
    return this.cellAt(x + side, y).kind === 'empty' && this.cellAt(x + side, y + 1).kind === 'empty';
  }

  private drop(x: number, y: number, toX: number, toY: number, kind: 'boulder' | 'diamond'): void {
    this.clear(x, y);
    this.set(toX, toY, { kind, falling: true });
  }

  /** Destroys 3x3 cells, except steel walls and the exit. */
  private explode(centreX: number, centreY: number): void {
    this.events.push('explode');
    for (let y = centreY - 1; y <= centreY + 1; y++) {
      for (let x = centreX - 1; x <= centreX + 1; x++) {
        const cell = this.cellAt(x, y);
        if (cell.kind === 'steel' || cell.kind === 'exit') continue;
        if (cell.kind === 'player') {
          const player = this.players[cell.player];
          if (player) player.status = 'dead';
          this.finish('lost');
        }
        this.set(x, y, { kind: 'explosion', ticksLeft: EXPLOSION_TICKS });
      }
    }
  }
}

/** Objects roll off these cells, but not off something that is still falling. */
function isRounded(cell: Cell): boolean {
  return cell.kind === 'wall' || ((cell.kind === 'boulder' || cell.kind === 'diamond') && !cell.falling);
}
