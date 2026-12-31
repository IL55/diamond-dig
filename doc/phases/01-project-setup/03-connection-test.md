# 03: Connection test

**Depends on:** none

## Goal

Find out whether the two players' real networks can connect directly, before building two-player features.

## Scope

- One small HTML page: create an invite code, paste the reply code, send test messages
- Show the connection result and the message delay
- Page: `tools/connection-test.html`
- Check each STUN service separately, so a failure shows what is blocked

## Out of scope

- Game code
- Short codes (phase 06)

## Acceptance criteria

- [ ] Tested between the two real locations
- [ ] Result recorded in the architecture decisions
