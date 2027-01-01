import { fill } from '../shapes';
import { TILE } from '../tile';
import { drawBricks } from './terrain';

const ROWS = [1, 12, 23] as const;
const BRICK_STEP = TILE / 2;
const SPEED_PER_TICK = 6;

export function drawMagicWall(ctx: CanvasRenderingContext2D, active: boolean, time: number): void {
  if (!active) return drawBricks(ctx, '#8e5aa8', '#46265a');
  fill(ctx, '#5b2a86');
  ctx.beginPath();
  ctx.rect(0, 0, TILE, TILE);
  ctx.clip();
  ROWS.forEach((y, row) => {
    for (const { x, bright } of flowingBricks(row, time)) {
      ctx.fillStyle = bright ? '#fbeaff' : '#c77dff';
      ctx.fillRect(x + 1, y, BRICK_STEP - 2, 8);
    }
  });
}

/** The pattern repeats after one cell, so the bricks seem to flow through the whole wall. */
export function flowingBricks(row: number, time: number): { x: number; bright: boolean }[] {
  const direction = row % 2 === 0 ? 1 : -1;
  const shift = Math.round(direction * time * SPEED_PER_TICK + row * (BRICK_STEP / 2));
  const first = ((shift % TILE) + TILE) % TILE;
  return [-2, -1, 0, 1].map((brick) => ({ x: first + brick * BRICK_STEP, bright: brick % 2 === 0 }));
}
