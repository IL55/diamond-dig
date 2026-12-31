/** Everything the view may read. Placeholder until the cave grid is added in phase 02. */
export interface GameState {
  readonly tick: number;
}

export function createGame(): GameState {
  return { tick: 0 };
}
