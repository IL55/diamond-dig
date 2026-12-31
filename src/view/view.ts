import type { GameState } from '../state/game';

export function draw(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = '16px monospace';
  ctx.fillText(`tick ${state.tick}`, 16, 32);
}
