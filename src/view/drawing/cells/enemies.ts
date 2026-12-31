import { circle, fill, polygon } from '../shapes';

export function drawFirefly(ctx: CanvasRenderingContext2D): void {
  for (const [inset, colour] of [[2, '#e53935'], [7, '#ffeb3b'], [12, '#1e1e1e']] as const) {
    ctx.fillStyle = colour;
    ctx.fillRect(inset, inset, 32 - inset * 2, 32 - inset * 2);
  }
}

export function drawButterfly(ctx: CanvasRenderingContext2D): void {
  polygon(ctx, [[2, 3], [16, 16], [2, 29]], '#ff5fa2');
  polygon(ctx, [[30, 3], [16, 16], [30, 29]], '#ff5fa2');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(14, 6, 4, 20);
}

export function drawAmoeba(ctx: CanvasRenderingContext2D): void {
  fill(ctx, '#1f7a34');
  circle(ctx, 9, 10, 6, '#43c463');
  circle(ctx, 23, 13, 5, '#43c463');
  circle(ctx, 14, 24, 6, '#43c463');
}
