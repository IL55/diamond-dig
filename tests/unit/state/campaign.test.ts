import { describe, expect, test } from 'vitest';
import { Campaign } from '../../../src/state/campaign';
import { EXTRA_LIFE_POINTS, START_LIVES } from '../../../src/state/constants';
import type { Level } from '../../../src/state/types';

const level = (map: string): Level => ({ map, timeLimitTicks: 100, diamondsNeeded: 1, pointsPerDiamond: 10 });
const LEVELS = [level('1*E'), level('1**E')];

function win(campaign: Campaign): void {
  while (campaign.status === 'playing') campaign.tick(['right']);
}

test('winning a level leads to the next one and keeps the score', () => {
  const campaign = new Campaign(LEVELS);
  win(campaign);
  expect(campaign).toMatchObject({ status: 'levelWon', levelNumber: 1, score: 10 });
  campaign.continue();
  expect(campaign).toMatchObject({ status: 'playing', levelNumber: 2, levelCount: 2, score: 10 });
  win(campaign);
  expect(campaign).toMatchObject({ status: 'completed', score: 30, lives: START_LIVES });
});

test('losing a life restarts the level without its score', () => {
  const campaign = new Campaign([level('1* %')]);
  while (campaign.status === 'playing') campaign.tick(['right']);
  expect(campaign).toMatchObject({ status: 'lifeLost', lives: START_LIVES - 1, score: 10 });
  campaign.continue();
  expect(campaign).toMatchObject({ status: 'playing', levelNumber: 1, lives: START_LIVES - 1, score: 0 });
  expect(campaign.game.players[0]).toMatchObject({ x: 0 });
});

test('losing the last life ends the game, and continuing starts again at the same level', () => {
  const campaign = new Campaign(LEVELS);
  win(campaign);
  campaign.continue();
  for (let life = START_LIVES; life > 1; life--) {
    campaign.giveUp();
    expect(campaign.status).toBe('lifeLost');
    campaign.continue();
  }
  campaign.giveUp();
  expect(campaign).toMatchObject({ status: 'gameOver', lives: 0, score: 10 });
  campaign.continue();
  expect(campaign).toMatchObject({ status: 'playing', levelNumber: 2, lives: START_LIVES, score: 0 });
});

test('can start at a later level, and reports each win with the score of that level', () => {
  const wins: number[][] = [];
  const campaign = new Campaign([...LEVELS, level('1*E')], {
    startAt: 2,
    onLevelWon: (...win) => wins.push(win),
  });
  expect(campaign.levelNumber).toBe(2);
  win(campaign);
  campaign.tick([]);
  campaign.continue();
  win(campaign);
  expect(wins).toEqual([[2, 20], [3, 10]]);
});

test('one death costs one life, however long the player waits', () => {
  const campaign = new Campaign([level('1 ')]);
  for (let tick = 0; tick < 300; tick++) campaign.tick([]);
  expect(campaign).toMatchObject({ status: 'lifeLost', lives: START_LIVES - 1 });
});

test('the player cannot move after giving up', () => {
  const campaign = new Campaign([level('1 ')]);
  campaign.giveUp();
  campaign.tick(['right']);
  expect(campaign.game.players[0]).toMatchObject({ x: 0 });
});

test('giving up after winning costs nothing', () => {
  const campaign = new Campaign(LEVELS);
  win(campaign);
  campaign.giveUp();
  expect(campaign).toMatchObject({ status: 'levelWon', lives: START_LIVES });
});

test('continuing while playing does nothing', () => {
  const campaign = new Campaign(LEVELS);
  campaign.tick(['right']);
  const { game } = campaign;
  campaign.continue();
  expect(campaign.game).toBe(game);
});

describe('extra lives', () => {
  const halfway = { ...level('1* %'), pointsPerDiamond: EXTRA_LIFE_POINTS / 2 };
  const rich = { ...level('1*E'), pointsPerDiamond: EXTRA_LIFE_POINTS };

  test('are earned at each points goal', () => {
    const campaign = new Campaign([rich, rich]);
    campaign.tick(['right']);
    expect(campaign).toMatchObject({ lives: START_LIVES + 1, ticksSinceExtraLife: 0 });
    expect(campaign.game.events).toContain('extraLife');
    win(campaign);
    campaign.continue();
    expect(campaign.ticksSinceExtraLife).toBeUndefined();
    win(campaign);
    expect(campaign.lives).toBe(START_LIVES + 2);
  });

  test('are not earned before the goal', () => {
    const campaign = new Campaign([halfway]);
    campaign.tick(['right']);
    expect(campaign.lives).toBe(START_LIVES);
  });

  test('cannot be earned twice by repeating a level', () => {
    const campaign = new Campaign([rich]);
    campaign.tick(['right']);
    campaign.giveUp();
    campaign.continue();
    campaign.tick(['right']);
    expect(campaign.lives).toBe(START_LIVES);
  });

  test('can be earned again in a new game', () => {
    const campaign = new Campaign([rich]);
    win(campaign);
    campaign.continue();
    expect(campaign.lives).toBe(START_LIVES);
    campaign.tick(['right']);
    expect(campaign.lives).toBe(START_LIVES + 1);
  });
});
