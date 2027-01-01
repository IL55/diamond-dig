# 01: Difficulty levels

**Depends on:** none

## Goal

Make every cave harder in five steps, without new maps.

## Scope

- Each step is faster, has less time and, from step 3, needs more diamonds
- Seconds in the game pass faster too, so a shorter limit is not cancelled out by the speed
- Left and right on the title screen choose the difficulty, and the choice is saved
- Progress and best scores are shared: a cave passed at any difficulty counts for all of them
- Online, the host's difficulty applies to both players

## Out of scope

- Different maps for each difficulty
- Changing the difficulty in the middle of a game

## Acceptance criteria

- [x] A solver can win every cave at every difficulty
- [x] A cave without enough diamonds sets `maxDiamondsNeeded`

## Notes

`maxDiamondsNeeded` is halfway between the normal number and the most the solver collected, so players do not need a perfect run.
