import type { Level } from '../types';
import { amoeba } from './amoeba';
import { butterflies } from './butterflies';
import { finale } from './finale';
import { fireflies } from './fireflies';
import { first } from './first';
import { magicWall } from './magicWall';
import { test } from './test';
import { testCoop } from './testCoop';
import { testExtraLife } from './testExtraLife';

export const LEVELS = {
  first,
  fireflies,
  butterflies,
  magicWall,
  amoeba,
  finale,
  test,
  testCoop,
  testExtraLife,
} satisfies Record<string, Level>;

export const CAMPAIGN_LEVELS: readonly Level[] = [first, fireflies, butterflies, magicWall, amoeba, finale];

export type LevelName = keyof typeof LEVELS;

export function isLevelName(name: string): name is LevelName {
  return Object.hasOwn(LEVELS, name);
}
