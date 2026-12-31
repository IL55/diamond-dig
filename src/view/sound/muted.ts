const MUTED_KEY = 'boulder-dash-muted';

export function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTED_KEY, String(muted));
  } catch {
    // Storage can be blocked. The setting then lasts until the page is closed.
  }
}
