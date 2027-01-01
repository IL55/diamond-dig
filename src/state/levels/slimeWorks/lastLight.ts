import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const lastLight: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%
%.....*..o.........%
%.1................%
%.....*..w...o....o%
%..o.........o.....%
%..................%
%*....*.o.o.*.*...o%
%##w.##########w.##%
%.*...........*...*%
%.......f   ...*...%
%.......    .......%
%.*.....    .......%
%.....*......*...E.%
%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 8,
  maxDiamondsNeeded: 10,
  pointsPerDiamond: 10,
};
