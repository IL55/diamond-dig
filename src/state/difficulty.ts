import { FALL_DELAY_TICKS } from './constants';
import type { Level } from './types';

export type Difficulty = 1 | 2 | 3 | 4 | 5;

interface DifficultySettings {
  readonly timePercent: number;
  readonly fallDelayTicks: number;
  diamondsNeeded(normal: number, most: number): number;
}

const SETTINGS: Readonly<Record<Difficulty, DifficultySettings>> = {
  1: { timePercent: 100, fallDelayTicks: FALL_DELAY_TICKS, diamondsNeeded: (normal) => normal * 0.75 },
  2: { timePercent: 90, fallDelayTicks: FALL_DELAY_TICKS, diamondsNeeded: (normal) => normal * 0.875 },
  3: { timePercent: 80, fallDelayTicks: FALL_DELAY_TICKS, diamondsNeeded: (normal) => normal },
  4: { timePercent: 70, fallDelayTicks: 1, diamondsNeeded: (normal, most) => (normal + most) / 2 },
  5: { timePercent: 60, fallDelayTicks: 1, diamondsNeeded: (_, most) => most },
};

export const EASIEST: Difficulty = 1;
export const HARDEST: Difficulty = 5;

export function isDifficulty(value: number): value is Difficulty {
  return Object.hasOwn(SETTINGS, value);
}

export function atDifficulty(level: Level, difficulty: Difficulty): Level {
  const { timePercent, fallDelayTicks, diamondsNeeded } = SETTINGS[difficulty];
  return {
    ...level,
    timeLimitTicks: Math.round((level.timeLimitTicks * timePercent) / 100),
    diamondsNeeded: Math.round(diamondsNeeded(level.diamondsNeeded, level.maxDiamondsNeeded ?? level.diamondsNeeded)),
    settings: { ...level.settings, fallDelayTicks },
  };
}
