# 01: Cave grid and level parsing

**Depends on:** none

## Goal

Represent the cave and create it from a text map.

## Scope

- Cell types: empty, dirt, wall, steel wall, boulder, diamond, player, exit
- One or two player start positions
- Level settings: time limit, diamonds needed, points per diamond
- Parse a text map, and print the grid back as text for tests
- Read-only access for the view

## Out of scope

- Enemies (phase 04)

## Acceptance criteria

- [ ] Parsing then printing gives the same map
- [ ] Invalid maps give a clear error: unknown character, uneven rows, no player, more than two players
