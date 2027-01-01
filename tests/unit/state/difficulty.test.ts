import { expect, test } from 'vitest';
import { Campaign } from '../../../src/state/campaign';
import { type Difficulty, atDifficulty, tickMs } from '../../../src/state/difficulty';
import { LEVELS } from '../../../src/state/levels';
import type { Level } from '../../../src/state/types';

const ALL: readonly Difficulty[] = [1, 2, 3, 4, 5];
const level: Level = { map: '1 E', timeLimitTicks: 100, diamondsNeeded: 10, pointsPerDiamond: 10 };

test('the easiest difficulty changes nothing', () => {
  expect(atDifficulty(level, 1)).toEqual(level);
});

test('each step is faster, with less time and no fewer diamonds', () => {
  expect(ALL.map(tickMs)).toEqual([...ALL.map(tickMs)].sort((a, b) => b - a));
  expect(ALL.map((d) => atDifficulty(level, d).timeLimitTicks)).toEqual([100, 90, 80, 70, 60]);
  expect(ALL.map((d) => atDifficulty(level, d).diamondsNeeded)).toEqual([10, 10, 11, 12, 13]);
});

test('a cave with few diamonds asks for no more than it can give', () => {
  const poor = { ...level, maxDiamondsNeeded: 11 };
  expect(ALL.map((d) => atDifficulty(poor, d).diamondsNeeded)).toEqual([10, 10, 11, 11, 11]);
});

test.each(Object.entries(LEVELS))('level %s never asks for fewer diamonds than at first', (_, { diamondsNeeded, maxDiamondsNeeded }) => {
  expect(maxDiamondsNeeded ?? diamondsNeeded).toBeGreaterThanOrEqual(diamondsNeeded);
});

test('a campaign keeps its difficulty after a lost life', () => {
  const campaign = new Campaign([level], { difficulty: 5 });
  expect(campaign.game).toMatchObject({ timeLeft: 60, diamondsNeeded: 13 });
  campaign.giveUp();
  campaign.continue();
  expect(campaign.game).toMatchObject({ timeLeft: 60, diamondsNeeded: 13 });
});
