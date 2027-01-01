import { TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

export const magicWall: Level = {
  map: `
%%%%%%%%%%%%
%1.o.o.o.o.%
%..........%
%          %
%mmmmmmmmm.%
%          %
%          %
%.........E%
%%%%%%%%%%%%
`,
  timeLimitTicks: 90 * TICKS_PER_SECOND,
  diamondsNeeded: 4,
  maxDiamondsNeeded: 4,
  pointsPerDiamond: 10,
};
