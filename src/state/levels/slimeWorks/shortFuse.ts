import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const shortFuse: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%
%......................%
%...................1..%
%.......*.........*....%
%...o.o..o.o..o.o.o....%
%......................%
%                      %
%.mmmmmmmmmmmmmmmmmm...%
%                      %
%                      %
%                      %
%..............*.......%
%.E..........*....*....%
%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 7,
  maxDiamondsNeeded: 7,
  pointsPerDiamond: 10,
  settings: { magicWallTicks: 10 * TICKS_PER_SECOND },
};
