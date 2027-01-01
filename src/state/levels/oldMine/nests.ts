import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const nests: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%
%....................%
%.........1..........%
%.....o........o.....%
%....................%
%....b  ......b  ....%
%....   ......   ....%
%....   ......   ....%
%....................%
%..................E.%
%....................%
%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 120 * TICKS_PER_SECOND,
  diamondsNeeded: 9,
  maxDiamondsNeeded: 9,
  pointsPerDiamond: 10,
};
