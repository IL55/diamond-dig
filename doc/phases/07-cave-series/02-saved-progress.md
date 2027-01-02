# 02: Saved progress

**Depends on:** [01](01-series-and-unlocking.md)

## Goal

Keep progress when the browser is closed.

## Scope

- Save unlocked caves and the best score per cave in local storage
- Return to the cave played last, until it is won
- A version number in the saved data, so the format can change later
- A way to erase progress, with a confirmation

## Out of scope

- Accounts, or progress shared between devices

## Acceptance criteria

- [x] Progress is still there after a reload
- [x] Damaged saved data never stops the game from starting
- [x] The game works when storage is blocked
