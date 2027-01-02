import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const hourglass: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%.....o. ............... .o... .%
%.1..o#####################o....%
%...o..#ooooooooooooooooo#..o ..%
%....o.o#o*oo*ooooo*oo*o#o.o....%
%.....o.*#ooooooooooooo#*.o.....%
%o...o....#ooooooooooo#....o...o%
%.....o...o#ooooooooo#o...o.....%
%.. o.o.o..o#ooooooo#o..o.o.o ..%
%...o....o...#.....#...o....o...%
%.o.........#.......#.........o.%
%o. ..o....#.........#....o.. .o%
%...*.....#.....*.....#.....*...%
%o.......#..*.......*..#.......o%
%*...o..#....*..*..*....#..o...*%
%..o.o.#.*.....*.*.....*.#.o.o..%
%.o.oo####.###########.####oo...%
% ...o. .o..o ..... o..o. .o..E %
%.......o ............. o.......%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 13,
  maxDiamondsNeeded: 15,
  pointsPerDiamond: 10,
};
