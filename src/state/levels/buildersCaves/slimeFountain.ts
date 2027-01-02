import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const slimeFountain: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%... ........o...o...o........ ..o%
%.1...... .o..#**o**#..o. .....o. %
%...o.o..o..o.#*****#.o..o..o.o...%
%..o...o o....#*o*o*#....o o...o..%
%.. .oo..*o...#sssss#...o*..oo. ..%
%.....o...*....     ....*...o.....%
%.........#*o*o*****o*o*#.........%
%..o..o...#*o***ooo***o*#...o..o..%
%.....o...#oo*o*ooo*o*oo#...o.....%
%.... .oo.#sssssssssssss#.oo. ....%
%.o.. ....               .... ..o.%
%..o.#ooo*ooooooooooooooo*ooo#.o..%
%.o..#o*oo**oo**o*o**oo**oo*o#..o.%
%....#**ooooo*ooooooo*ooooo**#....%
%..o.#sssssssssssssssssssssss#.o..%
%o....                       .....%
%o *.o....o.o....*....o.o....o..E.%
%*.........o.....o.....o..........%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 140 * TICKS_PER_SECOND,
  diamondsNeeded: 30,
  maxDiamondsNeeded: 35,
  pointsPerDiamond: 10,
  settings: { slimeChance: 1 / 12 },
};
