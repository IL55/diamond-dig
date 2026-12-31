import { expect, test } from 'vitest';
import { Campaign } from '../../../../src/state/campaign';
import { DEATH_SCREEN_DELAY_TICKS, screenContent } from '../../../../src/view/screens/content';

const campaignWithTime = (timeLimitTicks: number) =>
  new Campaign([{ map: '1 ', timeLimitTicks, diamondsNeeded: 1, pointsPerDiamond: 10 }]);

test('waits after a death, so the player can see what happened', () => {
  const campaign = campaignWithTime(1);
  campaign.tick([]);
  expect(campaign.status).toBe('lifeLost');
  for (let tick = 0; tick < DEATH_SCREEN_DELAY_TICKS; tick++) {
    expect(screenContent('playing', campaign)).toBeUndefined();
    campaign.tick([]);
  }
  expect(screenContent('playing', campaign)?.title).toBe('You lost a life');
});

test('does not wait after giving up', () => {
  const campaign = campaignWithTime(100);
  campaign.giveUp();
  expect(screenContent('playing', campaign)?.title).toBe('You lost a life');
});
