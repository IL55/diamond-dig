import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const gravityWell: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%.......o.o. .................o..%
%.1....o....o..*.. ....o.........%
%...oo..........o.....o.......o..%
%... ..o.o... .. .**.o ....o....*%
%oo.o...o...o...o. .o.........**o%
%..*. ...*o...o..o.....o...o.....%
%...o.*..*...o*o.*.....*.....o..*%
%....*ossssssssssssssssssss......%
%....o.                    ...*..%
%.......ossssssssssssssss.*.*.o**%
%.o.o ...                ....*..o%
%*.....*.*.ssssssssssss.o.o....oo%
%...*o...o.            ...o..o...%
%*..o..o.o..*ssssssss *..*.......%
%..*o...*..o.        o..o*..o....%
%.. ..*.....o...........*o... ...%
%...* o.*oo.o...........*...oo.E.%
%o..o.oo*o...*. *...o.o...*......%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 120 * TICKS_PER_SECOND,
  diamondsNeeded: 29,
  maxDiamondsNeeded: 41,
  pointsPerDiamond: 10,
  theme: 'space',
  settings: { slimeChance: 1 / 6 },
};
