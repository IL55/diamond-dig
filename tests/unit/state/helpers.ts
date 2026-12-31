import type { Cell, Position } from '../../../src/state/cave/cell';
import { formatCave } from '../../../src/state/cave/format';
import { FALL_DELAY_TICKS } from '../../../src/state/constants';
import { Game } from '../../../src/state/game';
import type { Command, Level } from '../../../src/state/types';

export function game(rows: string[], settings: Partial<Omit<Level, 'map'>> = {}): Game {
  return new Game({
    map: rows.join('\n'),
    timeLimitTicks: 1000,
    diamondsNeeded: 1,
    pointsPerDiamond: 10,
    ...settings,
  });
}

export function play(g: Game, ...commands: Command[]): Game {
  for (const command of commands) g.tick([command]);
  return g;
}

export const rows = (g: Game): string[] => formatCave(g).split('\n');

export const repeat = (command: Command, times: number): Command[] => Array(times).fill(command);

export function find(g: Game, kind: Cell['kind']): Position[] {
  const found: Position[] = [];
  for (let y = 0; y < g.height; y++) {
    for (let x = 0; x < g.width; x++) if (g.cellAt(x, y).kind === kind) found.push({ x, y });
  }
  return found;
}

export const untilLooseObjectsMove = repeat('none', FALL_DELAY_TICKS);
