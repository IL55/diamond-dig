# 03: Game loop

**Depends on:** [01](01-render-cave.md), [02](02-keyboard-input.md)

## Goal

Connect input, ticks and drawing.

## Scope

- Fixed tick rate, independent of the screen refresh rate
- Draw with `requestAnimationFrame`
- Limit catch-up ticks after the browser tab was in the background

## Acceptance criteria

- [x] Game speed is the same on 60 Hz and 120 Hz screens
- [x] Returning to the tab does not make the game jump ahead
