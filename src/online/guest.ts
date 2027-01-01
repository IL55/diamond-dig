import type { Connection, ConnectionStatus } from '../net/connection';
import type { GuestAction, GuestMessage, HostMessage } from '../net/messages';
import { Playback } from '../net/playback';
import { RemoteGame, remoteCampaign } from '../net/remoteGame';
import type { SharedMode, Snapshot } from '../net/snapshot';
import { EASIEST, tickMs } from '../state/difficulty';
import type { CampaignState, GameEvent } from '../state/types';
import { SINGLE_PLAYER_KEYS, isKeyOf } from '../view/input/keys';

/** Shows the host's game and sends this player's keys. It never runs the rules of the game. */
export class Guest {
  mode: SharedMode = 'playing';
  campaign: CampaignState | undefined;
  private game: RemoteGame | undefined;
  private gameNumber = 0;
  private readonly held = new Set<string>();
  private readonly playback = new Playback(tickMs(EASIEST));

  constructor(private readonly connection: Connection<GuestMessage, HostMessage>) {
    connection.onMessage = (snapshot) => this.playback.add(snapshot);
  }

  get status(): ConnectionStatus {
    return this.connection.status;
  }

  /** Returns what happened, for the sounds. */
  advance(nowMs: number): GameEvent[] {
    return this.playback.advance(nowMs).flatMap((snapshot) => this.show(snapshot));
  }

  progress(nowMs: number): number {
    return this.playback.progress(nowMs);
  }

  act(action: GuestAction): void {
    this.connection.send({ type: 'action', action });
  }

  press(code: string): boolean {
    if (!isKeyOf(SINGLE_PLAYER_KEYS, code)) return false;
    if (!this.held.has(code)) this.connection.send({ type: 'key', code, down: true });
    this.held.add(code);
    return true;
  }

  release(code: string): void {
    if (this.held.delete(code)) this.connection.send({ type: 'key', code, down: false });
  }

  releaseAll(): void {
    this.held.clear();
    this.connection.send({ type: 'releaseKeys' });
  }

  close(): void {
    this.connection.close();
  }

  private show(snapshot: Snapshot): readonly GameEvent[] {
    const isNewTick = snapshot.gameNumber !== this.gameNumber || snapshot.game.ticks !== this.game?.ticks;
    if (this.game && snapshot.gameNumber === this.gameNumber) this.game.show(snapshot);
    else this.game = new RemoteGame(snapshot);
    this.gameNumber = snapshot.gameNumber;
    this.mode = snapshot.mode;
    this.playback.tickMs = tickMs(snapshot.campaign.difficulty);
    this.campaign = remoteCampaign(snapshot, this.game);
    return isNewTick ? snapshot.game.events : [];
  }
}
