import { Campaign } from '../../state/campaign';
import type { Difficulty } from '../../state/difficulty';
import { NO_PROGRESS, type Progress, nextCave, withWin } from '../../state/series/progress';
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
    if (Object.keys(this.progress.bestScores).length === 0) return '';
    const cave = nextCave(this.series, this.progress);
    if (!cave) return 'You have completed every cave.';
    const current = this.seriesWith(cave.id);
    return `Continue with cave ${current.caves.indexOf(cave) + 1} of ${current.caves.length}: ${current.name}.`;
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
        onLevelWon: (levelNumber, score) => this.recordWin(caves[levelNumber - 1]!.id, score),
      },
    );
  }

  erase(): void {
    this.update(NO_PROGRESS);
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
