import { circle, polygon } from '../shapes';

export function drawBoulder(ctx: CanvasRenderingContext2D): void {
  circle(ctx, 16, 16, 15, '#8d8d8d');
  circle(ctx, 11, 10, 4, '#c4c4c4');
}

export function drawDiamond(ctx: CanvasRenderingContext2D): void {
  polygon(ctx, [[16, 2], [29, 16], [16, 30], [3, 16]], '#5ce1e6');
  polygon(ctx, [[16, 7], [23, 16], [16, 25], [9, 16]], '#d8fbfc');
}

export function drawExplosion(ctx: CanvasRenderingContext2D, ticksLeft: number): void {
  circle(ctx, 16, 16, 4 + ticksLeft * 3, '#ff7b00');
  circle(ctx, 16, 16, 1 + ticksLeft * 2, '#ffe34d');
}
