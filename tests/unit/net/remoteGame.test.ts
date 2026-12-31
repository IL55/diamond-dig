import { expect, test } from 'vitest';
import type { HostMessage } from '../../../src/net/messages';
import { RemoteGame, remoteCampaign } from '../../../src/net/remoteGame';
import { takeSnapshot } from '../../../src/net/snapshot';
import { Campaign } from '../../../src/state/campaign';
import { LEVELS } from '../../../src/state/levels';
import type { GameState } from '../../../src/state/types';

const sent = (campaign: Campaign): HostMessage => JSON.parse(JSON.stringify(takeSnapshot(campaign, 'playing', 1)));

const everything = (game: GameState) =>
  Array.from({ length: game.height + 2 }, (_, y) =>
    Array.from({ length: game.width + 2 }, (_, x) => [game.cellAt(x - 1, y - 1), game.movedFrom(x - 1, y - 1)]),
  );

test('the guest sees the same cave as the host after every tick', () => {
  const campaign = new Campaign([LEVELS.grandTour]);
  const remote = new RemoteGame(sent(campaign));
  for (let tick = 0; tick < 60; tick++) {
    campaign.tick([tick % 10 < 5 ? 'right' : 'down']);
    remote.show(sent(campaign));
    expect(everything(remote)).toEqual(everything(campaign.game));
  }
  const { ticks, timeLeft, score, diamondsCollected, exitOpen, status, theme, events } = campaign.game;
  expect(remote).toMatchObject({ ticks, timeLeft, score, diamondsCollected, exitOpen, status, theme, events });
  expect(remote.players[0]).toMatchObject({ x: campaign.game.players[0]!.x, y: campaign.game.players[0]!.y });
});

test('the guest sees lives, level and how long ago a player died', () => {
  const campaign = new Campaign([LEVELS.test]);
  const before = sent(campaign);
  expect(remoteCampaign(before, new RemoteGame(before))).toMatchObject({ lives: 3, ticksSinceDeath: undefined });
  campaign.giveUp();
  const after = sent(campaign);
  expect(remoteCampaign(after, new RemoteGame(after))).toMatchObject({ lives: 2, status: 'lifeLost', levelNumber: 1 });
});

test('a message for the largest cave stays small', () => {
  expect(JSON.stringify(takeSnapshot(new Campaign([LEVELS.masterpiece]), 'playing', 1)).length).toBeLessThan(6000);
});
