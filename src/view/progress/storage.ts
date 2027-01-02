import { NO_PROGRESS, type Progress } from '../../state/series/progress';

const VERSION = 1;

export const storageFor = (key: string) => ({
  load: () => loadProgress(key),
  save: (progress: Progress) => saveProgress(key, progress),
});

function loadProgress(key: string): Progress {
  try {
    return parseProgress(localStorage.getItem(key));
  } catch {
    return NO_PROGRESS;
  }
}

function saveProgress(key: string, progress: Progress): void {
  try {
    localStorage.setItem(key, JSON.stringify({ version: VERSION, ...progress }));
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
  return { bestScores: Object.fromEntries(valid), lastWon: textIn(data.lastWon), lastPlayed: textIn(data.lastPlayed) };
}

const textIn = (value: unknown): string | undefined => (typeof value === 'string' ? value : undefined);

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
