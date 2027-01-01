import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const sealed: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%
%....*..o....o...o.%
%.1............o...%
%...*.wo........o..%
%...o..*o....w.....%
%...o......**o....*%
%..o..*.....*...o..%
%....w.*.....*.....%
%.o....oo.o.w......%
%.....o.....o.o..E.%
%...*.*............%
%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 12,
  maxDiamondsNeeded: 12,
  pointsPerDiamond: 10,
};
