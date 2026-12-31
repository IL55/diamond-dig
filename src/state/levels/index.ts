import type { Level } from '../types';
import { amoeba } from './amoeba';
import { BUILDERS_CAVES_LEVELS } from './buildersCaves';
import { butterflies } from './butterflies';
import { CO_OP_LEVELS } from './coop';
import { finale } from './finale';
import { fireflies } from './fireflies';
import { first } from './first';
import { magicWall } from './magicWall';
import { OLD_MINE_LEVELS } from './oldMine';
import { SLIME_WORKS_LEVELS } from './slimeWorks';
import { STAR_MINE_LEVELS } from './starMine';
import { test } from './test';
import { testCoop } from './testCoop';
import { testElements } from './testElements';
import { testExtraLife } from './testExtraLife';

export const LEVELS = {
  first,
  fireflies,
  butterflies,
  magicWall,
  amoeba,
  finale,
  ...OLD_MINE_LEVELS,
  ...SLIME_WORKS_LEVELS,
  ...STAR_MINE_LEVELS,
  ...BUILDERS_CAVES_LEVELS,
  ...CO_OP_LEVELS,
  test,
  testCoop,
  testElements,
  testExtraLife,
} satisfies Record<string, Level>;

export type LevelName = keyof typeof LEVELS;

export function isLevelName(name: string): name is LevelName {
  return Object.hasOwn(LEVELS, name);
}
