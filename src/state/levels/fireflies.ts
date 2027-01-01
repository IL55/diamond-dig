import { TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

export const fireflies: Level = {
  map: `
%%%%%%%%%%%%%%%%
%1....  f ...o.%
%.....    ...*.%
%..o..    .....%
%..*...........%
%....   *  ..o.%
%....  .f. ...*%
%....      ...E%
%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 90 * TICKS_PER_SECOND,
  diamondsNeeded: 4,
  maxDiamondsNeeded: 4,
  pointsPerDiamond: 10,
};
