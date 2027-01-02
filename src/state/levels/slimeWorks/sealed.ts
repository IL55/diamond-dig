import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const sealed: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%
%....o....###o.#o.#o.#%
%.1.......###*..*...*.%
%.......oo####.##.#.##%
%.... o.*o###o.#o.#o.#%
%.*ooo.. .#o#.*..*.*..%
%..o...o....##.##.##.#%
%oo*..* ..#....#oo#o.#%
%*..o...o.###....*.*..%
%.......o.####.##.#.##%
%... ....o###o.#o.#.E#%
%.. o. .o.###.*..*....%
%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 60 * TICKS_PER_SECOND,
  diamondsNeeded: 13,
  maxDiamondsNeeded: 15,
  pointsPerDiamond: 10,
};
