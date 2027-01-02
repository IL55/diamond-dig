import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const antennas: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%........ ......oo.oo...... ....... %
%.1.o...o....o.. o.o ..o....o...o.o.%
%...ooo.....oo..  *  ..oo.....oooo.o%
%..*.o#o.......o..o..o.......o#o.*..%
%.. ..o#oo.oo ...ooo... oo.oo#o.. ..%
%......#o*...o.........o...*o#......%
%.ooo.o.#oo..o....o....o..oo#.o.ooo.%
%.*......#ooo...o.*.o...ooo#......*.%
%.o... o..##*ooooo*ooooo*##..o ...o.%
%... .......#############....... ...%
%o..o...........#*.*#...........o..o%
%.......... . .#oo.oo#. . ..........%
%.oo...*.... ..#.o.o.#.. ....*...oo.%
%..o...o.....o#*o...o*#o.....o...o..%
%...o ....oo..###...###..oo.... o...%
%...o.o...*...............*...o.o...%
%...o..o......*o..o..o*......o..o.E.%
%. .*....o....o.......o....o....*. .%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 160 * TICKS_PER_SECOND,
  diamondsNeeded: 18,
  maxDiamondsNeeded: 21,
  pointsPerDiamond: 10,
  theme: 'space',
};
