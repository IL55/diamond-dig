import { Campaign } from './state/campaign';
import { TICKS_PER_SECOND } from './state/constants';
import { CAMPAIGN_LEVELS, LEVELS, isLevelName } from './state/levels';
import { TickClock } from './view/clock';
import { resize } from './view/drawing/canvas';
import { render } from './view/drawing/render';
import { updateHud } from './view/hud';
import { Keyboard } from './view/input/keyboard';
import { listen } from './view/input/listen';
import { screenContent } from './view/screens/content';
import { ScreenFlow } from './view/screens/flow';
import { showScreen } from './view/screens/show';
import { Sound } from './view/sound/sound';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
const ctx = canvas?.getContext('2d');
if (!canvas || !ctx) throw new Error('Canvas is not available');

const requested = new URLSearchParams(location.search).get('level') ?? '';
const levels = isLevelName(requested) ? [LEVELS[requested]] : CAMPAIGN_LEVELS;

const campaign = new Campaign(levels, Math.floor(Math.random() * 2 ** 32));
const flow = new ScreenFlow(campaign);
const keyboard = new Keyboard();
const sound = new Sound();
const clock = new TickClock(1000 / TICKS_PER_SECOND);

const actions = {
  Space: () => flow.confirm(),
  KeyP: () => flow.togglePause(),
  Escape: () => flow.togglePause(),
  KeyR: () => flow.giveUp(),
  KeyM: () => sound.toggleMute(),
};
listen(keyboard, actions, () => sound.unlock());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flow.pause();
});

function tick(): void {
  // Read even when not playing, so a key tapped during a pause has no effect later.
  const command = keyboard.next();
  if (flow.mode !== 'playing') return;
  campaign.tick([command]);
  sound.play(campaign.game.events);
}

function frame(now: number): void {
  for (let ticks = clock.advance(now); ticks > 0; ticks--) tick();
  resize(canvas!);
  render(ctx!, campaign.game, 0);
  updateHud(campaign, sound.muted);
  showScreen(screenContent(flow.mode, campaign));
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
