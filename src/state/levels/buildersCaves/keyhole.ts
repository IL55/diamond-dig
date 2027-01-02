import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const keyhole: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%...o.o.o. ..oo.oo.. .o.o.o.o.%
%.1...o.....ooo.ooo.....o....o%
%........ o#########o .......*%
%...... ..#o*ooooo*o#.. ......%
%....o...#**o.....o**#...o....%
%.o....o#oo.........oo#o....o.%
%....o.o#oo.........oo#o.o....%
%o..o...#**.........**#...o..o%
%o.o ....#oo.......oo#.... o.o%
%......oo.#o.......o#.oo......%
%.......o.#*.......*#.o.......%
%....o...#*o.......o*#...o....%
% ......o#*.........*#o...... %
%.......#oo.........oo#.......%
%.o...o.#oo*.o...o.*oo#.o...o.%
%o...o..#####.....#####..o....%
%..o.......  .o.o.  ........E.%
%..........o.......o..........%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 15,
  maxDiamondsNeeded: 18,
  pointsPerDiamond: 10,
};
