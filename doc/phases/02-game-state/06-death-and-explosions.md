# 06: Death and explosions

**Depends on:** [03](03-falling-and-rolling.md), [05](05-diamonds-exit-time.md)

## Goal

Let falling objects kill the player.

## Scope

- A falling boulder or diamond that hits the player kills them
- Explosion covers 3x3 cells, does not destroy steel walls and clears after a few ticks
- The death of either player loses the level

## Out of scope

- Enemy explosions (phase 04)

## Acceptance criteria

- [ ] An object at rest does not kill the player
- [ ] Explosions leave steel walls intact
