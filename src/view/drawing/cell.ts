import type { Cell } from '../../state/cave/cell';
import { circle, fill, polygon } from './shapes';
import { TILE } from './tile';

const PLAYER_COLOURS = ['#ffd23f', '#4fc3f7'];

/** Draws one cell with its top left corner at 0, 0. */
export function drawCell(ctx: CanvasRenderingContext2D, cell: Cell, exitOpen: boolean): void {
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
