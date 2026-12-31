/** What a cave cell contains. Cells are never changed in place, only replaced. */
export type Cell =
  | { readonly kind: 'empty' | 'dirt' | 'wall' | 'steel' | 'exit' }
  | { readonly kind: 'boulder'; readonly falling: boolean }
  | { readonly kind: 'diamond'; readonly falling: boolean }
  | { readonly kind: 'player'; readonly player: number }
  | { readonly kind: 'explosion'; readonly ticksLeft: number };

/** A cell of the given kind, for example CellOf<'boulder'>. */
export type CellOf<K extends Cell['kind']> = Extract<Cell, { readonly kind: K }>;

export interface Position {
  readonly x: number;
  readonly y: number;
}

export const EMPTY: Cell = { kind: 'empty' };
export const STEEL: Cell = { kind: 'steel' };
