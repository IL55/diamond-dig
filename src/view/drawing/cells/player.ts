import { circle } from '../shapes';

const COLOURS = ['#ffd23f', '#4fc3f7'];

export function drawPlayer(ctx: CanvasRenderingContext2D, player: number): void {
  circle(ctx, 16, 9, 7, '#ffe0bd');
  ctx.fillStyle = COLOURS[player] ?? '#fff';
  ctx.fillRect(8, 16, 16, 9);
  ctx.fillRect(9, 25, 5, 7);
  ctx.fillRect(18, 25, 5, 7);
  ctx.fillStyle = '#222';
  ctx.fillRect(12, 8, 2, 3);
  ctx.fillRect(18, 8, 2, 3);
}
