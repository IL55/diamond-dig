import { fill } from './shapes';

const CELLS_PER_TICK = 5;
const FADE_TICKS = 6;
export const FLOOD_TICKS = 20;

export function floodStrength(ticksSinceStart: number, distance: number): number {
  if (distance > ticksSinceStart * CELLS_PER_TICK) return 0;
  return Math.min(1, Math.max(0, (FLOOD_TICKS - ticksSinceStart) / FADE_TICKS));
}

export function drawFlood(ctx: CanvasRenderingContext2D, strength: number): void {
  ctx.globalAlpha = strength;
  fill(ctx, '#1565c0');
  ctx.fillStyle = '#64b5f6';
  for (const y of [5, 15, 25]) {
    ctx.fillRect(2, y, 10, 3);
    ctx.fillRect(18, y + 4, 10, 3);
  }
}
