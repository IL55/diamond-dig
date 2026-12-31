import { expect, test } from 'vitest';
import { Campaign } from '../../../../src/state/campaign';
import { START_LIVES } from '../../../../src/state/constants';
import { ScreenFlow } from '../../../../src/view/screens/flow';

function setup() {
  const requested: number[] = [];
  const erased: boolean[] = [];
  const flow = new ScreenFlow((playerCount) => {
    requested.push(playerCount);
    return new Campaign([{ map: '1 ', timeLimitTicks: 100, diamondsNeeded: 1, pointsPerDiamond: 10 }]);
  }, () => erased.push(true));
  return { flow, requested, erased };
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
  const map = '1E';
  const flow = new ScreenFlow((playerCount) => {
    requested.push(playerCount);
    return new Campaign([{ map, timeLimitTicks: 100, diamondsNeeded: 0, pointsPerDiamond: 10 }]);
  }, () => {});
  flow.start(2);
  const finished = flow.campaign;
  finished.tick(['right']);
  expect(finished.status).toBe('completed');
  flow.confirm();
  expect(flow.campaign).not.toBe(finished);
  expect(flow.campaign.status).toBe('playing');
  expect(requested).toEqual([1, 2, 2]);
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
