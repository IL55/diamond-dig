# 04: Pauses and disconnects

**Depends on:** [02](02-connect-screen.md), [03](03-host-and-guest.md)

## Goal

Handle an unreliable connection.

## Scope

- Pause for both players
- Pause the game when the connection is lost
- Reconnect with new codes and continue from the host's state

## Acceptance criteria

- [x] Closing either browser never leaves the other stuck
