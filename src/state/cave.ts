/** What a cave cell contains. Cells are never changed in place, only replaced. */
export type Cell =
  | { readonly kind: 'empty' | 'dirt' | 'wall' | 'steel' | 'exit' }
  | { readonly kind: 'boulder' | 'diamond'; readonly falling: boolean }
  | { readonly kind: 'player'; readonly player: number }
  | { readonly kind: 'explosion'; readonly ticksLeft: number };

export interface Position {
  readonly x: number;
  readonly y: number;
}

export interface Cave {
  readonly width: number;
  readonly height: number;
  /** Row by row, from the top left. */
  readonly cells: Cell[];
  /** Start positions: player 1, then player 2 if there is one. */
  readonly players: readonly Position[];
}

export const EMPTY: Cell = { kind: 'empty' };
export const STEEL: Cell = { kind: 'steel' };

const CELLS: ReadonlyMap<string, Cell> = new Map<string, Cell>([
  [' ', EMPTY],
  ['.', { kind: 'dirt' }],
  ['#', { kind: 'wall' }],
  ['%', STEEL],
  ['o', { kind: 'boulder', falling: false }],
  ['*', { kind: 'diamond', falling: false }],
  ['E', { kind: 'exit' }],
  ['1', { kind: 'player', player: 0 }],
  ['2', { kind: 'player', player: 1 }],
]);

const EXPLOSION_CHAR = 'x';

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

function charFor(cell: Cell): string {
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

/** Turns a cave back into text, for tests and debugging. */
export function formatCave(cave: {
  readonly width: number;
  readonly height: number;
  cellAt(x: number, y: number): Cell;
}): string {
  return Array.from({ length: cave.height }, (_, y) =>
    Array.from({ length: cave.width }, (_, x) => charFor(cave.cellAt(x, y))).join(''),
  ).join('\n');
}
