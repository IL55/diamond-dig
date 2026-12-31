import { LEVELS } from '../levels';
import { BUILDERS_CAVES_LEVELS } from '../levels/buildersCaves';
import { CO_OP_LEVELS } from '../levels/coop';
import { OLD_MINE_LEVELS } from '../levels/oldMine';
import { SLIME_WORKS_LEVELS } from '../levels/slimeWorks';
import { STAR_MINE_LEVELS } from '../levels/starMine';
import type { Level } from '../types';
import type { Cave, Series } from './types';

const { first, fireflies, butterflies, magicWall, amoeba, finale } = LEVELS;

const caves = (levels: Readonly<Record<string, Level>>): Cave[] =>
  Object.entries(levels).map(([id, level]) => ({ id, level }));

export const SERIES: readonly Series[] = [
  { name: 'Introduction', caves: caves({ first, fireflies, butterflies, magicWall, amoeba, finale }) },
  { name: 'The Old Mine', caves: caves(OLD_MINE_LEVELS) },
  { name: 'The Slime Works', caves: caves(SLIME_WORKS_LEVELS) },
  { name: 'The Star Mine', caves: caves(STAR_MINE_LEVELS) },
  { name: 'The Builder’s Caves', caves: caves(BUILDERS_CAVES_LEVELS) },
];

export const CO_OP_SERIES: readonly Series[] = [{ name: 'Two Players: Better Together', caves: caves(CO_OP_LEVELS) }];
