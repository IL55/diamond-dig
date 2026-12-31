import type { Position } from '../../state/cave/cell';
import type { GameState } from '../../state/types';

export interface Motion extends Position {
  readonly dx: number;
  readonly dy: number;
}

export function motionAt(state: Pick<GameState, 'movedFrom'>, x: number, y: number, progress: number): Motion {
  const from = state.movedFrom(x, y);
  if (!from) return { x, y, dx: 0, dy: 0 };
  const dx = x - from.x;
  const dy = y - from.y;
  return { x: from.x + dx * progress, y: from.y + dy * progress, dx, dy };
}

export const isMoving = ({ dx, dy }: Motion): boolean => dx !== 0 || dy !== 0;
