import { TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

export const testElements: Level = {
  map: `
%%%%%%%%%%%%
%1..%*%....%
%...%s%....%
%....  ....%
%..........%
%.w   .....%
%.........E%
%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 1,
  pointsPerDiamond: 10,
  settings: { slimeChance: 1 / 2 },
};
