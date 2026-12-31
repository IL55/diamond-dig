import type { Cell } from '../../state/cave/cell';
import type { GameState } from '../../state/types';
import { drawAmoeba } from './cells/amoeba';
import { drawBoulder } from './cells/boulder';
import { drawDiamond } from './cells/diamond';
import { drawButterfly, drawFirefly } from './cells/enemies';
import { drawExit, exitLook } from './cells/exit';
import { drawExplosion } from './cells/explosion';
import { drawPlayer } from './cells/player/player';
import { drawSlime } from './cells/slime';
import { drawDirt, drawGrowingWall, drawMagicWall, drawSteel, drawWall } from './cells/terrain';
import type { Motion } from './motion';

export interface Scene {
  readonly game: GameState;
  readonly timeInTicks: number;
  readonly motion: Motion;
}

export function drawCell(ctx: CanvasRenderingContext2D, cell: Cell, { game, timeInTicks: time, motion }: Scene): void {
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
      return drawMagicWall(ctx, game.magicWallActive, time);
    case 'growingWall':
      return drawGrowingWall(ctx);
    case 'slime':
      return drawSlime(ctx, motion, time);
    case 'exit':
      return drawExit(ctx, exitLook(game));
    case 'boulder':
      shake(ctx, cell.looseTicks);
      return drawBoulder(ctx, motion);
    case 'diamond':
      shake(ctx, cell.looseTicks);
      return drawDiamond(ctx, motion, time);
    case 'player':
      return drawPlayer(ctx, cell.player, motion, time);
    case 'firefly':
      return drawFirefly(ctx, time);
    case 'butterfly':
      return drawButterfly(ctx, time);
    case 'amoeba':
      return drawAmoeba(ctx, motion, time);
    case 'explosion':
      return drawExplosion(ctx, cell.ticksLeft - (time % 1));
  }
}

function shake(ctx: CanvasRenderingContext2D, looseTicks: number): void {
  if (looseTicks > 0) ctx.translate(looseTicks % 2 === 0 ? -2 : 2, 0);
}
