import type { GameState } from '../../../state/types';
import { fill } from '../shapes';

const BLINK_TICKS = 4;

const COLOURS = {
  closed: { frame: '#4a5560', door: '#20262b' },
  dim: { frame: '#14663a', door: '#0b3a20' },
  lit: { frame: '#2ecc71', door: '#f4fff8' },
};

type ExitLook = keyof typeof COLOURS;

export function exitLook({ exitOpen, ticks }: Pick<GameState, 'exitOpen' | 'ticks'>): ExitLook {
  if (!exitOpen) return 'closed';
  return Math.floor(ticks / BLINK_TICKS) % 2 === 0 ? 'lit' : 'dim';
}

export function drawExit(ctx: CanvasRenderingContext2D, look: ExitLook): void {
  fill(ctx, COLOURS[look].frame);
  ctx.fillStyle = COLOURS[look].door;
  ctx.fillRect(8, 6, 16, 26);
}
