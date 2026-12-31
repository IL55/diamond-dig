import { LEVELS } from '../levels';
import { OLD_MINE_LEVELS } from '../levels/oldMine';
import { SLIME_WORKS_LEVELS } from '../levels/slimeWorks';
import type { Level } from '../types';
import type { Cave, Series } from './types';

const { first, fireflies, butterflies, magicWall, amoeba, finale } = LEVELS;

const caves = (levels: Readonly<Record<string, Level>>): Cave[] =>
  Object.entries(levels).map(([id, level]) => ({ id, level }));

export const SERIES: readonly Series[] = [
  { name: 'Introduction', caves: caves({ first, fireflies, butterflies, magicWall, amoeba, finale }) },
  { name: 'The Old Mine', caves: caves(OLD_MINE_LEVELS) },
  { name: 'The Slime Works', caves: caves(SLIME_WORKS_LEVELS) },
];
