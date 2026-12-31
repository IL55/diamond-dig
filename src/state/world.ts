import { type Cell, EMPTY, STEEL } from './cave/cell';
import { parseCave } from './cave/parse';
import type { Command, GameEvent, GameState, Level, LevelStatus, PlayerStatus } from './types';

export interface Player {
  x: number;
  y: number;
  status: PlayerStatus;
  /** How long the player has been pushing a boulder, and which way. */
  push: { direction: Command; ticks: number };
}

export const noPush = (): Player['push'] => ({ direction: 'none', ticks: 0 });

/** All the data of a running level. The files in rules/ change it; the view only sees GameState. */
export class World implements GameState {
  readonly width: number;
  readonly height: number;
  readonly diamondsNeeded: number;
  readonly pointsPerDiamond: number;
  readonly players: Player[];
  ticks = 0;
  timeLeft: number;
  score = 0;
  diamondsCollected = 0;
  status: LevelStatus = 'playing';
  events: GameEvent[] = [];

  private readonly cells: Cell[];
  private readonly updated = new Set<number>();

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

  /** Sets a cell that must not be updated again in this tick, so nothing moves twice. */
  setUpdated(x: number, y: number, cell: Cell): void {
    this.set(x, y, cell);
    this.updated.add(y * this.width + x);
  }

  isUpdated(x: number, y: number): boolean {
    return this.updated.has(y * this.width + x);
  }
}
