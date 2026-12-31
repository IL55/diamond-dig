import { TILE } from './tile';

const VISIBLE_COLUMNS = 20;
const VISIBLE_ROWS = 12;

export interface Size {
  readonly width: number;
  readonly height: number;
}

// Large screens show larger cells instead of more of the cave, so that exploring it stays part of the game.
export function zoomFor(screen: Size): number {
  return Math.max(1, zoomToFit(screen, { width: VISIBLE_COLUMNS, height: VISIBLE_ROWS }));
}

// Whole pixels per cell, because fractions would leave thin gaps between cells.
export function zoomToFit(screen: Size, cells: Size): number {
  return Math.max(1, Math.floor(Math.min(screen.width / cells.width, screen.height / cells.height))) / TILE;
}
