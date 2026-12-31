import { type Cell, EMPTY, STEEL } from './cave/cell';
import { parseCave } from './cave/parse';
import { Random } from './random';
import type { Command, GameEvent, GameState, Level, LevelStatus, PlayerStatus } from './types';

export interface Player {
  x: number;
  y: number;
  status: PlayerStatus;
  push: { direction: Command; ticks: number };
}

export const noPush = (): Player['push'] => ({ direction: 'none', ticks: 0 });

export class World implements GameState {
  readonly width: number;
  readonly height: number;
  readonly diamondsNeeded: number;
  readonly pointsPerDiamond: number;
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

  constructor(level: Level, seed = 1) {
    const cave = parseCave(level.map);
    this.width = cave.width;
    this.height = cave.height;
    this.cells = cave.cells;
    this.players = cave.players.map((p) => ({ ...p, status: 'playing', push: noPush() }));
    this.random = new Random(seed);
    this.timeLeft = level.timeLimitTicks;
    this.diamondsNeeded = level.diamondsNeeded;
    this.pointsPerDiamond = level.pointsPerDiamond;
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
  }

  clear(x: number, y: number): void {
    this.set(x, y, EMPTY);
  }

  // Without this, an object that moved down or right would move again in the same scan.
  setUpdated(x: number, y: number, cell: Cell): void {
    this.set(x, y, cell);
    this.updated.add(y * this.width + x);
  }

  isUpdated(x: number, y: number): boolean {
    return this.updated.has(y * this.width + x);
  }
}
