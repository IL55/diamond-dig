import type { Direction } from '../directions';

export type Cell =
  | { readonly kind: 'empty' | 'dirt' | 'wall' | 'steel' | 'exit' | 'magicWall' | 'growingWall' | 'amoeba' | 'slime' }
  | { readonly kind: 'boulder'; readonly falling: boolean; readonly looseTicks: number }
  | { readonly kind: 'diamond'; readonly falling: boolean; readonly looseTicks: number }
  | { readonly kind: 'player'; readonly player: number }
  | { readonly kind: 'firefly'; readonly direction: Direction }
  | { readonly kind: 'butterfly'; readonly direction: Direction }
  | { readonly kind: 'explosion'; readonly ticksLeft: number; readonly leaves: ExplosionLeaves };

export type ExplosionLeaves = 'empty' | 'diamond';

export type CellOf<K extends Cell['kind']> = Cell & { readonly kind: K };

export interface Position {
  readonly x: number;
  readonly y: number;
}

export const EMPTY: Cell = { kind: 'empty' };
export const STEEL: Cell = { kind: 'steel' };
