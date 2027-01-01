import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const lastDrop: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%
%..................%
%...............1..%
%..................%
%.........o........%
%..................%
%........b  .......%
%........   .......%
%........   .......%
%..................%
%..f  .............%
%..   ..........E..%
%..................%
%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 70 * TICKS_PER_SECOND,
  diamondsNeeded: 9,
  maxDiamondsNeeded: 9,
  pointsPerDiamond: 10,
};
