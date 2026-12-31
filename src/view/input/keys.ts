import type { Direction } from '../../state/directions';

export interface KeySet {
  readonly directions: Readonly<Record<string, Direction>>;
  readonly grab: readonly string[];
}

const ARROWS: KeySet = {
  directions: { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' },
  grab: ['ShiftRight'],
};

const WASD: KeySet = {
  directions: { KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right' },
  grab: ['ShiftLeft'],
};

export const SINGLE_PLAYER_KEYS: KeySet = {
  directions: { ...ARROWS.directions, ...WASD.directions },
  grab: [...ARROWS.grab, ...WASD.grab],
};

// The first player starts on the left of the cave, and WASD is on the left of the keyboard.
export const TWO_PLAYER_KEYS: readonly KeySet[] = [WASD, ARROWS];

export function isKeyOf({ directions, grab }: KeySet, code: string): boolean {
  return Object.hasOwn(directions, code) || grab.includes(code);
}
