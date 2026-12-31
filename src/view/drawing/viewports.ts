import type { GameState } from '../../state/types';
import { TILE } from './tile';

const GAP = 6;

interface Size {
  readonly width: number;
  readonly height: number;
}

export interface Viewport extends Size {
  readonly x: number;
  readonly y: number;
  readonly player: number;
}

export function viewportsFor(screen: Size, game: Pick<GameState, 'width' | 'height' | 'players'>): Viewport[] {
  const caveFits = game.width * TILE <= screen.width && game.height * TILE <= screen.height;
  if (game.players.length < 2 || caveFits) return [{ x: 0, y: 0, ...screen, player: 0 }];

  if (screen.width >= screen.height) {
    const width = (screen.width - GAP) / 2;
    return [0, 1].map((player) => ({ x: player * (width + GAP), y: 0, width, height: screen.height, player }));
  }
  const height = (screen.height - GAP) / 2;
  return [0, 1].map((player) => ({ x: 0, y: player * (height + GAP), width: screen.width, height, player }));
}
