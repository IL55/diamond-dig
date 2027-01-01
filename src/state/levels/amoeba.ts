import { TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

export const amoeba: Level = {
  map: `
%%%%%%%%%%%%%%
%1.....%    %%
%......%  a %%
%......o    %%
%.......%%%%%%
%...........E%
%%%%%%%%%%%%%%
`,
  timeLimitTicks: 120 * TICKS_PER_SECOND,
  diamondsNeeded: 8,
  maxDiamondsNeeded: 12,
  pointsPerDiamond: 10,
};
