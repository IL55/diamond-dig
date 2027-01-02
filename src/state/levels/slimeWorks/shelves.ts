import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const shelves: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%...o...o....o........oo..oo..o%
%.1.o....o....oo.o.o..o........%
%.......o.o.o...o.......... o..%
%..o.  ....... .o... ........oo%
%...o**o......oo*.......o......%
%.......o....o*..*.....o**.....%
%o....***........o......o.*....%
%o...ooo*.......*......*o.*....%
%*...*..*......o.*......o.....o%
%o...*..*.....o.........o......%
%...o*oo*....oo*oo.....oo**...o%
%w.#######w.#######w.#######w.#%
%.....o.oo........oo.....o ....%
%...o.*o.oo......... o.o.*..oo.%
%.o..o.oo.oo..o  . ...o. .....o%
%....o..o.o......o..... .o.o...%
%. .. ...o...o...........o...E.%
%...oo.........o...o.oo.. .o...%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 24,
  maxDiamondsNeeded: 28,
  pointsPerDiamond: 10,
};
