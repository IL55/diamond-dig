import type { Keyboard } from './keyboard';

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
