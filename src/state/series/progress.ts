import type { Cave, Series } from './types';

export interface Progress {
  readonly bestScores: Readonly<Record<string, number>>;
  readonly lastWon?: string | undefined;
  // The cave to return to. It is cleared by a win, so that the next cave follows.
  readonly lastPlayed?: string | undefined;
}

export const NO_PROGRESS: Progress = { bestScores: {} };

export const isCompleted = ({ bestScores }: Progress, id: string): boolean => Object.hasOwn(bestScores, id);

export function isUnlocked(series: readonly Series[], progress: Progress, id: string): boolean {
  const caves = series.map((one) => one.caves).find((some) => some.some((cave) => cave.id === id));
  if (!caves) return false;
  const previous = caves[caves.findIndex((cave) => cave.id === id) - 1];
  // A completed cave stays open even if a new cave is later added before it.
  return !previous || isCompleted(progress, previous.id) || isCompleted(progress, id);
}

export function nextCave(series: readonly Series[], progress: Progress): Cave | undefined {
  const caves = series.flatMap((one) => one.caves);
  const unfinished = caves.find(({ id }) => id === progress.lastPlayed);
  if (unfinished && isUnlocked(series, progress, unfinished.id)) return unfinished;
  const start = caves.findIndex((cave) => cave.id === progress.lastWon) + 1;
  return [...caves.slice(start), ...caves.slice(0, start)].find((cave) => !isCompleted(progress, cave.id));
}

export function withStart(progress: Progress, id: string): Progress {
  return { ...progress, lastPlayed: id };
}

export function withWin(progress: Progress, id: string, score: number): Progress {
  const best = Math.max(score, progress.bestScores[id] ?? 0);
  return { bestScores: { ...progress.bestScores, [id]: best }, lastWon: id };
}
