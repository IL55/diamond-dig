import type { Cell, Position } from './cell';
import { CELLS } from './characters';

export interface Cave {
  readonly width: number;
  readonly height: number;
  /** Row by row, from the top left. */
  readonly cells: Cell[];
  /** Start positions: player 1, then player 2 if there is one. */
  readonly players: readonly Position[];
}

/** Creates a cave from a text map. A line break before the first row or after the last is ignored. */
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
  return { width, height: rows.length, cells, players: starts.filter((p) => p !== undefined) };
}
