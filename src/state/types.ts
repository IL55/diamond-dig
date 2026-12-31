import type { Cell, Position } from './cave/cell';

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
