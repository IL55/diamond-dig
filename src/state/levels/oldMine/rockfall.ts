import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const rockfall: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%........o..o..###o........ ....%
%.1............###....o... .....%
%...o.ooooooo.o###..o...........%
%oo...oo..o....###....o.......oo%
%.o......oo.o...... oo.o ..o..o.%
%oo.o.o..*ooo..###..o.....o.*..o%
%.o.*....oo.o.o###ooo ..o . . .o%
%..o...o.o*oo*.###o.o...o.....o.%
%o.oo....*o.o.o###oo.. .......*.%
%...*...o...o.o###. . ......o...%
%.o.o..o.oo...o###o...oo..oo*..o%
%oo..o.o..o..o*###..o.....**o...%
%...........o..###..oo.o..o...E.%
%...o..........###*.o.o. .......%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 11,
  maxDiamondsNeeded: 13,
  pointsPerDiamond: 10,
};
