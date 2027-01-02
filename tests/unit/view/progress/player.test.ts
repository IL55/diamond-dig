import { expect, test } from 'vitest';
import { type Progress, NO_PROGRESS } from '../../../../src/state/series/progress';
import type { Cave } from '../../../../src/state/series/types';
import { PlayerProgress } from '../../../../src/view/progress/player';

const cave = (id: string): Cave => ({
  id,
  level: { map: '1E', timeLimitTicks: 100, diamondsNeeded: 0, pointsPerDiamond: 10 },
});
const series = [
  { name: 'One', caves: [cave('a'), cave('b')] },
  { name: 'Two', caves: [cave('c'), cave('d'), cave('e')] },
];

function setup(saved: Progress = NO_PROGRESS) {
  const saves: Progress[] = [];
  return { saves, progress: new PlayerProgress(series, { load: () => saved, save: (value) => saves.push(value) }) };
}

test('finishing a series leads to the first cave of the next one', () => {
  const { progress, saves } = setup({ bestScores: { a: 0 } });
  const campaign = progress.createCampaign(1, 1);
  expect([campaign.levelNumber, campaign.levelCount]).toEqual([2, 2]);

  campaign.tick(['right']);
  expect(campaign.status).toBe('completed');
  expect(Object.keys(saves.at(-1)!.bestScores)).toEqual(['a', 'b']);
  expect(progress.summary).toBe('Continue with cave 1 of 3: Two.\nTotal of your best scores: 0.');

  const next = progress.createCampaign(1, 1);
  expect([next.levelNumber, next.levelCount]).toEqual([1, 3]);
});

test('starts from the first series again when every cave is completed', () => {
  const { progress } = setup({ bestScores: { a: 10, b: 20, c: 30, d: 0, e: 0 } });
  expect(progress.summary).toBe('You have completed every cave.\nTotal of your best scores: 60.');
  const campaign = progress.createCampaign(1, 1);
  expect([campaign.levelNumber, campaign.levelCount]).toEqual([1, 2]);
});

test('can start at a chosen cave', () => {
  const { progress } = setup({ bestScores: { a: 0, b: 0, c: 0 } });
  const campaign = progress.createCampaign(1, 1, 'b');
  expect([campaign.levelNumber, campaign.levelCount]).toEqual([2, 2]);
});

test('a cave passed at any difficulty opens the next one at every difficulty', () => {
  const { progress } = setup();
  progress.createCampaign(1, 1).tick(['right']);
  const harder = progress.createCampaign(1, 5);
  expect(harder).toMatchObject({ levelNumber: 2, difficulty: 5 });
  harder.tick(['right']);
  expect(progress.createCampaign(1, 2)).toMatchObject({ levelNumber: 1, levelCount: 3, difficulty: 2 });
});

test('a new game starts at the cave where the last one stopped', () => {
  const { progress, saves } = setup({ bestScores: { a: 0, b: 0, c: 0 }, lastWon: 'c' });
  progress.createCampaign(1, 1, 'b').tick(['none']);
  expect(saves.at(-1)!.lastPlayed).toBe('b');
  expect(progress.summary).toContain('Continue with cave 2 of 2: One.');
  expect(progress.createCampaign(1, 1)).toMatchObject({ levelNumber: 2, levelCount: 2 });
});

test('a cave that is only shown is not remembered', () => {
  const { progress, saves } = setup();
  progress.createCampaign(1, 1);
  expect(saves).toEqual([]);
});
