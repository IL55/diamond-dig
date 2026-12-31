import type { Level } from '../types';
import { first } from './first';
import { test } from './test';

export const LEVELS = { first, test } satisfies Record<string, Level>;

export type LevelName = keyof typeof LEVELS;

export function isLevelName(name: string): name is LevelName {
  return Object.hasOwn(LEVELS, name);
}
