import type { Command } from '../state/game';

const KEYS: Readonly<Record<string, Command>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
};

/** Remembers which movement keys are held. The latest key pressed wins. */
export class Keyboard {
  private held: string[] = [];
  private tapped: Command | undefined;

  /** Returns whether this is a movement key. */
  press(code: string): boolean {
    const command = KEYS[code];
    if (!command) return false;
    if (!this.held.includes(code)) {
      this.held.push(code);
      this.tapped = command;
    }
    return true;
  }

  release(code: string): void {
    this.held = this.held.filter((c) => c !== code);
  }

  releaseAll(): void {
    this.held = [];
    this.tapped = undefined;
  }

  /** The command for the next tick. Includes a key pressed and released since the last tick. */
  next(): Command {
    const command = this.tapped ?? KEYS[this.held.at(-1) ?? ''] ?? 'none';
    this.tapped = undefined;
    return command;
  }
}

/** Connects the browser's keyboard. `actions` are for keys that do something once, such as restart. */
export function listen(
  keyboard: Keyboard,
  actions: Readonly<Record<string, () => void>>,
  onAnyKey: () => void,
): void {
  window.addEventListener('keydown', (event) => {
    onAnyKey();
    // Leave browser shortcuts alone. Browsers may also not report keys released during one.
    if (event.ctrlKey || event.metaKey || event.altKey) {
      keyboard.releaseAll();
      return;
    }
    const action = actions[event.code];
    if (action && !event.repeat) action();
    else if (keyboard.press(event.code)) event.preventDefault(); // Stops arrow keys from scrolling.
  });
  window.addEventListener('keyup', (event) => keyboard.release(event.code));
  window.addEventListener('blur', () => keyboard.releaseAll());
}
