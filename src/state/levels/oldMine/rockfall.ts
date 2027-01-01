import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const rockfall: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%.o... .. ......*.....  .....%
%........... .............o..%
%ooo.o.oo.o.oo..ooo.o....o..o%
%o.....oo.ooo.o....o..ooo.o.o%
%.o.ooo.ooo.ooooo...o.oo.ooo.%
%...o......oo.oo...o...o....o%
%.ooo.oo.o....o....oo..oo...o%
%.o .................o.......%
%..o....o..*..1. ..... ......%
%.. ....................*....%
%....**............. .. . ...%
%..............*.............%
%......*.... . *............*%
%.....................*......%
%.E... ......*..*.*..... ....%
%....o.. .... * . . .. *.....%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 130 * TICKS_PER_SECOND,
  diamondsNeeded: 12,
  maxDiamondsNeeded: 13,
  pointsPerDiamond: 10,
};
