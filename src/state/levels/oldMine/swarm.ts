import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const swarm: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%
%.................o..%
%.1...............oo.%
%....f          f....%
%o...            ...*%
%....   *    *   ....%
%.*..   #    #   ....%
%.*o.   *    *   ..*.%
%....   #    #   ....%
%...*f          fo...%
%.*....o.......o...E.%
%...........*.*......%
%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 70 * TICKS_PER_SECOND,
  diamondsNeeded: 6,
  maxDiamondsNeeded: 12,
  pointsPerDiamond: 10,
};
