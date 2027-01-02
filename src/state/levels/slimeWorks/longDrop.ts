import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const longDrop: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%...o...###.o.oo.o###...o...%
%.1..o..###.*o.*..###o#o#.#.%
%....oo.#####*###.#o#..o..oo%
%oo....o###.o.....#....*....%
%oo.oo..#o#.*.......#.#.#o#.%
%oo.oo....###.##.####.oo..o.%
%...*o..#.........###.**..*.%
%....ooo###.......###.#o#o#.%
%..o*o.*#####.##.####...o..o%
%..*o...###.o.o...###.o....*%
%..ooo.o###o......###o#.#o#.%
%o.*oooo####.###.####.oo....%
%..o.oo.###o.o..*.###..o....%
%.o*.ooo###o.*.o..###.#.#.#.%
%.*..oo.######.##.###......o%
%.o.o.oo###....o.o###....oo*%
%.o.*.o.###o....o.###.#o#o#.%
%o.o..*.###*##.######...o...%
%.......###......o###.....E.%
%.......###..o.o..###.#.#.#.%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 17,
  maxDiamondsNeeded: 20,
  pointsPerDiamond: 10,
};
