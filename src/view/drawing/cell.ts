import type { Cell } from '../../state/cave/cell';
import type { GameState } from '../../state/types';
import { drawAmoeba } from './cells/amoeba';
import { drawBoulder } from './cells/boulder';
import { drawDiamond } from './cells/diamond';
import { drawButterfly, drawFirefly } from './cells/enemies';
import { drawExit, exitLook } from './cells/exit';
import { drawExplosion } from './cells/explosion';
import { drawMagicWall } from './cells/magicWall';
import { drawPlayer } from './cells/player/player';
import { drawSlime } from './cells/slime';
import { THEMES } from './cells/themes';
import type { Motion } from './motion';

export interface Scene {
  readonly game: GameState;
  readonly timeInTicks: number;
  readonly motion: Motion;
}

export function drawCell(ctx: CanvasRenderingContext2D, cell: Cell, { game, timeInTicks: time, motion }: Scene): void {
  const look = THEMES[game.theme];
  switch (cell.kind) {
    case 'empty':
      return;
    case 'dirt':
      return look.dirt(ctx);
    case 'wall':
      return look.wall(ctx);
    case 'steel':
      return look.steel(ctx);
    case 'magicWall':
      return drawMagicWall(ctx, game.magicWallActive, time);
    case 'growingWall':
      return look.growingWall(ctx);
    case 'slime':
      return drawSlime(ctx, motion, time);
    case 'exit':
      return drawExit(ctx, exitLook(game));
    case 'boulder':
      shake(ctx, cell.looseTicks);
      return drawBoulder(ctx, motion, look.boulder);
    case 'diamond':
      shake(ctx, cell.looseTicks);
      return drawDiamond(ctx, motion, time);
    case 'player':
      return drawPlayer(ctx, cell.player, game.theme, motion, time);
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
