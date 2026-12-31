import { TICKS_PER_SECOND } from './state/constants';
import { Game } from './state/game';
import { LEVELS, isLevelName } from './state/levels';
import { TickClock } from './view/clock';
import { resize } from './view/drawing/canvas';
import { render } from './view/drawing/render';
import { updateHud } from './view/hud';
import { Keyboard } from './view/input/keyboard';
import { listen } from './view/input/listen';
import { Sound } from './view/sound/sound';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
const ctx = canvas?.getContext('2d');
if (!canvas || !ctx) throw new Error('Canvas is not available');

const requested = new URLSearchParams(location.search).get('level') ?? '';
const level = LEVELS[isLevelName(requested) ? requested : 'first'];

const newGame = () => new Game(level, Math.floor(Math.random() * 2 ** 32));
let game = newGame();
const keyboard = new Keyboard();
const sound = new Sound();
const clock = new TickClock(1000 / TICKS_PER_SECOND);

function restart(): void {
  game = newGame();
  keyboard.releaseAll();
}

listen(keyboard, { KeyR: restart, KeyM: () => sound.toggleMute() }, () => sound.unlock());

function frame(now: number): void {
  for (let ticks = clock.advance(now); ticks > 0; ticks--) {
    game.tick([keyboard.next()]);
    sound.play(game.events);
  }
  resize(canvas!);
  render(ctx!, game, 0);
  updateHud(game, sound.muted);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
