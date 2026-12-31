import { type Cell, EMPTY, type Position, STEEL } from './cave/cell';
import { parseCave } from './cave/parse';
import { Random } from './random';
import { type CaveSettings, DEFAULT_SETTINGS } from './settings';
import type { CaveTheme, Command, GameEvent, GameState, Level, LevelStatus, PlayerStatus } from './types';

export interface Player {
  x: number;
  y: number;
  status: PlayerStatus;
  push: { direction: Command; ticks: number };
}

export const noPush = (): Player['push'] => ({ direction: 'none', ticks: 0 });

export class World implements GameState {
  readonly theme: CaveTheme;
  readonly width: number;
  readonly height: number;
  readonly diamondsNeeded: number;
  readonly pointsPerDiamond: number;
  readonly settings: CaveSettings;
  readonly players: Player[];
  readonly random: Random;
  ticks = 0;
  timeLeft: number;
  score = 0;
  diamondsCollected = 0;
  status: LevelStatus = 'playing';
  events: GameEvent[] = [];
  magicWallTicksLeft: number | undefined;

  private readonly cells: Cell[];
  private readonly updated = new Set<number>();
  private readonly origins = new Map<number, Position>();

  constructor(level: Level, seed = 1) {
    const cave = parseCave(level.map);
    this.theme = level.theme ?? 'mine';
    this.width = cave.width;
    this.height = cave.height;
    this.cells = cave.cells;
    this.players = cave.players.map((p) => ({ ...p, status: 'playing', push: noPush() }));
    this.random = new Random(seed);
    this.timeLeft = level.timeLimitTicks;
    this.diamondsNeeded = level.diamondsNeeded;
    this.pointsPerDiamond = level.pointsPerDiamond;
    this.settings = { ...DEFAULT_SETTINGS, ...level.settings };
  }

  get exitOpen(): boolean {
    return this.diamondsCollected >= this.diamondsNeeded;
  }

  get magicWallActive(): boolean {
    return (this.magicWallTicksLeft ?? 0) > 0;
  }

  startTick(): void {
    this.ticks++;
    this.events = [];
    this.updated.clear();
    this.origins.clear();
  }

  finish(status: 'won' | 'lost'): void {
    if (this.status !== 'playing') return;
    this.status = status;
    this.events.push(status);
  }

  cellAt(x: number, y: number): Cell {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return STEEL;
    return this.cells[y * this.width + x] ?? STEEL;
  }

  set(x: number, y: number, cell: Cell): void {
    this.cells[y * this.width + x] = cell;
    this.origins.delete(y * this.width + x);
  }

  move(from: Position, to: Position, cell: Cell): void {
    this.clear(from.x, from.y);
    this.set(to.x, to.y, cell);
    this.origins.set(to.y * this.width + to.x, from);
  }

  movedFrom(x: number, y: number): Position | undefined {
    return this.origins.get(y * this.width + x);
  }

  clear(x: number, y: number): void {
    this.set(x, y, EMPTY);
  }

  // Without this, an object that moved down or right would move again in the same scan.
  setUpdated(x: number, y: number, cell: Cell): void {
    this.set(x, y, cell);
    this.updated.add(y * this.width + x);
  }

  moveUpdated(from: Position, to: Position, cell: Cell): void {
    this.move(from, to, cell);
    this.updated.add(to.y * this.width + to.x);
  }

  isUpdated(x: number, y: number): boolean {
    return this.updated.has(y * this.width + x);
  }
}
