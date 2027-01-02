# 08: Balance and traps

**Depends on:** [05](05-series-1.md), [06](06-series-2.md), [07](07-series-3-and-4.md)

## Goal

Caves reward planning, and get harder through a series.

## Scope

- Replace caves that can be won without looking at boulders or enemies
- A few caves have single-use passages: a boulder falls behind the player and closes the way, so diamonds left behind are lost
- Some caves are decorated: mirrored halves, pictures, and digits made of stones
- Put the caves of a series in order of difficulty

## Acceptance criteria

- [x] The Old Mine: ten caves replaced, and all twenty reordered
- [x] The Slime Works: 14 caves replaced
- [x] The Star Mine: 10 caves replaced
- [x] The Builder's Caves: 11 caves replaced
- [x] Some caves are mirrored, or show a picture or digits made of stones
- [x] A solver can win every cave at every difficulty
- [ ] A person finds the order of the caves fair

## Notes

A simple program that always walks to the nearest diamond measures how easy a cave is. It should win the first caves of a series often and the last ones almost never.
