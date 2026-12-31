import { NO_PROGRESS, type Progress } from '../../state/series/progress';

const KEY = 'diamond-dig-progress';
const VERSION = 1;

export function loadProgress(): Progress {
  try {
    return parseProgress(localStorage.getItem(KEY));
  } catch {
    return NO_PROGRESS;
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, ...progress }));
  } catch {
    // Storage can be blocked. Progress then lasts until the page is closed.
  }
}

export function parseProgress(text: string | null): Progress {
  if (!text) return NO_PROGRESS;
  const data: unknown = JSON.parse(text);
  if (!isObject(data) || data.version !== VERSION || !isObject(data.bestScores)) return NO_PROGRESS;
  const valid = Object.entries(data.bestScores).filter(
    (entry): entry is [string, number] => typeof entry[1] === 'number' && entry[1] >= 0,
  );
  const lastWon = typeof data.lastWon === 'string' ? data.lastWon : undefined;
  return { bestScores: Object.fromEntries(valid), lastWon };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
