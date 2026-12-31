import { fill } from '../shapes';
import { TILE } from '../tile';

const PEBBLES = [[5, 6], [20, 4], [12, 15], [26, 18], [6, 25], [19, 27]] as const;
const BRICKS = [[0, 1, 15], [17, 1, 15], [0, 12, 7], [9, 12, 14], [25, 12, 7], [0, 23, 15], [17, 23, 15]] as const;

export function drawDirt(ctx: CanvasRenderingContext2D): void {
  fill(ctx, '#6b4423');
  ctx.fillStyle = '#8a5a30';
  for (const [x, y] of PEBBLES) ctx.fillRect(x, y, 3, 3);
}

export function drawWall(ctx: CanvasRenderingContext2D): void {
  drawBricks(ctx, '#b5523b', '#5c2018');
}

export function drawMagicWall(ctx: CanvasRenderingContext2D, active: boolean): void {
  drawBricks(ctx, active ? '#e0a3ff' : '#8e5aa8', active ? '#ffffff' : '#46265a');
}

export function drawSteel(ctx: CanvasRenderingContext2D): void {
  fill(ctx, '#4a5560');
  ctx.fillStyle = '#7d8a96';
  ctx.fillRect(3, 3, TILE - 6, TILE - 6);
}

export function drawExit(ctx: CanvasRenderingContext2D, open: boolean): void {
  fill(ctx, open ? '#2ecc71' : '#4a5560');
  ctx.fillStyle = open ? '#eafff2' : '#20262b';
  ctx.fillRect(8, 6, 16, 26);
}

function drawBricks(ctx: CanvasRenderingContext2D, brick: string, mortar: string): void {
  fill(ctx, mortar);
  ctx.fillStyle = brick;
  for (const [x, y, width] of BRICKS) ctx.fillRect(x, y, width, 8);
}
