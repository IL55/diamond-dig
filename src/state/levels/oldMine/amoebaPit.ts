import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const amoebaPit: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%
%......................%
%......................%
%..1....o...%%%%%%%%...%
%........o.o%      %...%
%...........%  a   %...%
%...........%      %...%
%...........o      %...%
%............%%%%%%%o..%
%...........%%%%%%%%...%
%....o.................%
%..............o.....E.%
%............o....o....%
%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 160 * TICKS_PER_SECOND,
  diamondsNeeded: 14,
  maxDiamondsNeeded: 20,
  pointsPerDiamond: 10,
};
