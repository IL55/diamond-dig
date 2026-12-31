import { expect, test } from 'vitest';
import { Controls } from '../../../src/view/input/controls';

function commandsFor(playerCount: number, ...codes: string[]) {
  const controls = new Controls();
  codes.forEach((code) => controls.press(code));
  return controls.next(playerCount);
}

test('one player can use the arrows or WASD, with either Shift', () => {
  expect(commandsFor(1, 'ArrowLeft')).toEqual(['left']);
  expect(commandsFor(1, 'KeyA')).toEqual(['left']);
  expect(commandsFor(1, 'ShiftLeft', 'ArrowLeft')).toEqual(['grab-left']);
});

test('two players move at the same time', () => {
  expect(commandsFor(2, 'KeyD', 'ArrowLeft')).toEqual(['right', 'left']);
});

test('each of two players has their own Shift', () => {
  expect(commandsFor(2, 'ShiftLeft', 'ArrowUp', 'KeyW')).toEqual(['grab-up', 'up']);
  expect(commandsFor(2, 'ShiftRight', 'ArrowUp', 'KeyW')).toEqual(['up', 'grab-up']);
});

test('ignores other keys', () => {
  expect(new Controls().press('KeyQ')).toBe(false);
});
