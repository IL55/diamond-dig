/** Turns real time into a whole number of game ticks, whatever the screen refresh rate. */
export class TickClock {
  private last: number | undefined;
  private pending = 0;

  constructor(
    private readonly tickMs: number,
    /** Time beyond this many ticks is dropped, for example after the tab was hidden. */
    private readonly maxTicks = 2,
  ) {}

  /** Returns how many ticks to run now. */
  advance(nowMs: number): number {
    this.pending += nowMs - (this.last ?? nowMs);
    this.last = nowMs;
    const ticks = Math.floor(this.pending / this.tickMs);
    if (ticks > this.maxTicks) {
      this.pending = 0;
      return this.maxTicks;
    }
    this.pending -= ticks * this.tickMs;
    return ticks;
  }
}
