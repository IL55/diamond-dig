import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const mill: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%
%...................*..%
%.1............*..*....%
%....*........*........%
%...o.o..o.o..o.o.o....%
%......................%
%                      %
%.mmmmmmmmmmmmmmmmmm...%
%                      %
%                      %
%                      %
%.*..****..............%
%....................E.%
%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 120 * TICKS_PER_SECOND,
  diamondsNeeded: 13,
  maxDiamondsNeeded: 13,
  pointsPerDiamond: 10,
};
