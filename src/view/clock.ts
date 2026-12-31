export class TickClock {
  private last: number | undefined;
  private pending = 0;

  constructor(
    private readonly tickMs: number,
    // Browsers pause hidden tabs, which would otherwise cause a burst of ticks on return.
    private readonly maxTicks = 2,
  ) {}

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
