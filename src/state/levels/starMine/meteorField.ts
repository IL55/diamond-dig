import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const meteorField: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%........  ....o........... .........%
%.1..........o.*.oo...o........o....o%
%.......... .... o*..... .. .o......o%
%............ooo......  ...oo........%
%...... ............ooo ....... . ..o%
%.. ...o.o...o.o.  .o*o...     ......%
%..........o...ooo .oooooooo o  .. o.%
%......... ..o.o*o...o.o***o oo .....%
%.. .. ....o...oooo..*.o***o**oo.o...%
%..oooo .. *...........o***o*oo...o..%
%..oo*o......oo.....o..ooooooo..o....%
%...ooo.... ..  oo....o.oooo ..o...*.%
%.....o.oooo ....o..o.*o..o ... o....%
%o....o.oo*oo ....o.o .*........o....%
%....o..o***o.... .. ................%
%o..o.*.oo*oo..o......... .. o.......%
%. o.....ooo.o.o............... .. E.%
%o.. .o...o..........................%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 120 * TICKS_PER_SECOND,
  diamondsNeeded: 19,
  maxDiamondsNeeded: 22,
  pointsPerDiamond: 10,
  theme: 'space',
};
