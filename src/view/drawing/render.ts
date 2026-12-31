import type { CampaignState } from '../../state/types';
import { drawView } from './view';
import { type ViewOptions, viewportsFor } from './viewports';

export function render(
  ctx: CanvasRenderingContext2D,
  campaign: CampaignState,
  progress: number,
  options: ViewOptions,
): void {
  const screen = { width: ctx.canvas.clientWidth, height: ctx.canvas.clientHeight };
  const viewports = viewportsFor(screen, campaign.game, options);

  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  ctx.fillStyle = viewports.length > 1 ? '#eee' : '#000';
  ctx.fillRect(0, 0, screen.width, screen.height);

  for (const viewport of viewports) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(viewport.x, viewport.y, viewport.width, viewport.height);
    ctx.clip();
    ctx.translate(viewport.x, viewport.y);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, viewport.width, viewport.height);
    ctx.scale(viewport.zoom, viewport.zoom);
    drawView(ctx, campaign, viewport, progress);
    ctx.restore();
  }
}
