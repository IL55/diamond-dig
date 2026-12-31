import { describe, expect, test } from 'vitest';
import { TickClock } from '../../../src/view/clock';

describe('clock', () => {
  test.each([60, 120, 144])('runs the same number of ticks at %d Hz', (hz) => {
    const clock = new TickClock(125);
    let ticks = 0;
    for (let frame = 0; frame <= hz * 10; frame++) ticks += clock.advance((frame * 1000) / hz);
    // Rounding may leave the very last tick for the next frame.
    expect(ticks).toBeGreaterThanOrEqual(79);
    expect(ticks).toBeLessThanOrEqual(80);
  });

  test('does not jump ahead after a long pause', () => {
    const clock = new TickClock(125);
    clock.advance(0);
    expect(clock.advance(60_000)).toBe(2);
    expect(clock.advance(60_016)).toBe(0);
  });
});
