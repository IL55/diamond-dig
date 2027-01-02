import type { GuestAction } from './net/messages';
import { Online } from './online/online';
import { Campaign } from './state/campaign';
import { TICKS_PER_SECOND } from './state/constants';
import type { Direction } from './state/directions';
import { LEVELS, type LevelName, isLevelName } from './state/levels';
import { CO_OP_SERIES, SERIES } from './state/series';
import type { Command } from './state/types';
import { TickClock } from './view/clock';
import { resize } from './view/drawing/canvas';
import { render } from './view/drawing/render';
import { updateHud } from './view/hud';
import { Controls } from './view/input/controls';
import { SINGLE_PLAYER_KEYS } from './view/input/keys';
import { listen } from './view/input/listen';
import { PlayerProgress } from './view/progress/player';
import { storageFor } from './view/progress/storage';
import { CaveMenu } from './view/screens/caveMenu';
import { ConnectScreen } from './view/screens/connectScreen';
import { type ScreenContent, connectionContent, screenContent } from './view/screens/content';
import { type PlayerCount, ScreenFlow } from './view/screens/flow';
import { showScreen } from './view/screens/show';
import { SavedDifficulty } from './view/savedDifficulty';
import { SavedSwitch } from './view/savedSwitch';
import { showCaveMenu } from './view/screens/showCaveMenu';
import { Sound } from './view/sound/sound';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
const ctx = canvas?.getContext('2d');
if (!canvas || !ctx) throw new Error('Canvas is not available');

const requested = new URLSearchParams(location.search).get('level') ?? '';

const progress = new PlayerProgress(SERIES, storageFor('diamond-dig-progress'));
const coopProgress = new PlayerProgress(CO_OP_SERIES, storageFor('diamond-dig-coop-progress'));

const savedDifficulty = new SavedDifficulty();

function createCampaign(playerCount: PlayerCount, caveId?: string): Campaign {
  const seed = Math.floor(Math.random() * 2 ** 32);
  const difficulty = savedDifficulty.current;
  if (caveId) return (coopProgress.has(caveId) ? coopProgress : progress).createCampaign(seed, difficulty, caveId);
  if (isLevelName(requested) && canOpenDirectly(requested)) return new Campaign([LEVELS[requested]], { seed, difficulty });
  return (playerCount === 1 ? progress : coopProgress).createCampaign(seed, difficulty);
}

// Players of the published game must not skip locked caves by changing the address.
function canOpenDirectly(name: LevelName): boolean {
  return import.meta.env.DEV || name.startsWith('test');
}

const flow = new ScreenFlow({
  createCampaign,
  createMenu: () => new CaveMenu([...SERIES, ...CO_OP_SERIES], {
    bestScores: { ...progress.current.bestScores, ...coopProgress.current.bestScores },
    lastWon: progress.current.lastWon,
    lastPlayed: progress.current.lastPlayed,
  }),
  eraseProgress: () => {
    progress.erase();
    coopProgress.erase();
  },
});
const controls = new Controls();
const sound = new Sound();
const wholeCave = new SavedSwitch('diamond-dig-whole-cave');
const clock = new TickClock(1000 / TICKS_PER_SECOND);

const online = new Online(flow);
const connectScreen = new ConnectScreen((role, channel) => online.start(role, channel));

const offline = (action: () => void) => () => {
  if (!online.active && !connectScreen.isOpen) action();
};

const actions = {
  Digit1: offline(() => flow.start(1)),
  Digit2: offline(() => flow.start(2)),
  Numpad1: offline(() => flow.start(1)),
  Numpad2: offline(() => flow.start(2)),
  KeyO: offline(() => flow.mode === 'title' && connectScreen.open()),
  KeyC: offline(() => flow.chooseCave()),
  KeyE: offline(() => flow.askToErase()),
  KeyY: offline(() => flow.confirmErase()),
  Space: () => perform('confirm'),
  KeyP: () => perform('escape'),
  Escape: () => perform('escape'),
  KeyR: () => perform('giveUp'),
  Digit0: quit,
  Numpad0: quit,
  KeyV: () => wholeCave.toggle(),
  KeyM: () => sound.toggleMute(),
};
const receiver = {
  press: (code: string) => (online.guest ?? controls).press(code),
  release: (code: string) => (online.guest ?? controls).release(code),
  releaseAll: () => (online.guest ?? controls).releaseAll(),
};
listen(receiver, actions, () => sound.unlock(), navigateMenu);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !connectScreen.isOpen) perform('pause');
});

function perform(action: GuestAction): void {
  if (connectScreen.isOpen) {
    if (action === 'escape') connectScreen.back();
  } else if (online.status === 'lost') {
    if (action === 'confirm') connectScreen.open();
  } else if (online.guest) {
    online.guest.act(action);
  } else {
    flow[action]();
    if (online.host && flow.mode === 'title') online.leave();
    online.host?.publish();
  }
}

function quit(): void {
  if (connectScreen.isOpen) return;
  const { guest, status } = online;
  const guestMayLeave = guest && (guest.mode === 'paused' || guest.campaign?.status !== 'playing');
  if (guestMayLeave || (status && status !== 'open')) online.leave();
  else if (!guest) {
    flow.quit();
    if (online.host && flow.mode === 'title') online.leave();
  }
}

function navigateMenu(code: string): boolean {
  const direction = SINGLE_PLAYER_KEYS.directions[code];
  if (!direction || connectScreen.isOpen || online.active) return false;
  if (flow.mode === 'choosingCave') flow.moveSelection(direction);
  else if (flow.mode === 'title') changeDifficulty(direction);
  else return false;
  return true;
}

function changeDifficulty(direction: Direction): void {
  if (direction !== 'left' && direction !== 'right') return;
  savedDifficulty.change(direction === 'right' ? 1 : -1);
  flow.showTitle();
}

function advance(now: number): void {
  online.host?.checkConnection();
  const { campaign } = flow;
  const playerCount = campaign.game.players.length;
  if (flow.mode !== 'playing') {
    clock.skip(now);
    // Without this, a key tapped during a pause would move a player afterwards.
    nextCommands(playerCount);
    return;
  }
  for (let ticks = clock.advance(now); ticks > 0; ticks--) {
    campaign.tick(nextCommands(playerCount));
    sound.play(campaign.game.events);
    online.host?.publish();
  }
}

function nextCommands(playerCount: number): Command[] {
  return online.host ? [...controls.next(1), online.host.nextGuestCommand()] : controls.next(playerCount);
}

function content(): ScreenContent | undefined {
  if (connectScreen.isOpen) return undefined;
  const { guest, status } = online;
  const problem = status && connectionContent(status, !guest || guest.campaign !== undefined);
  if (problem) return problem;
  if (guest?.campaign) return screenContent(guest.mode, guest.campaign);
  return screenContent(flow.mode, flow.campaign, progressSummary());
}

function progressSummary(): string {
  const coop = coopProgress.summary && `Two players: ${coopProgress.summary}`;
  return [progress.summary, coop].filter(Boolean).join('\n');
}

function frame(now: number): void {
  const { guest, host } = online;
  if (guest) sound.play(guest.advance(now));
  else advance(now);

  const campaign = guest?.campaign ?? flow.campaign;
  const onlyPlayer = guest ? 1 : host ? 0 : undefined;
  resize(canvas!);
  render(ctx!, campaign, guest ? guest.progress(now) : clock.progress, { wholeCave: wholeCave.on, onlyPlayer });
  updateHud(campaign, sound.muted);
  showScreen(content());
  showCaveMenu(flow.menu);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
