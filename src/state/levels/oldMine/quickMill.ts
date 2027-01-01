import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const quickMill: Level = {
  map: `
%%%%%%%%%%%%%%%%%%
%................%
%..............1.%
%..o..o..o..o....%
%................%
%                %
%mmmmmmmmmmmmm...%
%                %
%                %
%                %
%                %
%................%
%.E..............%
%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 70 * TICKS_PER_SECOND,
  diamondsNeeded: 3,
  maxDiamondsNeeded: 3,
  pointsPerDiamond: 10,
};
