import { describe, expect, test } from 'vitest';
import { Keyboard } from '../../../src/view/input/keyboard';
import { SINGLE_PLAYER_KEYS } from '../../../src/view/input/keys';

describe('keyboard', () => {
  test('a held key repeats until released', () => {
    const keys = new Keyboard(SINGLE_PLAYER_KEYS);
    keys.press('ArrowLeft');
    expect([keys.next(), keys.next()]).toEqual(['left', 'left']);
    keys.release('ArrowLeft');
    expect(keys.next()).toBe('none');
  });

  test('a tap between ticks counts once', () => {
    const keys = new Keyboard(SINGLE_PLAYER_KEYS);
    keys.press('KeyD');
    keys.release('KeyD');
    expect([keys.next(), keys.next()]).toEqual(['right', 'none']);
  });

  test('the latest held key wins, then the earlier one continues', () => {
    const keys = new Keyboard(SINGLE_PLAYER_KEYS);
    keys.press('ArrowLeft');
    keys.press('ArrowUp');
    keys.press('ArrowLeft'); // Key repeat does not count as a new press.
    expect([keys.next(), keys.next()]).toEqual(['up', 'up']);
    keys.release('ArrowUp');
    expect(keys.next()).toBe('left');
  });

  test('releasing everything stops the player', () => {
    const keys = new Keyboard(SINGLE_PLAYER_KEYS);
    keys.press('ArrowLeft');
    keys.releaseAll();
    expect(keys.next()).toBe('none');
  });

  test.each(['ShiftLeft', 'ShiftRight'])('%s with a direction grabs', (shift) => {
    const keys = new Keyboard(SINGLE_PLAYER_KEYS);
    keys.press(shift);
    expect(keys.next()).toBe('none');
    keys.press('ArrowLeft');
    expect([keys.next(), keys.next()]).toEqual(['grab-left', 'grab-left']);
    keys.release(shift);
    expect(keys.next()).toBe('left');
  });

  test('grabs when Shift is pressed just after the direction', () => {
    const keys = new Keyboard(SINGLE_PLAYER_KEYS);
    keys.press('ArrowLeft');
    keys.press('ShiftLeft');
    expect(keys.next()).toBe('grab-left');
  });

  test('a quick Shift tap between ticks still grabs', () => {
    const keys = new Keyboard(SINGLE_PLAYER_KEYS);
    keys.press('ShiftLeft');
    keys.press('ArrowLeft');
    keys.release('ArrowLeft');
    keys.release('ShiftLeft');
    expect([keys.next(), keys.next()]).toEqual(['grab-left', 'none']);
  });

  test('ignores other keys', () => {
    expect(new Keyboard(SINGLE_PLAYER_KEYS).press('KeyQ')).toBe(false);
  });
});
