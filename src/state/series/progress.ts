import type { Cave, Series } from './types';

export interface Progress {
  readonly bestScores: Readonly<Record<string, number>>;
}

export const NO_PROGRESS: Progress = { bestScores: {} };

export const isCompleted = ({ bestScores }: Progress, id: string): boolean => Object.hasOwn(bestScores, id);

export function isUnlocked(series: readonly Series[], progress: Progress, id: string): boolean {
  const caves = allCaves(series);
  const index = caves.findIndex((cave) => cave.id === id);
  if (index < 0) return false;
  const previous = caves[index - 1];
  // A completed cave stays open even if a new cave is later added before it.
  return !previous || isCompleted(progress, previous.id) || isCompleted(progress, id);
}

export function nextCave(series: readonly Series[], progress: Progress): Cave | undefined {
  return allCaves(series).find((cave) => !isCompleted(progress, cave.id));
}

export function withWin(progress: Progress, id: string, score: number): Progress {
  const best = Math.max(score, progress.bestScores[id] ?? 0);
  return { bestScores: { ...progress.bestScores, [id]: best } };
}

const allCaves = (series: readonly Series[]): Cave[] => series.flatMap(({ caves }) => caves);
