import { describe, expect, test } from 'vitest';
import { cameraOffset } from '../../src/view/camera';
import { TickClock } from '../../src/view/clock';
import { Keyboard } from '../../src/view/keyboard';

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

describe('keyboard', () => {
  test('a held key repeats until released', () => {
    const keys = new Keyboard();
    keys.press('ArrowLeft');
    expect([keys.next(), keys.next()]).toEqual(['left', 'left']);
    keys.release('ArrowLeft');
    expect(keys.next()).toBe('none');
  });

  test('a tap between ticks counts once', () => {
    const keys = new Keyboard();
    keys.press('KeyD');
    keys.release('KeyD');
    expect([keys.next(), keys.next()]).toEqual(['right', 'none']);
  });

  test('the latest held key wins, then the earlier one continues', () => {
    const keys = new Keyboard();
    keys.press('ArrowLeft');
    keys.press('ArrowUp');
    keys.press('ArrowLeft'); // Key repeat does not count as a new press.
    expect([keys.next(), keys.next()]).toEqual(['up', 'up']);
    keys.release('ArrowUp');
    expect(keys.next()).toBe('left');
  });

  test('releasing everything stops the player', () => {
    const keys = new Keyboard();
    keys.press('ArrowLeft');
    keys.releaseAll();
    expect(keys.next()).toBe('none');
  });

  test('ignores other keys', () => {
    expect(new Keyboard().press('KeyQ')).toBe(false);
  });
});

test.each([
  ['centres the target', 500, 200, 1000, 400],
  ['stops at the start', 50, 200, 1000, 0],
  ['stops at the end', 990, 200, 1000, 800],
  ['centres a small cave', 50, 300, 100, -100],
])('camera %s', (_, target, screen, cave, offset) => {
  expect(cameraOffset(target, screen, cave)).toBe(offset);
});
