import { TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

export const testCoop: Level = {
  map: `
%%%%%%%%%%%
%1*  E  *2%
%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 2,
  pointsPerDiamond: 10,
};
