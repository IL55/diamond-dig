# 02: Tick, player movement and digging

**Depends on:** [01](01-cave-grid.md)

## Goal

Advance the game one tick at a time and move the players.

## Scope

- Commands: up, down, left, right, none
- `tick(commands)` advances one step, with one command per player
- Players are processed in a fixed order and block each other
- Player moves into empty cells and digs dirt
- Walls and boulders block the player

## Out of scope

- Pushing boulders (task 04)

## Acceptance criteria

- [x] Each direction is tested for empty, dirt and wall cells
- [x] Two players moving into the same cell is tested
- [x] The same start and commands always give the same result
