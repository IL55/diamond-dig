import type { Level } from '../types';
import { amoeba } from './amoeba';
import { butterflies } from './butterflies';
import { fireflies } from './fireflies';
import { first } from './first';
import { magicWall } from './magicWall';
import { test } from './test';

export const LEVELS = { first, fireflies, butterflies, amoeba, magicWall, test } satisfies Record<string, Level>;

export type LevelName = keyof typeof LEVELS;

export function isLevelName(name: string): name is LevelName {
  return Object.hasOwn(LEVELS, name);
}
