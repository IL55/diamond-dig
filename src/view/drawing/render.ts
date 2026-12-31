import type { GameState } from '../../state/types';
import { cameraOffset } from './camera';
import { drawCell } from './cell';
import { TILE } from './tile';

/** Draws the part of the cave around the given player. */
export function render(ctx: CanvasRenderingContext2D, state: GameState, playerIndex: number): void {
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
