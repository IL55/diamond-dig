import type { Cell } from '../state/cave';
import type { GameState } from '../state/game';
import { cameraOffset } from './camera';

export const TILE = 32;
const PLAYER_COLOURS = ['#ffd23f', '#4fc3f7'];

type Ctx = CanvasRenderingContext2D;

/** Makes the canvas match its size on the page, using every pixel of high-density screens. */
export function resize(canvas: HTMLCanvasElement): void {
  const width = Math.round(canvas.clientWidth * devicePixelRatio);
  const height = Math.round(canvas.clientHeight * devicePixelRatio);
  // Setting the size clears the canvas, so only do it when needed.
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
}

export function render(ctx: Ctx, state: GameState, playerIndex: number): void {
  const { canvas } = ctx;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const player = state.players[playerIndex] ?? { x: 0, y: 0 };
  const left = cameraOffset((player.x + 0.5) * TILE, width, state.width * TILE);
  const top = cameraOffset((player.y + 0.5) * TILE, height, state.height * TILE);

  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const firstX = Math.max(0, Math.floor(left / TILE));
  const firstY = Math.max(0, Math.floor(top / TILE));
  const lastX = Math.min(state.width - 1, Math.floor((left + width) / TILE));
  const lastY = Math.min(state.height - 1, Math.floor((top + height) / TILE));
  for (let y = firstY; y <= lastY; y++) {
    for (let x = firstX; x <= lastX; x++) {
      ctx.save();
      ctx.translate(x * TILE - left, y * TILE - top);
      drawCell(ctx, state.cellAt(x, y), state.exitOpen);
      ctx.restore();
    }
  }
}

/** Draws one cell with its top left corner at 0, 0. */
function drawCell(ctx: Ctx, cell: Cell, exitOpen: boolean): void {
  switch (cell.kind) {
    case 'empty':
      return;
    case 'dirt':
      fill(ctx, '#6b4423');
      ctx.fillStyle = '#8a5a30';
      for (const [x, y] of [[5, 6], [20, 4], [12, 15], [26, 18], [6, 25], [19, 27]] as const) ctx.fillRect(x, y, 3, 3);
      return;
    case 'wall':
      fill(ctx, '#5c2018');
      ctx.fillStyle = '#b5523b';
      for (const [x, y, w] of [[0, 1, 15], [17, 1, 15], [0, 12, 7], [9, 12, 14], [25, 12, 7], [0, 23, 15], [17, 23, 15]] as const) {
        ctx.fillRect(x, y, w, 8);
      }
      return;
    case 'steel':
      fill(ctx, '#4a5560');
      ctx.fillStyle = '#7d8a96';
      ctx.fillRect(3, 3, TILE - 6, TILE - 6);
      return;
    case 'exit':
      fill(ctx, exitOpen ? '#2ecc71' : '#4a5560');
      ctx.fillStyle = exitOpen ? '#eafff2' : '#20262b';
      ctx.fillRect(8, 6, 16, 26);
      return;
    case 'boulder':
      circle(ctx, 16, 16, 15, '#8d8d8d');
      circle(ctx, 11, 10, 4, '#c4c4c4');
      return;
    case 'diamond':
      polygon(ctx, [[16, 2], [29, 16], [16, 30], [3, 16]], '#5ce1e6');
      polygon(ctx, [[16, 7], [23, 16], [16, 25], [9, 16]], '#d8fbfc');
      return;
    case 'player':
      circle(ctx, 16, 9, 7, '#ffe0bd');
      ctx.fillStyle = PLAYER_COLOURS[cell.player] ?? '#fff';
      ctx.fillRect(8, 16, 16, 9);
      ctx.fillRect(9, 25, 5, 7);
      ctx.fillRect(18, 25, 5, 7);
      ctx.fillStyle = '#222';
      ctx.fillRect(12, 8, 2, 3);
      ctx.fillRect(18, 8, 2, 3);
      return;
    case 'explosion':
      circle(ctx, 16, 16, 4 + cell.ticksLeft * 3, '#ff7b00');
      circle(ctx, 16, 16, 1 + cell.ticksLeft * 2, '#ffe34d');
      return;
  }
}

function fill(ctx: Ctx, colour: string): void {
  ctx.fillStyle = colour;
  ctx.fillRect(0, 0, TILE, TILE);
}

function circle(ctx: Ctx, x: number, y: number, radius: number, colour: string): void {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function polygon(ctx: Ctx, points: readonly (readonly [number, number])[], colour: string): void {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.fill();
}
