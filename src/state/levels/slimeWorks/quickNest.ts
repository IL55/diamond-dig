import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const quickNest: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%
%..................%
%........1.........%
%..................%
%.....o......o.....%
%..................%
%....b  ....b  ....%
%....   ....   ....%
%....   ....   ....%
%..w............w..%
%..................%
%.........E........%
%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 9,
  maxDiamondsNeeded: 9,
  pointsPerDiamond: 10,
};
