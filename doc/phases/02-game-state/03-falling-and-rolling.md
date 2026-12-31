# 03: Falling and rolling

**Depends on:** [02](02-tick-and-movement.md)

## Goal

Make boulders and diamonds obey gravity.

## Scope

- Fall when the cell below is empty
- Roll off boulders, diamonds and walls when the side and the cell below it are empty
- Track whether an object is falling or at rest
- Define the cell update order, so each object moves at most once per tick

## Out of scope

- Crushing the player (task 06)

## Acceptance criteria

- [x] A resting object waits a moment before it moves, so the player can react
- [x] Falling, rolling left, rolling right and staying put are tested
- [x] A resting boulder directly above the player does not fall
