import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const twoSieves: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%...o.....oo....###.o....o*o*o..o.%
%.1..o......o...#o#..o..o**o..o*..%
%...#.#######o###....o.*..*.*.*...%
%oo.o..o.....*....##sssssssssssss#%
%.*.*..*........###               %
%####.######*######....... .oo*.E %
%..o........o...###.......o..*....%
%######.##############.###########%
%######.##############.###########%
%######.##############.###########%
%######.##############.###########%
%.o*.*...o.o*...### ....o..oo.o...%
%.*o.*...o.o.o..###... ......o.o..%
%..*o......*.o.......oo*.o.oo.....%
%#sssssssssssss####..o* o.o*......%
%               ###o.o.oo.*... o..%
%oo* . ...oo..o*###..*....*....o.o%
%o...oooo.o*....### ...o....o.o. o%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 18,
  maxDiamondsNeeded: 21,
  pointsPerDiamond: 10,
  settings: { slimeChance: 1 / 12 },
};
