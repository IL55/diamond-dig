import type { Position } from '../../../state/cave/cell';
import { polygon } from '../shapes';

const SPARKLE_PERIOD = 24;

export function drawDiamond(ctx: CanvasRenderingContext2D, { x, y }: Position, time: number): void {
  polygon(ctx, [[16, 2], [29, 16], [16, 30], [3, 16]], '#5ce1e6');
  polygon(ctx, [[16, 7], [23, 16], [16, 25], [9, 16]], '#d8fbfc');

  // Different for each cell, so that neighbouring diamonds do not sparkle together.
  const phase = (time + Math.round(x) * 7 + Math.round(y) * 11) % SPARKLE_PERIOD;
  const size = 9 * Math.sin((Math.PI * phase) / 6);
  if (phase < 6 && size > 0) drawSparkle(ctx, 21, 10, size);
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  const thin = size / 5;
  polygon(ctx, [[x, y - size], [x + thin, y], [x, y + size], [x - thin, y]], '#ffffff');
  polygon(ctx, [[x - size, y], [x, y - thin], [x + size, y], [x, y + thin]], '#ffffff');
}
