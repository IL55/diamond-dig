import { formatCave } from '../../../src/state/cave/format';
import { Game } from '../../../src/state/game';
import type { Command, Level } from '../../../src/state/types';

export function game(rows: string[], settings: Partial<Omit<Level, 'map'>> = {}): Game {
  return new Game({
    map: rows.join('\n'),
    timeLimit: 1000,
    diamondsNeeded: 1,
    pointsPerDiamond: 10,
    ...settings,
  });
}

/** Runs one tick per command for player 1. */
export function play(g: Game, ...commands: Command[]): Game {
  for (const command of commands) g.tick([command]);
  return g;
}

export const rows = (g: Game): string[] => formatCave(g).split('\n');

export const repeat = (command: Command, times: number): Command[] => Array(times).fill(command);
