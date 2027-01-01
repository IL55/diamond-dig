import type { Level } from './types';

export type Difficulty = 1 | 2 | 3 | 4 | 5;

interface DifficultySettings {
  readonly ticksPerSecond: number;
  readonly timePercent: number;
  readonly diamondsPercent: number;
}

const SETTINGS: Readonly<Record<Difficulty, DifficultySettings>> = {
  1: { ticksPerSecond: 7, timePercent: 100, diamondsPercent: 100 },
  2: { ticksPerSecond: 8, timePercent: 90, diamondsPercent: 100 },
  3: { ticksPerSecond: 9, timePercent: 80, diamondsPercent: 110 },
  4: { ticksPerSecond: 10, timePercent: 70, diamondsPercent: 120 },
  5: { ticksPerSecond: 11, timePercent: 60, diamondsPercent: 130 },
};

export const EASIEST: Difficulty = 1;
export const HARDEST: Difficulty = 5;

export function isDifficulty(value: number): value is Difficulty {
  return Object.hasOwn(SETTINGS, value);
}

export function tickMs(difficulty: Difficulty): number {
  return 1000 / SETTINGS[difficulty].ticksPerSecond;
}

export function atDifficulty(level: Level, difficulty: Difficulty): Level {
  const { timePercent, diamondsPercent } = SETTINGS[difficulty];
  const wanted = Math.ceil((level.diamondsNeeded * diamondsPercent) / 100);
  return {
    ...level,
    timeLimitTicks: Math.round((level.timeLimitTicks * timePercent) / 100),
    diamondsNeeded: Math.min(wanted, level.maxDiamondsNeeded ?? wanted),
  };
}
