import type { GameState } from '../../state/types';
import { type Size, zoomFor, zoomToFit } from './zoom';

const GAP = 6;

export interface Viewport extends Size {
  readonly x: number;
  readonly y: number;
  readonly player: number;
  readonly zoom: number;
}

export interface ViewOptions {
  readonly wholeCave?: boolean;
  /** Set when each player has their own screen. */
  readonly onlyPlayer?: number | undefined;
}

export function viewportsFor(
  screen: Size,
  game: Pick<GameState, 'width' | 'height' | 'players'>,
  { wholeCave = false, onlyPlayer }: ViewOptions = {},
): Viewport[] {
  const whole = { x: 0, y: 0, ...screen, player: onlyPlayer ?? 0, zoom: zoomFor(screen) };
  const fitting = zoomToFit(screen, game);
  if (wholeCave) return [{ ...whole, zoom: Math.min(whole.zoom, fitting) }];
  if (game.players.length < 2 || onlyPlayer !== undefined) return [whole];

  if (fitting >= 1) return [{ ...whole, zoom: Math.min(whole.zoom, fitting) }];

  if (screen.width >= screen.height) {
    const half = { width: (screen.width - GAP) / 2, height: screen.height };
    return [0, 1].map((player) => ({ x: player * (half.width + GAP), y: 0, ...half, player, zoom: zoomFor(half) }));
  }
  const half = { width: screen.width, height: (screen.height - GAP) / 2 };
  return [0, 1].map((player) => ({ x: 0, y: player * (half.height + GAP), ...half, player, zoom: zoomFor(half) }));
}
