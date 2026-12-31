import type { Position } from '../../../state/cave/cell';
import { circle, fill } from '../shapes';

const BLOBS = [[9, 10, 6], [23, 13, 5], [14, 24, 6]] as const;

export function drawAmoeba(ctx: CanvasRenderingContext2D, { x, y }: Position, time: number): void {
  fill(ctx, '#1f7a34');
  BLOBS.forEach(([blobX, blobY, radius], i) => {
    const pulse = Math.sin(time / 3 + i * 2 + x + y * 2);
    circle(ctx, blobX, blobY, radius + pulse * 1.5, '#43c463');
  });
}
