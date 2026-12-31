import { Campaign } from './state/campaign';
import { TICKS_PER_SECOND } from './state/constants';
import { LEVELS, type LevelName, isLevelName } from './state/levels';
import { CO_OP_LEVELS } from './state/levels/coop';
import { SERIES } from './state/series';
import { TickClock } from './view/clock';
import { resize } from './view/drawing/canvas';
import { render } from './view/drawing/render';
import { updateHud } from './view/hud';
import { Controls } from './view/input/controls';
import { listen } from './view/input/listen';
import { PlayerProgress } from './view/progress/player';
import { loadProgress, saveProgress } from './view/progress/storage';
import { screenContent } from './view/screens/content';
import { type PlayerCount, ScreenFlow } from './view/screens/flow';
import { showScreen } from './view/screens/show';
import { Sound } from './view/sound/sound';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
const ctx = canvas?.getContext('2d');
if (!canvas || !ctx) throw new Error('Canvas is not available');

const requested = new URLSearchParams(location.search).get('level') ?? '';

const progress = new PlayerProgress(SERIES, { load: loadProgress, save: saveProgress });

function createCampaign(playerCount: PlayerCount): Campaign {
  const seed = Math.floor(Math.random() * 2 ** 32);
  if (isLevelName(requested) && canOpenDirectly(requested)) return new Campaign([LEVELS[requested]], { seed });
  return playerCount === 1 ? progress.createCampaign(seed) : new Campaign(CO_OP_LEVELS, { seed });
}

// Players of the published game must not skip locked caves by changing the address.
function canOpenDirectly(name: LevelName): boolean {
  return import.meta.env.DEV || name.startsWith('test');
}

const flow = new ScreenFlow(createCampaign, () => progress.erase());
const controls = new Controls();
const sound = new Sound();
const clock = new TickClock(1000 / TICKS_PER_SECOND);

const actions = {
  Digit1: () => flow.start(1),
  Digit2: () => flow.start(2),
  Numpad1: () => flow.start(1),
  Numpad2: () => flow.start(2),
  Space: () => flow.confirm(),
  KeyP: () => flow.escape(),
  Escape: () => flow.escape(),
  KeyE: () => flow.askToErase(),
  KeyY: () => flow.confirmErase(),
  KeyR: () => flow.giveUp(),
  KeyM: () => sound.toggleMute(),
};
listen(controls, actions, () => sound.unlock());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flow.pause();
});

function advance(now: number): void {
  const { campaign } = flow;
  const playerCount = campaign.game.players.length;
  if (flow.mode !== 'playing') {
    clock.skip(now);
    // Without this, a key tapped during a pause would move a player afterwards.
    controls.next(playerCount);
    return;
  }
  for (let ticks = clock.advance(now); ticks > 0; ticks--) {
    campaign.tick(controls.next(playerCount));
    sound.play(campaign.game.events);
  }
}

function frame(now: number): void {
  advance(now);
  const { campaign } = flow;
  resize(canvas!);
  render(ctx!, campaign, clock.progress);
  updateHud(campaign, sound.muted);
  showScreen(screenContent(flow.mode, campaign, progress.summary));
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
