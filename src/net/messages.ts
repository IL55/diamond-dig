import type { Snapshot } from './snapshot';

export const GUEST_ACTIONS = ['confirm', 'escape', 'pause', 'giveUp'] as const;
export type GuestAction = (typeof GUEST_ACTIONS)[number];

export type GuestMessage =
  | { readonly type: 'key'; readonly code: string; readonly down: boolean }
  | { readonly type: 'releaseKeys' }
  | { readonly type: 'action'; readonly action: GuestAction };

export type HostMessage = Snapshot;
