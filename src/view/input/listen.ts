interface KeyReceiver {
  press(code: string): boolean;
  release(code: string): void;
  releaseAll(): void;
}

export function listen(
  controls: KeyReceiver,
  actions: Readonly<Record<string, () => void>>,
  onAnyKey: () => void,
  navigate: (code: string) => boolean,
): void {
  window.addEventListener('keydown', (event) => {
    onAnyKey();
    if (isTypingIn(event.target) && event.code !== 'Escape') return;
    // Leave browser shortcuts alone. Browsers may also not report keys released during one.
    if (event.ctrlKey || event.metaKey || event.altKey) {
      controls.releaseAll();
      return;
    }
    if (navigate(event.code)) {
      event.preventDefault();
      return;
    }
    const action = actions[event.code];
    if (action && !event.repeat) action();
    else if (controls.press(event.code)) event.preventDefault(); // Stops arrow keys from scrolling.
  });
  window.addEventListener('keyup', (event) => controls.release(event.code));
  window.addEventListener('blur', () => controls.releaseAll());
}

function isTypingIn(target: EventTarget | null): boolean {
  return target instanceof HTMLTextAreaElement || target instanceof HTMLButtonElement;
}
