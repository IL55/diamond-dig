# Documentation

- [architecture.md](architecture.md): how the game is built, and why
- `phases/`: the work, one folder per phase and one file per task

## Layout

```
doc/
  architecture.md
  phases/
    _template/
      README.md            # phase goal and task list
      task.md              # single task
    01-<phase-name>/
      README.md
      01-<task-name>.md
      02-<task-name>.md
```

## Adding a phase

1. Copy `phases/_template` to `phases/NN-<phase-name>`.
2. Copy `task.md` to `NN-<task-name>.md` for each task, then delete `task.md`.
3. List the tasks in the phase's `README.md`.

## Phases

Phases 06 and 07 do not depend on each other; the others are done in order. "Depends on" in a task refers to tasks in the same phase.

1. [Project setup](phases/01-project-setup/README.md)
2. [Game state](phases/02-game-state/README.md)
3. [View](phases/03-view/README.md)
4. [Enemies and hazards](phases/04-enemies-and-hazards/README.md)
5. [Complete game](phases/05-complete-game/README.md)
6. [Two players](phases/06-two-players/README.md)
7. [Cave series](phases/07-cave-series/README.md)
8. [Difficulty](phases/08-difficulty/README.md)
