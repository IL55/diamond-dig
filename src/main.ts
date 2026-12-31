import { Game, TICKS_PER_SECOND } from './state/game';
import { LEVELS, isLevelName } from './state/levels';
import { TickClock } from './view/clock';
import { updateHud } from './view/hud';
import { Keyboard, listen } from './view/keyboard';
import { render, resize } from './view/render';
import { Sound } from './view/sound';

const canvas = document.querySelector<HTMLCanvasElement>('#game');
const ctx = canvas?.getContext('2d');
if (!canvas || !ctx) throw new Error('Canvas is not available');

// A level can be chosen in the address, for example ?level=test
const requested = new URLSearchParams(location.search).get('level') ?? '';
const level = LEVELS[isLevelName(requested) ? requested : 'first'];

let game = new Game(level);
const keyboard = new Keyboard();
const sound = new Sound();
const clock = new TickClock(1000 / TICKS_PER_SECOND);

function restart(): void {
  game = new Game(level);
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
