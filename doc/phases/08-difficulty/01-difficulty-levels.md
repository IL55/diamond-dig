# 01: Difficulty levels

**Depends on:** none

## Goal

Make every cave harder in five steps, without new maps.

## Scope

- Each step has less time and needs more diamonds: about half at 1, the normal number at 3, as many as can be collected at 5
- The number of lives is the same at every difficulty
- Loose boulders wait for less time at 4 and 5
- The speed is the same at every difficulty
- Left and right on the title screen choose the difficulty, and the choice is saved
- Progress and best scores are shared: a cave passed at any difficulty counts for all of them
- Online, the host's difficulty applies to both players

## Out of scope

- Different maps for each difficulty
- Changing the difficulty in the middle of a game

## Acceptance criteria

- [x] A solver can win every cave at every difficulty
- [x] `maxDiamondsNeeded` holds the number for difficulty 5 in every cave that can give more than the normal number

## Notes

`maxDiamondsNeeded` is the most a solver collected while still reaching the exit within three quarters of the shortest time limit. It can be below the number on the map, because some diamonds get buried, or above it, because butterflies and amoebas make new ones.
