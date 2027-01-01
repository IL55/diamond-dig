import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { GuestMessage, HostMessage } from '../../../src/net/messages';
import { Guest } from '../../../src/online/guest';
import { Host } from '../../../src/online/host';
import { Campaign } from '../../../src/state/campaign';
import { tickMs } from '../../../src/state/difficulty';
import { LEVELS } from '../../../src/state/levels';
import { CaveMenu } from '../../../src/view/screens/caveMenu';
import { ScreenFlow } from '../../../src/view/screens/flow';
import { connectedPair } from '../net/pair';

const TICK = tickMs(4);

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

function setup() {
  const { left, right, cable } = connectedPair<HostMessage, GuestMessage>();
  const flow = new ScreenFlow({
    createCampaign: () => new Campaign([LEVELS.testCoop, LEVELS.testCoop], { difficulty: 4 }),
    createMenu: () => new CaveMenu([], { bestScores: {} }),
    eraseProgress: () => {},
  });
  const guest = new Guest(right);
  const host = new Host(left, flow);
  let now = 0;
  const tick = () => {
    flow.campaign.tick(['none', host.nextGuestCommand()]);
    host.publish();
    now += TICK;
    return guest.advance(now);
  };
  guest.advance(now);
  return { flow, guest, host, tick, cable, right, see: () => guest.advance(now) };
}

test('the host starts a game that the guest sees', () => {
  const { flow, guest } = setup();
  expect(flow.mode).toBe('playing');
  expect(guest.campaign).toMatchObject({ lives: 3, levelNumber: 1 });
  expect(guest.campaign!.game.players).toHaveLength(2);
});

test('the guest plays at the speed of the host', () => {
  const { flow, guest, host } = setup();
  for (let i = 0; i < 2; i++) {
    flow.campaign.tick([]);
    host.publish();
  }
  const ticksSeen = () => guest.campaign!.game.ticks;
  expect(guest.campaign!.difficulty).toBe(4);
  guest.advance(TICK);
  expect(ticksSeen()).toBe(1);
  guest.advance(2 * TICK - 1);
  expect(ticksSeen()).toBe(1);
  guest.advance(2 * TICK);
  expect(ticksSeen()).toBe(2);
});

test('the guest moves the second player and hears what happens', () => {
  const { flow, guest, tick } = setup();
  expect(guest.press('KeyA')).toBe(true);
  expect(tick()).toContain('collect');
  expect(guest.campaign!.game.diamondsCollected).toBe(1);
  expect(guest.campaign!.game.players[1]!.x).toBe(8);
  guest.release('KeyA');
  tick();
  expect(flow.campaign.game.players[1]!.x).toBe(8);
});

test('a key held during a pause or blur does not keep moving the player', () => {
  const { flow, guest, tick } = setup();
  guest.press('ArrowLeft');
  tick();
  guest.releaseAll();
  tick();
  expect(flow.campaign.game.players[1]!.x).toBe(8);
});

test('both can pause and continue, without repeating sounds', () => {
  const { flow, guest, see } = setup();
  guest.act('escape');
  expect(flow.mode).toBe('paused');
  expect(see()).toEqual([]);
  expect(guest.mode).toBe('paused');
  guest.act('confirm');
  see();
  expect([flow.mode, guest.mode]).toEqual(['playing', 'playing']);
});

test('the guest cannot take the host back to the title', () => {
  const { flow, guest } = setup();
  while (flow.campaign.status !== 'gameOver') {
    guest.act('giveUp');
    if (flow.campaign.status === 'lifeLost') guest.act('confirm');
  }
  guest.act('escape');
  expect(flow.mode).toBe('playing');
  guest.act('confirm');
  expect(flow.campaign.status).toBe('playing');
});

test('unknown keys and actions from the other side are ignored', () => {
  const { flow, right, tick } = setup();
  for (const code of ['constructor', '__proto__', 'KeyQ']) right.send({ type: 'key', code, down: true });
  right.send({ type: 'action', action: 'showTitle' as 'pause' });
  tick();
  expect(flow.mode).toBe('playing');
  expect(flow.campaign.game.players[1]!.x).toBe(9);
});

test('the game pauses when the guest cannot be reached', () => {
  const { flow, host, cable } = setup();
  host.checkConnection();
  expect(flow.mode).toBe('playing');
  cable.broken = true;
  vi.advanceTimersByTime(5000);
  host.checkConnection();
  expect(flow.mode).toBe('paused');
});
