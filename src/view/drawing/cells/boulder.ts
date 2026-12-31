import type { Position } from '../../../state/cave/cell';
import { circle } from '../shapes';

const RADIUS = 15;
const TURN_PER_CELL = 32 / RADIUS;

export interface BoulderColours {
  readonly stone: string;
  readonly spots: string;
  readonly shine: string;
}

export function drawBoulder(ctx: CanvasRenderingContext2D, { x }: Position, { stone, spots, shine }: BoulderColours): void {
  circle(ctx, 16, 16, RADIUS, stone);

  ctx.save();
  ctx.translate(16, 16);
  ctx.rotate(x * TURN_PER_CELL);
  circle(ctx, 7, 3, 3, spots);
  circle(ctx, -5, 7, 2.5, spots);
  circle(ctx, -3, -8, 2, spots);
  ctx.restore();

  circle(ctx, 11, 10, 4, shine);
}
