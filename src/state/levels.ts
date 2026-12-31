import { type Level, TICKS_PER_SECOND } from './game';

export const LEVELS = {
  first: {
    map: `
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% ...o...o. ... ..... oo.o... .. ......%
%.1..*..*.*...o. .o.o.o..*...oo........%
%.......o...........o......o..o.  .....%
%.......o..o .o....o............oo..oo.%
% ..... o.....o.o..... ..........o.oo .%
%.......o...ooo.......o........ .o... o%
%#####.#######################.... .o.o%
%..*........o... .........*......*o.. .%
%.o......... o......o..... . .o .......%
% ...*..*...o.......**.. o........ ..o.%
%.o........... ......o. ..ooo .....o.*.%
%......o...o....... ..*..o.............%
%........o.o....o.o......... ......o. .%
%....o....#######################.#####%
%...*.*.....oo...o......o.....o... o...%
%.....o..oo ooo.... ....o.....*ooo ....%
%oo. ..........*........o*.oo. ... ....%
%..o*........ . ..o...*o...o...o..oo...%
%.....   *.. *..  o.. ........... ...E.%
%. ... ........o....oo.o***o..... ..o..%
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
`,
    timeLimit: 150 * TICKS_PER_SECOND,
    diamondsNeeded: 12,
    pointsPerDiamond: 10,
  },
  /** Used by the integration tests. */
  test: {
    map: `
%%%%%%%%
%  o   %
%  .   %
%  1*E.%
%%%%%%%%
`,
    timeLimit: 60 * TICKS_PER_SECOND,
    diamondsNeeded: 1,
    pointsPerDiamond: 10,
  },
} as const satisfies Record<string, Level>;

export type LevelName = keyof typeof LEVELS;

export function isLevelName(name: string): name is LevelName {
  return Object.hasOwn(LEVELS, name);
}
