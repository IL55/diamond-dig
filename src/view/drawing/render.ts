import type { CampaignState } from '../../state/types';
import { cameraOffset } from './camera';
import { drawCell } from './cell';
import { drawExitArrow } from './exitArrow';
import { drawFlood, floodStrength } from './flood';
import { TILE } from './tile';

export function render(ctx: CanvasRenderingContext2D, campaign: CampaignState, playerIndex: number): void {
  const { game, ticksSinceExtraLife } = campaign;
  const { clientWidth: width, clientHeight: height } = ctx.canvas;
  const player = game.players[playerIndex] ?? { x: 0, y: 0 };
  const left = cameraOffset((player.x + 0.5) * TILE, width, game.width * TILE);
  const top = cameraOffset((player.y + 0.5) * TILE, height, game.height * TILE);

  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const firstX = Math.max(0, Math.floor(left / TILE));
  const firstY = Math.max(0, Math.floor(top / TILE));
  const lastX = Math.min(game.width - 1, Math.floor((left + width) / TILE));
  const lastY = Math.min(game.height - 1, Math.floor((top + height) / TILE));
  for (let y = firstY; y <= lastY; y++) {
    for (let x = firstX; x <= lastX; x++) {
      const cell = game.cellAt(x, y);
      ctx.save();
      ctx.translate(x * TILE - left, y * TILE - top);
      if (cell.kind === 'empty' && ticksSinceExtraLife !== undefined) {
        const distance = Math.abs(x - player.x) + Math.abs(y - player.y);
        drawFlood(ctx, floodStrength(ticksSinceExtraLife, distance));
      }
      drawCell(ctx, cell, game);
      ctx.restore();
    }
  }
  drawExitArrow(ctx, game, { left, top, width, height });
}
