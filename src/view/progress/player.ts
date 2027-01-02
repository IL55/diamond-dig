import { Campaign } from '../../state/campaign';
import type { Difficulty } from '../../state/difficulty';
import { NO_PROGRESS, type Progress, nextCave, withStart, withWin } from '../../state/series/progress';
import type { Series } from '../../state/series/types';

interface Storage {
  load(): Progress;
  save(progress: Progress): void;
}

export class PlayerProgress {
  private progress: Progress;

  constructor(
    private readonly series: readonly Series[],
    private readonly storage: Storage,
  ) {
    this.progress = storage.load();
  }

  get current(): Progress {
    return this.progress;
  }

  get summary(): string {
    const { bestScores, lastPlayed } = this.progress;
    if (Object.keys(bestScores).length === 0 && !lastPlayed) return '';
    const cave = nextCave(this.series, this.progress);
    const scores = Object.values(bestScores);
    const total = scores.length > 0 ? `\nTotal of your best scores: ${scores.reduce((sum, score) => sum + score, 0)}.` : '';
    if (!cave) return `You have completed every cave.${total}`;
    const current = this.seriesWith(cave.id);
    return `Continue with cave ${current.caves.indexOf(cave) + 1} of ${current.caves.length}: ${current.name}.${total}`;
  }

  has(caveId: string): boolean {
    return this.series.some(({ caves }) => caves.some(({ id }) => id === caveId));
  }

  createCampaign(
    seed: number,
    difficulty: Difficulty,
    caveId = nextCave(this.series, this.progress)?.id,
  ): Campaign {
    const { caves } = this.seriesWith(caveId);
    const index = caves.findIndex(({ id }) => id === caveId);
    return new Campaign(
      caves.map(({ level }) => level),
      {
        seed,
        difficulty,
        startAt: Math.max(index, 0) + 1,
        onLevelStarted: (levelNumber) => this.recordStart(caves[levelNumber - 1]!.id),
        onLevelWon: (levelNumber, score) => this.recordWin(caves[levelNumber - 1]!.id, score),
      },
    );
  }

  erase(): void {
    this.update(NO_PROGRESS);
  }

  private recordStart(id: string): void {
    if (this.progress.lastPlayed !== id) this.update(withStart(this.progress, id));
  }

  private recordWin(id: string, score: number): void {
    this.update(withWin(this.progress, id, score));
  }

  private update(progress: Progress): void {
    this.progress = progress;
    this.storage.save(progress);
  }

  private seriesWith(id: string | undefined): Series {
    const found = this.series.find(({ caves }) => caves.some((cave) => cave.id === id)) ?? this.series[0];
    if (!found) throw new Error('There are no series');
    return found;
  }
}
