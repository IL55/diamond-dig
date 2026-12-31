import { Connection, type ConnectionStatus } from '../net/connection';
import { TICKS_PER_SECOND } from '../state/constants';
import type { ScreenFlow } from '../view/screens/flow';
import { Guest } from './guest';
import { Host } from './host';

export type Role = 'host' | 'guest';

export class Online {
  host: Host | undefined;
  guest: Guest | undefined;

  constructor(private readonly flow: ScreenFlow) {}

  get active(): boolean {
    return this.status !== undefined;
  }

  get status(): ConnectionStatus | undefined {
    return (this.host ?? this.guest)?.status;
  }

  /** After a lost connection, a host continues the game that was interrupted. */
  start(role: Role, channel: RTCDataChannel): void {
    const continued = role === 'host' && this.host !== undefined;
    this.disconnect();
    if (!continued) this.flow.showTitle();
    if (role === 'host') this.host = new Host(new Connection(channel), this.flow);
    else this.guest = new Guest(new Connection(channel), 1000 / TICKS_PER_SECOND);
  }

  leave(): void {
    this.disconnect();
    this.flow.showTitle();
  }

  private disconnect(): void {
    this.host?.close();
    this.guest?.close();
    this.host = undefined;
    this.guest = undefined;
  }
}
