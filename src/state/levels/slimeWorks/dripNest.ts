import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const dripNest: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%
%.....................*..%
%.....o.....1...*...o....%
%.......................o%
%....%%%%%.*....%%%%%....%
%.*..%.o.%......%.o.%....%
%*...%%s%%...**.%%s%%....%
%o..... .....*.... ......%
%.....b  .*o.....b  ....*%
%..*..   .....*..   .....%
%.....   .*.*....   .*...%
%........................%
%..*...............*.....%
%............*..*.*....E.%
%.o..*..oo...............%
%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 140 * TICKS_PER_SECOND,
  diamondsNeeded: 13,
  maxDiamondsNeeded: 21,
  pointsPerDiamond: 10,
  settings: { slimeChance: 1 / 24 },
};
