import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const allOrNothing: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%
%...o.#o.#o.###o.#o.#o.#o.%
%.1..*.*...*###.*..*.*...*%
%....###.##.####.#.##.###.%
%oo#o.#o.#o.###o.#o.#o.#o.%
%*..*...*.*.###*...*.*..*.%
%.##.##.###.#o#.###.#.##.#%
%o.#o.#o.#....#..#o.#o.#oo%
%*...*..*...#......*..*.*.%
%#.##.##.##.####.#.##.##.#%
%o.#o.#o.#o.###o.#o.#o.#E.%
%.*..*..*.*.###*..*...*...%
%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 24,
  maxDiamondsNeeded: 28,
  pointsPerDiamond: 10,
};
