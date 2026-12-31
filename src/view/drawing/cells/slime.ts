import type { Position } from '../../../state/cave/cell';
import { circle, fill } from '../shapes';

const DRIPS = [6, 16, 26];

export function drawSlime(ctx: CanvasRenderingContext2D, { x }: Position, time: number): void {
  fill(ctx, '#2a5f7a');
  for (const dripX of DRIPS) {
    const fall = (time * 1.5 + dripX * 5 + x * 9) % 32;
    circle(ctx, dripX, fall, 4, '#6fd3e8');
  }
}
