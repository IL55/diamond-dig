# 01: Levels and lives

**Depends on:** none

## Goal

Turn single levels into a full game.

## Scope

- Lives, level order, total score and game over in the game state
- At least five original levels, increasing in difficulty
- Lives and level number on screen

## Out of scope

- Level editor

## Acceptance criteria

- [x] Losing a life restarts the level; losing the last ends the game
- [x] Every 500 points earn an extra life, shown by a flood in the empty cells
- [x] Every level can be won, checked by a solver
- [ ] Every level has been completed by a person
