import { formatCave } from '../state/cave';
import type { GameState } from '../state/game';

/** Draws the cave as text. Placeholder until phase 03. */
export function draw(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = '16px monospace';
  formatCave(state)
    .split('\n')
    .forEach((row, y) => ctx.fillText(row, 16, 32 + y * 18));
}
