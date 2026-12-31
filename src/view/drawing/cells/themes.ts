import type { CaveTheme } from '../../../state/types';
import type { BoulderColours } from './boulder';
import { drawGrowingPanel, drawHull, drawMoonDust, drawPanel } from './metal';
import { drawDirt, drawGrowingWall, drawSteel, drawWall } from './terrain';

type Draw = (ctx: CanvasRenderingContext2D) => void;

interface ThemeLook {
  readonly dirt: Draw;
  readonly wall: Draw;
  readonly growingWall: Draw;
  readonly steel: Draw;
  readonly boulder: BoulderColours;
}

export const THEMES: Readonly<Record<CaveTheme, ThemeLook>> = {
  mine: {
    dirt: drawDirt,
    wall: drawWall,
    growingWall: drawGrowingWall,
    steel: drawSteel,
    boulder: { stone: '#8d8d8d', spots: '#737373', shine: '#c4c4c4' },
  },
  space: {
    dirt: drawMoonDust,
    wall: drawPanel,
    growingWall: drawGrowingPanel,
    steel: drawHull,
    boulder: { stone: '#a7745c', spots: '#74493a', shine: '#dcae95' },
  },
};
