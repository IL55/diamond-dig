import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const pillars: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%......o.ooo###o..o.......###....ooo....%
%.1.#o#.#o#o###.#.#.#o#.#.###.#.#.#.#*#o%
%....o...o..###oooo.o....o###....o...o.*%
%..*.o...*..#o#...*....o.*###....oo.o...%
%.#o#.#.#o#.#...#.#.#.#.#.#o#o#o#o#.#.#.%
%.o......o....#..o...oo.....#....*...o..%
%.o...*.....###o..o..*o...#....o...o.*..%
%.#.#.#o#.#o###.#o#.#o#.#.###.#.#.#.#o#.%
%...o.......###.o*....o.o.###oo....o.o.o%
%......o....###.o.ooo.ooo.###oo.o..o....%
%o#o#.#.#o#.###.#.#.#o#.#o###.#.#.#.#o#.%
%o..o..o..o.###........o..###.o..oo.o*.o%
%...*o.*o.*o###*oo.....oo.###o*o....*...%
%.#.#o#*#.#.###o#.#.#.#.#o###.#.#.#o#.E.%
%o.oo*o.....###..ooo......###..oo..oo...%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 13,
  maxDiamondsNeeded: 15,
  pointsPerDiamond: 10,
};
