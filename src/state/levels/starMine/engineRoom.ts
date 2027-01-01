import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const engineRoom: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%...............**...............%
%.%%%%%%%%%%%%%...%%%%%%%%%%%%%%.%
%...............1..............%.%
%.%............................%.%
%.%..o..o..o..o..o..o..o..o..o.%.%
%.%............................%.%
%.%                         ...%.%
%.%mmmmmmmmmmmmmmmmmmmmmmmmm...%.%
%.%                         ...%.%
%.%                         ...%*%
%.%                         ...%.%
%.%............................%.%
%.%..............................%
%.%..*.............*...........%.%
%.%%%%%%%%%%%%%%%%%%%%%%%%%%%%%..%
%...........................*...E%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 180 * TICKS_PER_SECOND,
  diamondsNeeded: 9,
  maxDiamondsNeeded: 9,
  pointsPerDiamond: 10,
  theme: 'space',
  settings: { magicWallTicks: 15 * TICKS_PER_SECOND },
};
