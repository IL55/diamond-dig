import { circle, fill } from '../shapes';
import { TILE } from '../tile';

const RIVETS = [[6, 6], [26, 6], [6, 26], [26, 26]] as const;
const GRAINS = [[4, 7], [19, 3], [11, 14], [25, 17], [5, 24], [18, 26]] as const;

export function drawMoonDust(ctx: CanvasRenderingContext2D): void {
  fill(ctx, '#2b3150');
  ctx.fillStyle = '#434c78';
  for (const [x, y] of GRAINS) ctx.fillRect(x, y, 4, 2);
}

export function drawPanel(ctx: CanvasRenderingContext2D): void {
  drawRaised(ctx, '#7f90b8', '#c3d0ee', '#46527a');
}

export function drawGrowingPanel(ctx: CanvasRenderingContext2D): void {
  drawRaised(ctx, '#b98a45', '#ecc98d', '#6b4a1c');
}

export function drawHull(ctx: CanvasRenderingContext2D): void {
  drawRaised(ctx, '#4b5368', '#7a849e', '#232838');
  for (const [x, y] of RIVETS) circle(ctx, x, y, 1.5, '#aab4cc');
}

function drawRaised(ctx: CanvasRenderingContext2D, face: string, light: string, shadow: string): void {
  fill(ctx, shadow);
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, TILE - 3, TILE - 3);
  ctx.fillStyle = face;
  ctx.fillRect(3, 3, TILE - 6, TILE - 6);
}
