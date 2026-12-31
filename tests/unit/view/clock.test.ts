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

  test('reports how much of the current tick has passed', () => {
    const clock = new TickClock(100);
    clock.advance(0);
    clock.advance(130);
    expect(clock.progress).toBeCloseTo(0.3);
  });

  test('skipped time does not count', () => {
    const clock = new TickClock(100);
    clock.advance(0);
    clock.advance(50);
    clock.skip(5000);
    expect(clock.progress).toBeCloseTo(0.5);
    expect(clock.advance(5040)).toBe(0);
    expect(clock.advance(5060)).toBe(1);
  });
});
