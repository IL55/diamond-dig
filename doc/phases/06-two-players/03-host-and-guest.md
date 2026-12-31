# 03: Host and guest play

**Depends on:** [01](01-connection-codes.md)

## Goal

Play one cave from two browsers.

## Scope

- Host runs the game state; guest sends commands
- Host sends updates; guest draws them
- Each camera follows its own player

## Acceptance criteria

- [x] Both players see the same cave
- [x] The guest never runs the game rules
