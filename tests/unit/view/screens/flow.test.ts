import { expect, test } from 'vitest';
import { Campaign } from '../../../../src/state/campaign';
import { START_LIVES } from '../../../../src/state/constants';
import { CaveMenu } from '../../../../src/view/screens/caveMenu';
import { ScreenFlow } from '../../../../src/view/screens/flow';

const level = { map: '1 ', timeLimitTicks: 100, diamondsNeeded: 1, pointsPerDiamond: 10 };
const series = [{ name: 'One', caves: ['a', 'b', 'c'].map((id) => ({ id, level })) }];
const createMenu = () => new CaveMenu(series, { bestScores: { a: 0 } });

function setup() {
  const requested: number[] = [];
  const requestedCaves: (string | undefined)[] = [];
  const erased: boolean[] = [];
  const flow = new ScreenFlow({
    createCampaign: (playerCount, caveId) => {
      requested.push(playerCount);
      requestedCaves.push(caveId);
      return new Campaign([level]);
    },
    createMenu,
    eraseProgress: () => erased.push(true),
  });
  return { flow, requested, requestedCaves, erased };
}

test('starts at the title, where pausing and giving up do nothing', () => {
  const { flow } = setup();
  flow.escape();
  flow.giveUp();
  expect(flow.mode).toBe('title');
  expect(flow.campaign.lives).toBe(START_LIVES);
  flow.confirm();
  expect(flow.mode).toBe('playing');
});

test.each(['confirm', 'escape'] as const)('%s resumes a paused game', (resume) => {
  const { flow } = setup();
  flow.confirm();
  flow.pause();
  flow.pause();
  expect(flow.mode).toBe('paused');
  flow[resume]();
  expect(flow.mode).toBe('playing');
});

test('giving up while paused does nothing', () => {
  const { flow } = setup();
  flow.confirm();
  flow.pause();
  flow.giveUp();
  expect(flow.campaign.lives).toBe(START_LIVES);
});

test('a finished level cannot be paused, and confirming continues', () => {
  const { flow } = setup();
  flow.confirm();
  flow.giveUp();
  flow.pause();
  expect(flow.mode).toBe('playing');
  flow.confirm();
  expect(flow.campaign.status).toBe('playing');
});

test('starts with the chosen number of players', () => {
  const { flow, requested } = setup();
  flow.start(2);
  flow.start(1);
  expect(flow.mode).toBe('playing');
  expect(requested).toEqual([1, 2]);
});

test('escape leads to the title only when the game is over', () => {
  const { flow } = setup();
  flow.confirm();
  while (flow.campaign.status !== 'gameOver') {
    flow.giveUp();
    if (flow.campaign.status === 'lifeLost') {
      flow.escape();
      expect(flow.mode).toBe('playing');
      flow.confirm();
    }
  }
  flow.escape();
  expect(flow.mode).toBe('title');
  flow.start(1);
  expect(flow.campaign.lives).toBe(START_LIVES);
});

test('confirming after the last level starts a new campaign for the same number of players', () => {
  const requested: number[] = [];
  const flow = new ScreenFlow({
    createCampaign: (playerCount) => {
      requested.push(playerCount);
      return new Campaign([{ ...level, map: playerCount === 2 ? '1E2' : '1E', diamondsNeeded: 0 }]);
    },
    createMenu,
    eraseProgress: () => {},
  });
  flow.start(2);
  const finished = flow.campaign;
  finished.tick(['right', 'left']);
  expect(finished.status).toBe('completed');
  flow.confirm();
  expect(flow.campaign).not.toBe(finished);
  expect(flow.campaign.status).toBe('playing');
  expect(requested).toEqual([1, 2, 2]);
});

test('plays the cave chosen in the menu', () => {
  const { flow, requestedCaves } = setup();
  flow.chooseCave();
  expect(flow.mode).toBe('choosingCave');
  flow.start(2);
  expect(flow.mode).toBe('choosingCave');
  flow.moveSelection('left');
  flow.confirm();
  expect(flow.mode).toBe('playing');
  expect(flow.menu).toBeUndefined();
  expect(requestedCaves).toEqual([undefined, 'a']);
});

test('escape leaves the menu, which cannot be opened during a game', () => {
  const { flow } = setup();
  flow.chooseCave();
  flow.escape();
  expect(flow.mode).toBe('title');
  expect(flow.menu).toBeUndefined();
  flow.start(1);
  flow.chooseCave();
  expect(flow.mode).toBe('playing');
});

test('quits to the title when paused or after a level ends, but not while playing', () => {
  const { flow } = setup();
  flow.start(2);
  flow.quit();
  expect(flow.mode).toBe('playing');
  flow.pause();
  flow.quit();
  expect(flow.mode).toBe('title');

  flow.start(1);
  flow.giveUp();
  expect(flow.campaign.status).toBe('lifeLost');
  flow.quit();
  expect(flow.mode).toBe('title');
  expect(flow.campaign.lives).toBe(START_LIVES);
});

test('erasing progress needs a confirmation and is only possible at the title', () => {
  const { flow, erased } = setup();
  flow.confirmErase();
  flow.askToErase();
  expect(flow.mode).toBe('confirmErase');
  flow.escape();
  expect(flow.mode).toBe('title');
  expect(erased).toHaveLength(0);

  flow.askToErase();
  flow.confirmErase();
  expect(flow.mode).toBe('title');
  expect(erased).toHaveLength(1);

  flow.start(1);
  flow.askToErase();
  expect(flow.mode).toBe('playing');
});
