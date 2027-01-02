import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const lastLight: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%
%...o..o.....o..o..o%
%.1...oo.ooo.oo.....%
%...... ..*.. ......%
%......ooooooo......%
%....ooo.###.ooo....%
%o......#*o*#......o%
%o..o.o#*...*#o.o..o%
%...oo.#o*.*o#.oo...%
%o. . . #...# . . .o%
%...*..o.#.#.o..*...%
%..*..o.......o.....%
%.o ....o...o.... E.%
%oo ............. ..%
%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 80 * TICKS_PER_SECOND,
  diamondsNeeded: 9,
  maxDiamondsNeeded: 10,
  pointsPerDiamond: 10,
};
