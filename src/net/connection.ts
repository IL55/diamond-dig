const PING = 'ping';
const PING_MS = 1_000;
const SILENT_MS = 3_000;
const LOST_MS = 30_000;

export type ConnectionStatus = 'open' | 'silent' | 'lost';

/** The part of RTCDataChannel that is used here. */
export interface Channel {
  send(text: string): void;
  close(): void;
  addEventListener(type: 'message', listener: (event: { data: unknown }) => void): void;
  addEventListener(type: 'close', listener: () => void): void;
}

export class Connection<Sent, Received> {
  onMessage: (message: Received) => void = () => {};
  private lastReceived = Date.now();
  private closed = false;
  private readonly timer = setInterval(() => this.ping(), PING_MS);

  constructor(private readonly channel: Channel) {
    channel.addEventListener('message', ({ data }) => {
      this.lastReceived = Date.now();
      if (data !== PING) this.onMessage(JSON.parse(String(data)) as Received);
    });
    channel.addEventListener('close', () => this.close());
  }

  get status(): ConnectionStatus {
    if (this.closed) return 'lost';
    return Date.now() - this.lastReceived > SILENT_MS ? 'silent' : 'open';
  }

  send(message: Sent): void {
    this.sendText(JSON.stringify(message));
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    clearInterval(this.timer);
    this.channel.close();
  }

  private ping(): void {
    if (Date.now() - this.lastReceived > LOST_MS) this.close();
    else this.sendText(PING);
  }

  private sendText(text: string): void {
    if (this.closed) return;
    try {
      this.channel.send(text);
    } catch {
      // The channel can close between the check and the call.
      this.close();
    }
  }
}
