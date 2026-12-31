import { EXTRA_LIFE_POINTS, TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

export const testExtraLife: Level = {
  map: `
%%%%%%%%%%%%%%
%            %
%1*         E%
%%%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 1,
  pointsPerDiamond: EXTRA_LIFE_POINTS,
};
