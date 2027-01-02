import { TICKS_PER_SECOND } from '../../constants';
import type { Level } from '../../types';

export const shallowDig: Level = {
  map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
%.........oo..###o..o.o. . ...%
%.1........o.o###*.. ..o.....o%
%......o...* .###..oo.. o.... %
%o. ... ...o..###o..*..o.o..o.%
%....o. o.....###..o .. ......%
%.... .o...........*....o..o..%
%o.o....o. ...###...... .o.o..%
%o .o...... ..###oo..o.....*.*%
%*o.. o....o .###....oo....o..%
%.oo...o..o* .###o.oo...*.....%
%. .o.o o.....###..o*.*...o...%
%.o...*......o###..o........E.%
%.*....o.oo..o###.oo.. o.oo...%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
  timeLimitTicks: 100 * TICKS_PER_SECOND,
  diamondsNeeded: 11,
  maxDiamondsNeeded: 13,
  pointsPerDiamond: 10,
};
