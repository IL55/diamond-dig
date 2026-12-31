import type { Connection, ConnectionStatus } from '../net/connection';
import { GUEST_ACTIONS, type GuestAction, type GuestMessage, type HostMessage } from '../net/messages';
import { takeSnapshot } from '../net/snapshot';
import type { Command, GameState } from '../state/types';
import { Keyboard } from '../view/input/keyboard';
import { SINGLE_PLAYER_KEYS, isKeyOf } from '../view/input/keys';
import type { ScreenFlow } from '../view/screens/flow';

/** Runs the game for both players. */
export class Host {
  private readonly guestKeys = new Keyboard(SINGLE_PLAYER_KEYS);
  private game: GameState | undefined;
  private gameNumber = 0;

  constructor(
    private readonly connection: Connection<HostMessage, GuestMessage>,
    private readonly flow: ScreenFlow,
  ) {
    connection.onMessage = (message) => this.receive(message);
    if (flow.mode === 'title') flow.start(2);
    this.publish();
  }

  get status(): ConnectionStatus {
    return this.connection.status;
  }

  nextGuestCommand(): Command {
    return this.guestKeys.next();
  }

  /** Stops the game while the guest cannot take part. */
  checkConnection(): void {
    const { mode, campaign } = this.flow;
    if (this.status === 'open' || mode !== 'playing' || campaign.status !== 'playing') return;
    this.guestKeys.releaseAll();
    this.flow.pause();
    this.publish();
  }

  publish(): void {
    const { campaign, mode } = this.flow;
    if (campaign.game !== this.game) {
      this.game = campaign.game;
      this.gameNumber++;
    }
    this.connection.send(takeSnapshot(campaign, mode === 'paused' ? 'paused' : 'playing', this.gameNumber));
  }

  close(): void {
    this.connection.close();
  }

  private receive(message: GuestMessage): void {
    switch (message.type) {
      case 'key':
        if (!isKeyOf(SINGLE_PLAYER_KEYS, message.code)) return;
        if (message.down) this.guestKeys.press(message.code);
        else this.guestKeys.release(message.code);
        break;
      case 'releaseKeys':
        this.guestKeys.releaseAll();
        break;
      case 'action':
        if (GUEST_ACTIONS.includes(message.action)) this.act(message.action);
        break;
    }
  }

  private act(action: GuestAction): void {
    // After the game has ended, this would take the host back to the title.
    if (action === 'escape' && this.flow.campaign.status !== 'playing') return;
    this.flow[action]();
    this.publish();
  }
}
