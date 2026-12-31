import { describe, expect, test } from 'vitest';
import { Keyboard } from '../../../src/view/input/keyboard';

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
