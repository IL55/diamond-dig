import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const dripNest: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%....... .. .###....**oo....%
%.1....o.....###.o*oo*.*.*..%
%...oo...o.* ###..**o**o..*.%
%oo..oo.. o..###.o.o*.oo.o..%
%o*..........####ssssssssss#%
%.oo.o. ..o.o###            %
%oo.o..oo...*###.... .......%
%o*oo..o*..o.###... .o. ....%
%...*.....o..###....... ..o.%
%.....b  ....#o#.. .......*o%
%o.*..   ......#..o..o.o..o.%
%.o.o.   ....#....o.ooo*....%
%.. .......o ###. .o*oo...E.%
%.o... .o.. .### .. ..o... .%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 19,
  maxDiamondsNeeded: 22,
  pointsPerDiamond: 10,
  settings: { slimeChance: 1 / 12 },
};
