import type { Cell, Position } from './cell';
import { CELLS } from './characters';
import { faceAlongWalls } from './facing';

export interface Cave {
  readonly width: number;
  readonly height: number;
  readonly cells: Cell[];
  readonly players: readonly Position[];
}

export function parseCave(map: string): Cave {
  const rows = map.replace(/^\r?\n|\r?\n$/g, '').split(/\r?\n/);
  const width = rows[0]?.length ?? 0;
  const cells: Cell[] = [];
  const starts: (Position | undefined)[] = [undefined, undefined];

  rows.forEach((row, y) => {
    if (row.length !== width) {
      throw new Error(`Row ${y + 1} has ${row.length} cells, expected ${width}`);
    }
    [...row].forEach((char, x) => {
      const cell = CELLS.get(char);
      if (!cell) throw new Error(`Unknown character "${char}" at row ${y + 1}, column ${x + 1}`);
      if (cell.kind === 'player') {
        if (starts[cell.player]) throw new Error(`Player ${char} appears more than once`);
        starts[cell.player] = { x, y };
      }
      cells.push(cell);
    });
  });

  if (!starts[0]) throw new Error('The map has no player 1');
  return {
    width,
    height: rows.length,
    cells: faceAlongWalls(cells, width),
    players: starts.filter((p) => p !== undefined),
  };
}
