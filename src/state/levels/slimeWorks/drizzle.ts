import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const drizzle: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%.... ... .....###.*o.o*.o**....%
%.1.. . ... .o.###..o.....*o.*..%
%...o..*.*..o..###.oo..o..***o..%
%..... . .o....###.o*.*.o.*o.*..%
%.. oo...oo. ..####ssssssssssss#%
%o.o* oo.....o*###              %
%..o o.*.......### .oo.o......o.%
%. ..*.o o.o...###. .o....o...oo%
% ..o.ooo.... .###o.o.*.o..oo.*.%
% ..o.....o....### o..o ...o.o .%
%...* o..o..o..###..o.o..o....o.%
%..... ..o..o.......*.....o.....%
%o..oo.oo......###....oo......E.%
%..o.*.....o ..###oo. o....*.. .%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 15,
  maxDiamondsNeeded: 18,
  pointsPerDiamond: 10,
  settings: { slimeChance: 1 / 12 },
};
