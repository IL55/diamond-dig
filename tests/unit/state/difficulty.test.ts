import { expect, test } from 'vitest';
import { Campaign } from '../../../src/state/campaign';
import { type Difficulty, atDifficulty } from '../../../src/state/difficulty';
import { LEVELS } from '../../../src/state/levels';
import type { Level } from '../../../src/state/types';

const ALL: readonly Difficulty[] = [1, 2, 3, 4, 5];
const level: Level = { map: '1 E', timeLimitTicks: 100, diamondsNeeded: 10, pointsPerDiamond: 10 };

const at = (level: Level) => ALL.map((difficulty) => atDifficulty(level, difficulty));

test('each step has less time', () => {
  expect(at(level).map((l) => l.timeLimitTicks)).toEqual([100, 90, 80, 70, 60]);
});

test('each step needs more diamonds, up to all that can be collected', () => {
  expect(at({ ...level, maxDiamondsNeeded: 20 }).map((l) => l.diamondsNeeded)).toEqual([8, 9, 10, 15, 20]);
});

test('loose boulders fall sooner at the two hardest steps', () => {
  expect(at(level).map((l) => l.settings?.fallDelayTicks)).toEqual([2, 2, 2, 1, 1]);
});

test('a cave keeps its own settings', () => {
  expect(atDifficulty({ ...level, settings: { slimeChance: 1 } }, 5).settings).toEqual({ slimeChance: 1, fallDelayTicks: 1 });
});

test('a cave without spare diamonds needs no more than the normal number', () => {
  expect(at(level).map((l) => l.diamondsNeeded)).toEqual([8, 9, 10, 10, 10]);
});

test.each(Object.entries(LEVELS))('level %s does not need fewer diamonds at the hardest difficulty', (_, { diamondsNeeded, maxDiamondsNeeded }) => {
  expect(maxDiamondsNeeded ?? diamondsNeeded).toBeGreaterThanOrEqual(diamondsNeeded);
});

test('a campaign keeps its difficulty after a lost life', () => {
  const campaign = new Campaign([level], { difficulty: 5 });
  expect(campaign.game).toMatchObject({ timeLeft: 60, diamondsNeeded: 10 });
  campaign.giveUp();
  campaign.continue();
  expect(campaign.game).toMatchObject({ timeLeft: 60, diamondsNeeded: 10 });
});
