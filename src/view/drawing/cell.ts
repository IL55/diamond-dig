import type { Cell } from '../../state/cave/cell';
import type { GameState } from '../../state/types';
import { drawAmoeba, drawButterfly, drawFirefly } from './cells/enemies';
import { drawBoulder, drawDiamond, drawExplosion } from './cells/objects';
import { drawPlayer } from './cells/player';
import { drawDirt, drawExit, drawMagicWall, drawSteel, drawWall } from './cells/terrain';

export function drawCell(ctx: CanvasRenderingContext2D, cell: Cell, state: GameState): void {
  switch (cell.kind) {
    case 'empty':
      return;
    case 'dirt':
      return drawDirt(ctx);
    case 'wall':
      return drawWall(ctx);
    case 'steel':
      return drawSteel(ctx);
    case 'magicWall':
      return drawMagicWall(ctx, state.magicWallActive);
    case 'exit':
      return drawExit(ctx, state.exitOpen);
    case 'boulder':
      return drawBoulder(ctx);
    case 'diamond':
      return drawDiamond(ctx);
    case 'player':
      return drawPlayer(ctx, cell.player);
    case 'firefly':
      return drawFirefly(ctx);
    case 'butterfly':
      return drawButterfly(ctx);
    case 'amoeba':
      return drawAmoeba(ctx);
    case 'explosion':
      return drawExplosion(ctx, cell.ticksLeft);
  }
}
