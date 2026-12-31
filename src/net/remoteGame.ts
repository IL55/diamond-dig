import { type Cell, type Position, STEEL } from '../state/cave/cell';
import type { CampaignState, GameState } from '../state/types';
import { type Snapshot, cellIn } from './snapshot';

type GameFields = Snapshot['game'];

export interface RemoteGame extends GameFields {}

/** The host's game as the guest sees it. It has no rules and only repeats what the host sent. */
export class RemoteGame implements GameState {
  private snapshot!: Snapshot;
  private origins!: ReadonlyMap<number, number>;

  constructor(snapshot: Snapshot) {
    this.show(snapshot);
  }

  show(snapshot: Snapshot): void {
    Object.assign(this, snapshot.game);
    this.snapshot = snapshot;
    this.origins = new Map(snapshot.moves);
  }

  cellAt(x: number, y: number): Cell {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return STEEL;
    return cellIn(this.snapshot, y * this.width + x) ?? STEEL;
  }

  movedFrom(x: number, y: number): Position | undefined {
    const from = this.origins.get(y * this.width + x);
    return from === undefined ? undefined : { x: from % this.width, y: Math.floor(from / this.width) };
  }
}

export function remoteCampaign({ campaign }: Snapshot, game: RemoteGame): CampaignState {
  return { ticksSinceExtraLife: undefined, ticksSinceDeath: undefined, ...campaign, game };
}
