# 02: Enforce the layer boundary

**Depends on:** [01](01-scaffold.md)

## Goal

Create the two layers and stop the game state from depending on the view.

## Scope

- `src/state/` and `src/view/` folders
- Automated check that `src/state/` does not import from `src/view/`
- Compile `src/state/` without browser (DOM) types

## Acceptance criteria

- [x] Importing the view from the game state fails the check
- [x] Using `document` in the game state fails the type check
