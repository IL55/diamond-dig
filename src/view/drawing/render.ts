import type { Position } from '../../state/cave/cell';
import type { CampaignState, GameState } from '../../state/types';
import { cameraOffset } from './camera';
import { drawCell } from './cell';
import { type Screen, drawExitArrow } from './exitArrow';
import { drawFlood, floodStrength } from './flood';
import { type Motion, isMoving, motionAt } from './motion';
import { TILE } from './tile';

export function render(
  ctx: CanvasRenderingContext2D,
  campaign: CampaignState,
  playerIndex: number,
  progress: number,
): void {
  const { game, ticksSinceExtraLife } = campaign;
  const player = game.players[playerIndex] ?? { x: 0, y: 0 };
  const screen = screenAround(ctx.canvas, game, motionAt(game, player.x, player.y, progress));
  const timeInTicks = game.ticks + progress;

  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  ctx.clearRect(0, 0, screen.width, screen.height);

  const drawAt = (position: Position, draw: () => void) => {
    ctx.save();
    ctx.translate(position.x * TILE - screen.left, position.y * TILE - screen.top);
    draw();
    ctx.restore();
  };

  const moving: { cell: Position; motion: Motion }[] = [];
  for (const { x, y } of visibleCells(game, screen)) {
    const cell = game.cellAt(x, y);
    const motion = motionAt(game, x, y, progress);
    if (isMoving(motion)) {
      moving.push({ cell: { x, y }, motion });
    } else if (cell.kind !== 'empty') {
      drawAt(motion, () => drawCell(ctx, cell, { game, timeInTicks, motion }));
    } else if (ticksSinceExtraLife !== undefined) {
      const distance = Math.abs(x - player.x) + Math.abs(y - player.y);
      drawAt(motion, () => drawFlood(ctx, floodStrength(ticksSinceExtraLife, distance)));
    }
  }
  // Drawn last, because they overlap the cells they are leaving and entering.
  for (const { cell, motion } of moving) {
    drawAt(motion, () => drawCell(ctx, game.cellAt(cell.x, cell.y), { game, timeInTicks, motion }));
  }
  drawExitArrow(ctx, game, screen);
}

function screenAround(canvas: HTMLCanvasElement, game: GameState, centre: Position): Screen {
  const { clientWidth: width, clientHeight: height } = canvas;
  return {
    left: cameraOffset((centre.x + 0.5) * TILE, width, game.width * TILE),
    top: cameraOffset((centre.y + 0.5) * TILE, height, game.height * TILE),
    width,
    height,
  };
}

function visibleCells(game: GameState, { left, top, width, height }: Screen): Position[] {
  const cells: Position[] = [];
  // One extra cell on each side, for things that are moving in or out of view.
  const firstX = Math.max(0, Math.floor(left / TILE) - 1);
  const firstY = Math.max(0, Math.floor(top / TILE) - 1);
  const lastX = Math.min(game.width - 1, Math.floor((left + width) / TILE) + 1);
  const lastY = Math.min(game.height - 1, Math.floor((top + height) / TILE) + 1);
  for (let y = firstY; y <= lastY; y++) {
    for (let x = firstX; x <= lastX; x++) cells.push({ x, y });
  }
  return cells;
}
