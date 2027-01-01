import { TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

export const butterflies: Level = {
  map: `
%%%%%%%%%%%%%%%%
%1......o......%
%..............%
%.....  b  ....%
%.....     ....%
%.....     ....%
%..............%
%.............E%
%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 90 * TICKS_PER_SECOND,
  diamondsNeeded: 6,
  maxDiamondsNeeded: 9,
  pointsPerDiamond: 10,
};
