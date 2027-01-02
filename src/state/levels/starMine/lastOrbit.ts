import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const lastOrbit: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%......oo..........o..........oo....o.%
%.1....o..o. ............. .o..o....o.%
%.......o.o.o.............o.o.o..... o%
%o.............####.####.............o%
%*of   .o...o##*.o*.*o.*##o...o.   fo*%
%.. *o o..o##..oo..o..oo..##o..o o* ..%
%..    ...##.o..**o.o**..o.##...    ..%
%..*...ooo#*.ooo..ooo..ooo.*#ooo...*..%
%...*oo*o##..o..o*...*o..o..##o*oo*...%
%..o*o...#.*..o**..o..**o..*.#...o*o..%
%.o.*oo*.##..o.o.*...*.o.o..##.*oo*.o.%
%.... o.oo*oo*ooo..*..ooo*oo*oo.o ....%
%o........##o*.*.*.*.*.*.*o##........o%
%.o......oo##o.*o..*..o*.o##oo......o.%
%....o. .o.. ##.**.o.**.## ..o. .o....%
%..o........o..####.####..o........o..%
%...o.....o.o..*.. . ..*..o.o.....o...%
%....oo...o....ooo...ooo....o...oo....%
% ......oo..*...oo...oo...*..oo.....E %
%....o.o ...o o..o...o..o o... o.o....%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 180 * TICKS_PER_SECOND,
  diamondsNeeded: 48,
  maxDiamondsNeeded: 57,
  pointsPerDiamond: 10,
  theme: 'space',
};
