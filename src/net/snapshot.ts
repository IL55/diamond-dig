import type { Cell } from '../state/cave/cell';
import type { CampaignState, GameState } from '../state/types';

type GameFields = Omit<GameState, 'cellAt' | 'movedFrom'>;

export type SharedMode = 'playing' | 'paused';

export interface Snapshot {
  readonly mode: SharedMode;
  readonly gameNumber: number;
  readonly campaign: Partial<CampaignState> & Omit<CampaignState, 'game' | 'ticksSinceExtraLife' | 'ticksSinceDeath'>;
  readonly game: GameFields;
  /** Every different cell once. `cells` refers to them with one character each, to keep messages small. */
  readonly palette: readonly Cell[];
  readonly cells: string;
  readonly moves: readonly (readonly [to: number, from: number])[];
}

const FIRST_CHAR = 0x30;

export function takeSnapshot(campaign: CampaignState, mode: SharedMode, gameNumber: number): Snapshot {
  const { difficulty, status, levelNumber, levelCount, lives, score, ticksSinceExtraLife, ticksSinceDeath, game } = campaign;
  return {
    mode,
    gameNumber,
    campaign: { difficulty, status, levelNumber, levelCount, lives, score, ticksSinceExtraLife, ticksSinceDeath },
    game: fieldsOf(game),
    ...cellsOf(game),
  };
}

function fieldsOf(game: GameState): GameFields {
  const { theme, width, height, ticks, timeLeft, score, diamondsCollected, diamondsNeeded } = game;
  const { exitOpen, magicWallActive, status, events } = game;
  const players = game.players.map(({ x, y, status }) => ({ x, y, status }));
  return {
    theme, width, height, ticks, timeLeft, score, diamondsCollected, diamondsNeeded,
    exitOpen, magicWallActive, status, events, players,
  };
}

function cellsOf(game: GameState): Pick<Snapshot, 'palette' | 'cells' | 'moves'> {
  const palette: Cell[] = [];
  const known = new Map<string, string>();
  const moves: [number, number][] = [];
  let cells = '';
  for (let y = 0; y < game.height; y++) {
    for (let x = 0; x < game.width; x++) {
      const cell = game.cellAt(x, y);
      const key = JSON.stringify(cell);
      let char = known.get(key);
      if (!char) {
        char = String.fromCharCode(FIRST_CHAR + palette.length);
        known.set(key, char);
        palette.push(cell);
      }
      cells += char;
      const from = game.movedFrom(x, y);
      if (from) moves.push([y * game.width + x, from.y * game.width + from.x]);
    }
  }
  return { palette, cells, moves };
}

export function cellIn({ palette, cells }: Snapshot, index: number): Cell | undefined {
  return palette[cells.charCodeAt(index) - FIRST_CHAR];
}
