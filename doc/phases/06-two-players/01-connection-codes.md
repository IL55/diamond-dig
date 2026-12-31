# 01: Connection codes

**Depends on:** none

## Goal

Connect two browsers using copied codes.

## Scope

- Connection module in `src/net/`, using a WebRTC data channel
- Invite code and reply code holding only the needed connection details, with a version number and checksum
- Several STUN services, not only Google's
- Keep trying to connect while players swap codes, as in `tools/connection-test.html`

## Out of scope

- Short IDs through a server
- Relay server

## Acceptance criteria

- [ ] Two browsers connect using only the two codes
- [ ] A damaged or incomplete code gives a clear error
