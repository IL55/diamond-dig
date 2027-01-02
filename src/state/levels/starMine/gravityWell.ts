import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const gravityWell: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%.... ..o....  .......  ....o.. ... %
%.1........*.o**o*o*o**o.*..........%
%..........o*o#.#####.#o*o....... oo%
%... ....o*###.........###*o.... ...%
%.o.. .o*###...o*o*o*o...###*o. ..o.%
%...o.**.#..**o.#####.o**..#.**.o...%
%...o.o#...oo##.......##oo...#o.o...%
%..*.oo#..*o##..ooooo..##o*..#oo.*..%
%....oo#..*##..oo...oo..##*..#oo....%
%....*##..o##.oo.....oo.##o..##*....%
%o.o.*o#..o##..oo...oo..##o..#o*.o.o%
%..o.*o#..oo##..ooooo..##oo..#o*.o..%
%..o..o#...*o##.......##o*...#o..o..%
%.....**.#..*oo.#####.oo*..#.**.....%
%.o.o.ooo###...o*ooo*o...###ooo.o.o.%
%.......o*o###.........###o*o.......%
%.o...o....*oo#.#####.#oo*....o.....%
%.o.........*.*ooooooo*.*.........E.%
%o....o.o..o....oo.oo....o..o.o.....%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 180 * TICKS_PER_SECOND,
  diamondsNeeded: 43,
  maxDiamondsNeeded: 50,
  pointsPerDiamond: 10,
  theme: 'space',
};
