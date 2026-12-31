import type { Position } from '../../../state/cave/cell';
import { circle } from '../shapes';

const RADIUS = 15;
const TURN_PER_CELL = 32 / RADIUS;

export function drawBoulder(ctx: CanvasRenderingContext2D, { x }: Position): void {
  circle(ctx, 16, 16, RADIUS, '#8d8d8d');

  ctx.save();
  ctx.translate(16, 16);
  ctx.rotate(x * TURN_PER_CELL);
  circle(ctx, 7, 3, 3, '#737373');
  circle(ctx, -5, 7, 2.5, '#737373');
  circle(ctx, -3, -8, 2, '#737373');
  ctx.restore();

  circle(ctx, 11, 10, 4, '#c4c4c4');
}
