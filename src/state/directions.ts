export type Direction = 'up' | 'right' | 'down' | 'left';

export const STEPS: Readonly<Record<Direction, { readonly x: number; readonly y: number }>> = {
  up: { x: 0, y: -1 },
  right: { x: 1, y: 0 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
};

const RIGHT_OF: Readonly<Record<Direction, Direction>> = { up: 'right', right: 'down', down: 'left', left: 'up' };
const LEFT_OF: Readonly<Record<Direction, Direction>> = { up: 'left', left: 'down', down: 'right', right: 'up' };

export function turn(direction: Direction, side: 'left' | 'right'): Direction {
  return (side === 'left' ? LEFT_OF : RIGHT_OF)[direction];
}
