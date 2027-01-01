import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const dig: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%
%......*.o..##..o.*......%
%.1.... ....##.... ....2.%
%..o...o**..##..**o...o..%
%o..o*...o..##..o...*o..o%
%........o.*##*.o........%
%........ .o##o. ........%
%.o....*.o......o.*....o.%
%.......*...##...*.......%
%.*.........##.........*.%
%..........o##o..........%
%.....o....o##o....o.....%
%..*........##........*..%
%...........EE...........%
%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 120 * TICKS_PER_SECOND,
  diamondsNeeded: 12,
  maxDiamondsNeeded: 18,
  pointsPerDiamond: 10,
};
