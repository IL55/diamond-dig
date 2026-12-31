import { Peer } from '../../net/peer';
import type { Role } from '../../online/online';
import { button, element, setText, textArea } from '../dom';

type Step = 'choose' | 'host' | 'guest';

const STEPS: readonly Step[] = ['choose', 'host', 'guest'];

/** Lets two players swap the codes that connect them. */
export class ConnectScreen {
  private peer: Peer | undefined;

  constructor(private readonly onConnected: (role: Role, channel: RTCDataChannel) => void) {
    button('connect-as-host').onclick = () => this.invite();
    button('connect-as-guest').onclick = () => this.show('guest');
    button('connect-accept').onclick = () => this.acceptReply();
    button('connect-reply').onclick = () => this.reply();
    button('connect-back').onclick = () => this.back();
    for (const role of ['host', 'guest']) {
      const copy = button(`${role}-copy`);
      copy.onclick = () => void copyCode(textArea(`${role}-code`), copy);
    }
  }

  get isOpen(): boolean {
    return !element('connect').hidden;
  }

  open(): void {
    element('connect').hidden = false;
    this.show('choose');
    button('connect-as-host').focus();
  }

  close(): void {
    this.peer = undefined;
    element('connect').hidden = true;
  }

  back(): void {
    this.peer?.cancel();
    this.peer = undefined;
    if (element('connect-choose').hidden) this.show('choose');
    else this.close();
  }

  private show(step: Step): void {
    for (const one of STEPS) element(`connect-${one}`).hidden = one !== step;
    for (const id of ['host-code', 'host-input', 'guest-code', 'guest-input']) textArea(id).value = '';
    for (const id of ['host-copy', 'guest-copy']) button(id).textContent = 'Copy';
    button('connect-accept').disabled = true;
    button('connect-reply').disabled = false;
    this.say('');
    if (step === 'guest') textArea('guest-input').focus();
  }

  private async invite(): Promise<void> {
    this.show('host');
    const peer = this.createPeer('host');
    await this.attempt(peer, 'Creating the invite code, up to 10 seconds...', async () => {
      textArea('host-code').value = await peer.createInvite();
      button('connect-accept').disabled = false;
      return 'Waiting for the reply code.';
    });
  }

  private async acceptReply(): Promise<void> {
    const { peer } = this;
    if (!peer) return;
    button('connect-accept').disabled = true;
    const accepted = await this.attempt(peer, 'Connecting, this can take up to a minute...', async () => {
      await peer.acceptReply(textArea('host-input').value);
      return undefined;
    });
    button('connect-accept').disabled = accepted;
  }

  private async reply(): Promise<void> {
    const peer = this.createPeer('guest');
    button('connect-reply').disabled = true;
    const created = await this.attempt(peer, 'Creating the reply code, up to 10 seconds...', async () => {
      textArea('guest-code').value = await peer.createReply(textArea('guest-input').value);
      return 'Send the reply code back and keep this page open. The game starts when your friend connects.';
    });
    button('connect-reply').disabled = created;
  }

  private createPeer(role: Role): Peer {
    this.peer?.cancel();
    const peer = new Peer();
    this.peer = peer;
    peer.opened.then(
      (channel) => {
        if (this.peer !== peer) return;
        this.close();
        this.onConnected(role, channel);
      },
      (error: Error) => this.peer === peer && this.say(error.message),
    );
    return peer;
  }

  // The player may have gone back while something was still being prepared.
  private async attempt(peer: Peer, before: string, action: () => Promise<string | undefined>): Promise<boolean> {
    this.say(before);
    try {
      const after = await action();
      if (after && this.peer === peer) this.say(after);
      return true;
    } catch (error) {
      if (this.peer === peer) this.say(error instanceof Error ? error.message : String(error));
      return false;
    }
  }

  private say(text: string): void {
    setText('connect-status', text);
  }
}

async function copyCode(source: HTMLTextAreaElement, copy: HTMLButtonElement): Promise<void> {
  source.select();
  try {
    await navigator.clipboard.writeText(source.value);
    copy.textContent = 'Copied';
  } catch {
    // Pages opened from a file may not use the clipboard. The code is selected, so it can be copied by hand.
    copy.textContent = 'Press Ctrl+C or Cmd+C';
  }
}
