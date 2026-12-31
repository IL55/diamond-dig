import { TICKS_PER_SECOND } from '../state/constants';
import type { GameState } from '../state/types';

const MESSAGES = {
  playing: '',
  won: 'You won! Press R to play again.',
  lost: 'You lost. Press R to try again.',
};

function setText(id: string, text: string): void {
  const element = document.getElementById(id);
  if (!element) throw new Error(`The page has no #${id}`);
  if (element.textContent !== text) element.textContent = text;
}

/** Shows score, diamonds and time above the cave, and a message when the level ends. */
export function updateHud(state: GameState, muted: boolean): void {
  setText('diamonds', `${state.diamondsCollected}/${state.diamondsNeeded}`);
  setText('score', String(state.score));
  setText('time', String(Math.ceil(state.timeLeft / TICKS_PER_SECOND)));
  setText('sound', muted ? 'off' : 'on');
  setText('message', MESSAGES[state.status]);
}
