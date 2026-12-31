import type { Snapshot } from './snapshot';

const MAX_WAITING = 3;

/** Shows snapshots at an even pace, although they arrive unevenly. */
export class Playback {
  private readonly waiting: Snapshot[] = [];
  private shown: Snapshot | undefined;
  private shownAt = 0;

  constructor(private readonly tickMs: number) {}

  add(snapshot: Snapshot): void {
    this.waiting.push(snapshot);
  }

  /** The snapshots to show now, oldest first. Usually none or one. */
  advance(nowMs: number): Snapshot[] {
    const due: Snapshot[] = [];
    for (let next = this.waiting[0]; next && this.isDue(next, nowMs); next = this.waiting[0]) {
      this.waiting.shift();
      if (!this.isSameTick(next)) {
        const planned = this.shownAt + this.tickMs;
        this.shownAt = nowMs - planned < this.tickMs ? Math.min(planned, nowMs) : nowMs;
      }
      this.shown = next;
      due.push(next);
    }
    return due;
  }

  progress(nowMs: number): number {
    return Math.min(1, Math.max(0, (nowMs - this.shownAt) / this.tickMs));
  }

  private isDue(next: Snapshot, nowMs: number): boolean {
    if (!this.shown || this.isSameTick(next) || this.waiting.length > MAX_WAITING) return true;
    return nowMs - this.shownAt >= this.tickMs;
  }

  // For example when the host pauses. Showing it as a new tick would repeat the last movement.
  private isSameTick({ gameNumber, game }: Snapshot): boolean {
    return this.shown?.gameNumber === gameNumber && this.shown.game.ticks === game.ticks;
  }
}
