export interface Address {
  readonly kind: 'host' | 'srflx';
  readonly ip: string;
  readonly port: number;
  readonly priority: number;
}

/** The parts of a WebRTC session description that differ between connections. */
export interface Description {
  readonly type: 'offer' | 'answer';
  readonly ufrag: string;
  readonly password: string;
  readonly fingerprint: string;
  readonly setup: string;
  readonly addresses: readonly Address[];
}

const CANDIDATE = /^a=candidate:\S+ 1 udp (\d+) (\S+) (\d+) typ (host|srflx)/gim;

export function parseSdp(type: Description['type'], sdp: string): Description {
  const field = (pattern: RegExp): string => {
    const value = sdp.match(pattern)?.[1];
    if (!value) throw new Error(`The session description has no ${pattern}`);
    return value;
  };
  return {
    type,
    ufrag: field(/^a=ice-ufrag:(\S+)/m),
    password: field(/^a=ice-pwd:(\S+)/m),
    fingerprint: field(/^a=fingerprint:sha-256 (\S+)/im),
    setup: field(/^a=setup:(\S+)/m),
    addresses: [...sdp.matchAll(CANDIDATE)].map(([, priority, ip, port, kind]) => ({
      kind: kind as Address['kind'],
      ip: ip!,
      port: Number(port),
      priority: Number(priority),
    })),
  };
}

export function buildSdp({ ufrag, password, fingerprint, setup, addresses }: Description): string {
  const lines = [
    'v=0',
    'o=- 1 2 IN IP4 127.0.0.1',
    's=-',
    't=0 0',
    'a=group:BUNDLE 0',
    'm=application 9 UDP/DTLS/SCTP webrtc-datachannel',
    'c=IN IP4 0.0.0.0',
    ...addresses.map((address, index) => `a=${candidateLine(address, index)}`),
    `a=ice-ufrag:${ufrag}`,
    `a=ice-pwd:${password}`,
    `a=fingerprint:sha-256 ${fingerprint}`,
    `a=setup:${setup}`,
    'a=mid:0',
    'a=sctp-port:5000',
    'a=max-message-size:262144',
  ];
  return lines.map((line) => `${line}\r\n`).join('');
}

export function candidateLine({ kind, ip, port, priority }: Address, index: number): string {
  const related = kind === 'srflx' ? ' raddr 0.0.0.0 rport 0' : '';
  return `candidate:${index + 1} 1 udp ${priority} ${ip} ${port} typ ${kind}${related}`;
}
