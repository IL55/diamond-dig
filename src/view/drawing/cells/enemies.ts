import { polygon } from '../shapes';

const FIREFLY_COLOURS = ['#e53935', '#ffeb3b', '#ff9800', '#1e1e1e'];

export function drawFirefly(ctx: CanvasRenderingContext2D, time: number): void {
  const shift = Math.floor(time / 2);
  FIREFLY_COLOURS.forEach((_, ring) => {
    const inset = 2 + ring * 4;
    ctx.fillStyle = FIREFLY_COLOURS[(ring + shift) % FIREFLY_COLOURS.length]!;
    ctx.fillRect(inset, inset, 32 - inset * 2, 32 - inset * 2);
  });
}

export function drawButterfly(ctx: CanvasRenderingContext2D, time: number): void {
  const wing = 9 + 5 * Math.abs(Math.cos(time * 1.2));
  polygon(ctx, [[16 - wing, 3], [16, 16], [16 - wing, 29]], '#ff5fa2');
  polygon(ctx, [[16 + wing, 3], [16, 16], [16 + wing, 29]], '#ff5fa2');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(14, 6, 4, 20);
}
