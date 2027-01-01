import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const allOrNothing: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%
%....o.o.......o...%
%.1......o...** ..*%
%......o.........oo%
%...o.........o*...%
%...........o......%
%.o..o*..o........o%
% ..o..o..... ... .%
%...**.......*.....%
%.oo*....o.......E.%
%.*oo.*. ..o.*.....%
%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 12,
  maxDiamondsNeeded: 12,
  pointsPerDiamond: 10,
};
