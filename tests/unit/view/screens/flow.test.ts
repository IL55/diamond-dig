import { expect, test } from 'vitest';
import { Campaign } from '../../../../src/state/campaign';
import { START_LIVES } from '../../../../src/state/constants';
import { ScreenFlow } from '../../../../src/view/screens/flow';

function setup(): { campaign: Campaign; flow: ScreenFlow } {
  const campaign = new Campaign([{ map: '1 ', timeLimitTicks: 100, diamondsNeeded: 1, pointsPerDiamond: 10 }]);
  return { campaign, flow: new ScreenFlow(campaign) };
}

test('starts at the title, where pausing and giving up do nothing', () => {
  const { campaign, flow } = setup();
  flow.togglePause();
  flow.giveUp();
  expect(flow.mode).toBe('title');
  expect(campaign.lives).toBe(START_LIVES);
  flow.confirm();
  expect(flow.mode).toBe('playing');
});

test.each(['confirm', 'togglePause'] as const)('%s resumes a paused game', (resume) => {
  const { flow } = setup();
  flow.confirm();
  flow.pause();
  flow.pause();
  expect(flow.mode).toBe('paused');
  flow[resume]();
  expect(flow.mode).toBe('playing');
});

test('giving up while paused does nothing', () => {
  const { campaign, flow } = setup();
  flow.confirm();
  flow.pause();
  flow.giveUp();
  expect(campaign.lives).toBe(START_LIVES);
});

test('a finished level cannot be paused, and confirming continues', () => {
  const { campaign, flow } = setup();
  flow.confirm();
  flow.giveUp();
  flow.pause();
  expect(flow.mode).toBe('playing');
  flow.confirm();
  expect(campaign.status).toBe('playing');
});
