import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const shelves: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%....................*...*.o...%
%.1..oo.....o.o..o.........o...%
%........ .......*... *..o..*.o%
%. ..o......**..o.o....o.......%
%..sssssssssssssss.....*..o....%
%..               ....o...o...o%
%o*..............*o.*..*o......%
%o...... .o.*...o......o* ..**.%
%..*...*................ .*....%
%...o....o....sssssssssssssss. %
%.*......*....               *o%
%..... ....oo.*.............o.o%
%......**... .. .......*...*..*%
%.o........o.. .o...o..........%
%.*sssssssssssssss..........o*.%
%o.               ..o..*.......%
%.o............*o. ..........E.%
%..o....*......o.....o.........%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 160 * TICKS_PER_SECOND,
  diamondsNeeded: 20,
  maxDiamondsNeeded: 33,
  pointsPerDiamond: 10,
};
