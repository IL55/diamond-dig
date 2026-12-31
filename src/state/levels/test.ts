import { TICKS_PER_SECOND } from '../constants';
import type { Level } from '../types';

/** Used by the integration tests. */
export const test: Level = {
  map: `
%%%%%%%%
%  o   %
%  .   %
%  1*E.%
%%%%%%%%
`,
  timeLimit: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 1,
  pointsPerDiamond: 10,
};
