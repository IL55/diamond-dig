import { decodeCode, encodeCode } from './codes';
import { type Description, buildSdp, candidateLine, parseSdp } from './sdp';

// Several services, without relying on Google's, because some may be blocked.
const STUN_SERVERS = [
  'stun:stun.rtc.yandex.net:3478',
  'stun:stun.nextcloud.com:3478',
  'stun:stun.sonetel.com:3478',
  'stun:stun.telnyx.com:3478',
];
const GATHERING_MS = 10_000;
const RETRY_MS = 4_000;
const GIVE_UP_MS = 5 * 60_000;

/** One side of a connection that is being set up. */
export class Peer {
  readonly opened: Promise<RTCDataChannel>;
  private readonly connection = new RTCPeerConnection({ iceServers: STUN_SERVERS.map((urls) => ({ urls })) });
  private settled = false;
  private resolve!: (channel: RTCDataChannel) => void;
  private reject!: (reason: Error) => void;

  constructor() {
    this.opened = new Promise((resolve, reject) => {
      this.resolve = resolve;
      this.reject = reject;
    });
    this.opened.catch(() => {}).finally(() => (this.settled = true));
    window.addEventListener('pagehide', () => this.connection.close());
  }

  async createInvite(): Promise<string> {
    this.use(this.connection.createDataChannel('game'));
    return this.describe(await this.connection.createOffer());
  }

  async acceptReply(code: string): Promise<void> {
    await this.connectTo(decodeCode(code, 'answer'));
  }

  async createReply(invite: string): Promise<string> {
    const offer = decodeCode(invite, 'offer');
    this.connection.addEventListener('datachannel', ({ channel }) => this.use(channel));
    await this.connectTo(offer);
    return this.describe(await this.connection.createAnswer());
  }

  cancel(): void {
    this.settled = true;
    this.connection.close();
  }

  private use(channel: RTCDataChannel): void {
    channel.addEventListener('open', () => this.resolve(channel));
    channel.addEventListener('close', () => this.connection.close());
    // The browser does not always close the channel when the connection has failed.
    this.connection.addEventListener('connectionstatechange', () => {
      if (this.connection.connectionState === 'failed' && this.settled) this.connection.close();
    });
  }

  private async describe(local: RTCSessionDescriptionInit): Promise<string> {
    await this.connection.setLocalDescription(local);
    await this.addressesFound();
    const { type, sdp } = this.connection.localDescription!;
    return encodeCode(parseSdp(type as Description['type'], sdp));
  }

  private addressesFound(): Promise<void> {
    const { connection } = this;
    return new Promise((resolve) => {
      const check = () => connection.iceGatheringState === 'complete' && resolve();
      connection.addEventListener('icegatheringstatechange', check);
      setTimeout(resolve, GATHERING_MS);
      check();
    });
  }

  private async connectTo(remote: Description): Promise<void> {
    await this.connection.setRemoteDescription({ type: remote.type, sdp: buildSdp(remote) });
    void this.keepTrying(remote);
  }

  // Browsers stop trying after a short time, but people need minutes to swap codes.
  // Offering the other side's addresses again makes the browser keep trying.
  private async keepTrying({ addresses }: Description): Promise<void> {
    const deadline = Date.now() + GIVE_UP_MS;
    while (Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
      if (this.settled) return;
      for (const [index, address] of addresses.entries()) {
        const candidate = { candidate: candidateLine(address, index), sdpMLineIndex: 0 };
        await this.connection.addIceCandidate(candidate).catch(console.warn);
      }
    }
    this.connection.close();
    this.reject(new Error('A direct connection was not possible. Turn off any VPN on both sides and try again with new codes.'));
  }
}
