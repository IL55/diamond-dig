import { type Cell, EMPTY, STEEL } from './cell';

export const CELLS: ReadonlyMap<string, Cell> = new Map<string, Cell>([
  [' ', EMPTY],
  ['.', { kind: 'dirt' }],
  ['#', { kind: 'wall' }],
  ['%', STEEL],
  ['o', { kind: 'boulder', falling: false, looseTicks: 0 }],
  ['*', { kind: 'diamond', falling: false, looseTicks: 0 }],
  ['E', { kind: 'exit' }],
  ['m', { kind: 'magicWall' }],
  ['w', { kind: 'growingWall' }],
  ['s', { kind: 'slime' }],
  ['a', { kind: 'amoeba' }],
  ['f', { kind: 'firefly', direction: 'left' }],
  ['b', { kind: 'butterfly', direction: 'down' }],
  ['1', { kind: 'player', player: 0 }],
  ['2', { kind: 'player', player: 1 }],
]);

const EXPLOSION_CHAR = 'x';

export function charFor(cell: Cell): string {
  switch (cell.kind) {
    case 'explosion':
      return EXPLOSION_CHAR;
    case 'player':
      return String(cell.player + 1);
    default:
      for (const [char, known] of CELLS) if (known.kind === cell.kind) return char;
      throw new Error(`No character for ${cell.kind}`);
  }
}
