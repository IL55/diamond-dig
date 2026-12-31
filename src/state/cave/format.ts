import type { Cell } from './cell';
import { charFor } from './characters';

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
