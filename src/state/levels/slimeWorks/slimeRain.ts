import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const slimeRain: Level = {
  map: `
%%%%%%%%%%%%%%%%%%
%%%%%%%%%%%%%%%%%%
%%*o**o**o**o**o%%
%%ssssssssssssss%%
%.              .%
%.              .%
%.              .%
%.              .%
%................%
%................%
%.1............E.%
%................%
%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 8,
  maxDiamondsNeeded: 8,
  pointsPerDiamond: 10,
  settings: { slimeChance: 1 / 20 },
};
