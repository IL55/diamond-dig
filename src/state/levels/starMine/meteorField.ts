import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const meteorField: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%.......o.o. .................o...o .%
%.1.....o..*.. ....o............oo...%
%.......o.....o.......o..... . o.o...%
% .. .*o.o ....o....*oo.o...o...o...o%
%. .o.... ....o*o..*. ...*o...o..o...%
%..o.. o........o.*..o...o*o *.....*.%
%....o..*... ooo..o.....o........o...%
%........o.o........oo*oo*....  ..*..%
%.......o. oo*o*o..oo.*  .o o.o**.o.o%
% ....o. ...... .o.......o..o*. ...*.%
%*.*........*.. o.o....oo...oo...o...%
%..o..........o .o...*..o..o.o..*. o %
%...o o..o.........oo...*..o.oo......%
%o..o*. o...... ..o.....o...........*%
%o... ..o...o o.*oo.o......... .o...o%
%o. .o..o.oo*o...*. o...o.o...*......%
%..o..o.oo.. . ...o.....o....o*....E.%
%oo.oo................... ....oo*....%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 120 * TICKS_PER_SECOND,
  diamondsNeeded: 25,
  maxDiamondsNeeded: 35,
  pointsPerDiamond: 10,
  theme: 'space',
};
