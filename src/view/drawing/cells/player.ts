import { circle } from '../shapes';
import { type Motion, isMoving } from '../motion';

const COLOURS = ['#ffd23f', '#4fc3f7'];
const BLINK_PERIOD = 24;

export function drawPlayer(ctx: CanvasRenderingContext2D, player: number, motion: Motion, time: number): void {
  const step = isMoving(motion) ? Math.sin(time * Math.PI) * 3 : 0;

  ctx.fillStyle = COLOURS[player] ?? '#fff';
  ctx.fillRect(8, 16, 16, 9);
  ctx.fillRect(9 + step, 25, 5, 7 - Math.max(0, step));
  ctx.fillRect(18 - step, 25, 5, 7 - Math.max(0, -step));

  circle(ctx, 16, 9, 7, '#ffe0bd');
  const facingAway = motion.dy < 0;
  if (!facingAway) drawEyes(ctx, motion.dx * 3, time % BLINK_PERIOD < 1);
}

function drawEyes(ctx: CanvasRenderingContext2D, shift: number, closed: boolean): void {
  ctx.fillStyle = '#222';
  const height = closed ? 1 : 3;
  ctx.fillRect(12 + shift, 11 - height, 2, height);
  ctx.fillRect(18 + shift, 11 - height, 2, height);
}
