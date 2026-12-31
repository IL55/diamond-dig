import { EXPLOSION_TICKS } from '../../../state/constants';
import { circle } from '../shapes';

export function drawExplosion(ctx: CanvasRenderingContext2D, ticksLeft: number): void {
  const remaining = Math.max(0, ticksLeft / EXPLOSION_TICKS);
  const size = Math.sin(Math.PI * (0.15 + 0.85 * remaining ** 0.7));
  if (size <= 0) return;
  circle(ctx, 16, 16, 20 * size, '#ff7b00');
  circle(ctx, 16, 16, 13 * size, '#ffe34d');
  circle(ctx, 16, 16, 6 * size, '#ffffff');
}
