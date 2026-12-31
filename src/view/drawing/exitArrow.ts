import type { Position } from '../../state/cave/cell';
import type { GameState } from '../../state/types';
import { exitLook } from './cells/exit';
import { polygon } from './shapes';
import { TILE } from './tile';

const MARGIN = 28;

export interface Screen {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

export function arrowTo(target: Position, { width, height }: Pick<Screen, 'width' | 'height'>) {
  if (target.x >= 0 && target.y >= 0 && target.x <= width && target.y <= height) return undefined;
  const x = Math.min(Math.max(target.x, MARGIN), width - MARGIN);
  const y = Math.min(Math.max(target.y, MARGIN), height - MARGIN);
  return { x, y, angle: Math.atan2(target.y - y, target.x - x) };
}

export function drawExitArrow(ctx: CanvasRenderingContext2D, state: GameState, screen: Screen): void {
  if (!state.exitOpen || state.status !== 'playing') return;
  const exit = findExit(state);
  if (!exit) return;
  const target = { x: (exit.x + 0.5) * TILE - screen.left, y: (exit.y + 0.5) * TILE - screen.top };
  const arrow = arrowTo(target, screen);
  if (!arrow) return;

  ctx.save();
  ctx.translate(arrow.x, arrow.y);
  ctx.rotate(arrow.angle);
  polygon(ctx, [[22, 0], [-14, -20], [-14, 20]], '#06140c');
  polygon(ctx, [[17, 0], [-11, -15], [-11, 15]], exitLook(state) === 'lit' ? '#2ecc71' : '#14663a');
  ctx.restore();
}

function findExit(state: GameState): Position | undefined {
  for (let y = 0; y < state.height; y++) {
    for (let x = 0; x < state.width; x++) if (state.cellAt(x, y).kind === 'exit') return { x, y };
  }
  return undefined;
}
