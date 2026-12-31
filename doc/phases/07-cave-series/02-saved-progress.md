# 02: Saved progress

**Depends on:** [01](01-series-and-unlocking.md)

## Goal

Keep progress when the browser is closed.

## Scope

- Save unlocked caves and the best score per cave in local storage
- A version number in the saved data, so the format can change later
- A way to erase progress, with a confirmation

## Out of scope

- Accounts, or progress shared between devices

## Acceptance criteria

- [ ] Progress is still there after a reload
- [ ] Damaged saved data never stops the game from starting
- [ ] The game works when storage is blocked
