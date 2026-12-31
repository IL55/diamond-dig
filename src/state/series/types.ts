import type { Level } from '../types';

export interface Cave {
  // Saved progress refers to this, so it must not change.
  readonly id: string;
  readonly level: Level;
}

export interface Series {
  readonly name: string;
  readonly caves: readonly Cave[];
}
