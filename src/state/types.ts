import type { Cell, Position } from './cave/cell';
import type { Difficulty } from './difficulty';
import type { Direction } from './directions';
import type { CaveSettings } from './settings';

export type GrabCommand = `grab-${Direction}`;
export type Command = Direction | GrabCommand | 'none';
export type LevelStatus = 'playing' | 'won' | 'lost';
export type GameEvent =
  | 'dig'
  | 'collect'
  | 'push'
  | 'land'
  | 'explode'
  | 'magic'
  | 'grow'
  | 'exitOpen'
  | 'extraLife'
  | 'lowTime'
  | 'won'
  | 'lost';
export type PlayerStatus = 'playing' | 'exited' | 'dead';

export type CaveTheme = 'mine' | 'space';

export interface Level {
  readonly map: string;
  readonly timeLimitTicks: number;
  readonly diamondsNeeded: number;
  // Needed at the hardest difficulty: as many as a solver could collect. Left out when the cave gives no more.
  readonly maxDiamondsNeeded?: number;
  readonly pointsPerDiamond: number;
  readonly settings?: Partial<CaveSettings>;
  readonly theme?: CaveTheme;
}

export interface PlayerState extends Position {
  readonly status: PlayerStatus;
}

export interface GameState {
  readonly theme: CaveTheme;
  readonly width: number;
  readonly height: number;
  readonly ticks: number;
  readonly timeLeft: number;
  readonly score: number;
  readonly diamondsCollected: number;
  readonly diamondsNeeded: number;
  readonly exitOpen: boolean;
  readonly magicWallActive: boolean;
  readonly status: LevelStatus;
  readonly players: readonly PlayerState[];
  readonly events: readonly GameEvent[];
  cellAt(x: number, y: number): Cell;
  movedFrom(x: number, y: number): Position | undefined;
}

export type CampaignStatus = 'playing' | 'levelWon' | 'lifeLost' | 'gameOver' | 'completed';

export interface CampaignState {
  readonly game: GameState;
  readonly difficulty: Difficulty;
  readonly status: CampaignStatus;
  readonly levelNumber: number;
  readonly levelCount: number;
  readonly lives: number;
  readonly ticksSinceExtraLife: number | undefined;
  readonly ticksSinceDeath: number | undefined;
  readonly score: number;
}
