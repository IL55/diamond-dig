import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const crown: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%....o. ..oo...........oo.. .o....%
%.1....o...ooo.......ooo...o.....o%
%...........o.... ....o........ ..%
%...o.....o....o.*.o....o.....o...%
%....*..o..*..o..o..o..*..o..*....%
%.oo.o...o.o....ooo....o.o...o.oo.%
%....oo...ooo..ooooo..ooo...oo....%
%..o.o*o.o*oooooo*oooooo*o.o*o.o..%
%....o*oooooooooo*oooooooooo*o....%
%..o.**oooo*oooo***oooo*oooo**.o..%
%o..o#########################o..o%
%o...#.*...*...*...*...*...*.#...o%
%o.o.#.o..o...o.....o...o..o.#.o.o%
%o...####.###############.####...o%
%..........o...........o..........%
%.o... ....o...........o.... ...E.%
%o.........*..o.....o..*..........%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 110 * TICKS_PER_SECOND,
  diamondsNeeded: 18,
  maxDiamondsNeeded: 21,
  pointsPerDiamond: 10,
};
