# Architecture

## Overview

Diamond Dig is a game about digging for diamonds under falling boulders. It runs in the browser and is played with the keyboard. There is no server: the game is a set of static files.

## Tech stack

- **TypeScript** for both layers
- **Canvas 2D** for drawing, with no game engine: the game is a simple tile grid
- **Vite** for the dev server and build
- **Vitest** for tests

Code layout, with small files that each do one thing:

```
src/
  main.ts          connects the two layers
  state/           game state
    game.ts        order in which rules run in each tick
    campaign.ts    level order, lives and total score
    world.ts       data of a running level
    types.ts       what the view can see and send
    cave/          cells, and reading and printing maps
    rules/         one file per rule or enemy
    series/        order of caves, and which are unlocked
    levels/        one file per level, two-player caves in coop/
  net/             connection between two browsers
  online/          host and guest of an online game
  view/            view
    drawing/       canvas, camera, cells
    input/         keyboard
    progress/      saved progress
    screens/       title, cave selection, pause and end screens
    sound/         generated sounds
tests/
  unit/            same folders as src/
  integration/     whole pages in Chrome
```

## Layers

The game has two layers. The view depends on the game state; the game state knows nothing about the view.

```
player input --> View -- commands --> Game state
                 View <-- reads ----- Game state
```

### Game state

Holds all the data and rules of the game:

- the cave grid and what is in each cell (dirt, wall, boulder, diamond, player, enemy, exit)
- the rules: movement, digging, falling and rolling, collecting, collisions, explosions
- score, diamonds collected, time left, lives, and whether the level is won or lost

It has no drawing, sound, keyboard or real-time clock code, so it can run and be tested without a screen.

### View

Handles everything the player sees, hears and presses:

- draws the current game state, including the score and time display
- plays animations and sound
- turns key presses into commands such as "move left" or "grab left"

It contains no game rules and never changes the game state directly, only by sending commands.

### Boundary

- **View to game state:** a command for the next tick, and the call to advance one tick.
- **Game state to view:** read-only access to the current state, and a list of what happened in the latest tick, such as "diamond collected". The view uses the list to play sounds. The state also tells where each moving thing came from, so the view can slide it between cells.

## Game loop

1. The view collects input and turns it into a command.
2. The game state advances one fixed tick using that command.
3. The view draws the new state.

Within a tick, players move first, in order, then the cave is updated row by row from the top left, then the amoeba and magic walls. Each object moves at most once per tick.

Drawing may run more often than ticks, so animation can be smooth without affecting the rules.

## Two players

Both players cooperate in the same cave, with a shared score and diamond goal. The level is won when both reach the exit, and lost if either dies.

One browser is the host and runs the game state. The guest sends key presses and draws the state it receives after every tick, about 3 KB each. `src/net/` connects the browsers and carries these messages, and `src/online/` ties them to the screens; the game state does not know about either.

Codes hold only the parts of the WebRTC description that differ, with a version number and a checksum. Raise the version in `src/net/codes.ts` whenever codes or messages change.

The game pauses when the other side has not answered for 3 seconds. After 30 seconds, or when a browser is closed, the connection is lost. The host keeps the game, so it can continue with new codes.

Several public STUN services are listed, without relying on Google's, because some may be blocked. There is no relay server, so some networks may not be able to connect.

## Publishing

The game is published on GitHub Pages. It is also built as a single HTML file that can be sent directly to a player who cannot open `github.io`.

## Data and assets

Levels are text maps, one character per cell, plus settings such as time limit and diamonds needed. A cave can also have its own amoeba growth and size, magic wall time and slime speed, and a theme, which the view uses to choose the graphics. The game state parses level text; it does not load files. Map characters: space empty, `.` dirt, `#` wall, `%` steel wall, `o` boulder, `*` diamond, `E` exit, `m` magic wall, `w` growing wall, `s` slime, `a` amoeba, `f` firefly, `b` butterfly, `1` and `2` players. With the dev server, any level can be opened by name, for example `?level=fireflies`. Sprites and sounds belong to the view. Sounds are generated in code with Web Audio, so there are no sound files.

## Testing

- **Unit tests** (`tests/unit/`, Vitest) cover the game state rules: start from a small text map, run some ticks, compare the resulting map.
- **Integration tests** (`tests/integration/`, Playwright) open the real pages in Chrome and check that the layers work together. Two-player tests connect two pages to each other.

How the game looks and feels is checked by playing it.

## Decisions

| Date | Decision | Reason |
|------|----------|--------|
| 2026-12-31 | Two layers: view and game state | Keeps the rules separate from drawing and input, so they can be tested on their own |
| 2026-12-31 | Browser game | Project requirement |
| 2026-12-31 | TypeScript, Canvas 2D, Vite, Vitest | A simple tile grid does not need a game engine |
| 2026-12-31 | Classic rules, without copying the original's exact timing | Keeps the feel of the game with less detail to reproduce |
| 2026-12-31 | Two players cooperate in one cave; browsers connect directly (WebRTC) using copied codes | No server of ours that could be blocked |
| 2026-12-31 | GitHub Pages plus a single-file build | Free static hosting, with a fallback if `github.io` is blocked |
| 2026-12-31 | A boulder moves after 3 ticks of pushing | Pushing feels heavy, as in the original, but without its randomness |
| 2026-12-31 | Integration tests with Playwright in Chrome | Checks the real pages, including connections between two browsers |
| 2026-12-31 | 7 ticks per second | 8 felt too fast once the view was zoomed in |
| 2026-12-31 | Sounds are generated in code | Retro style, no files or licences, small single-file build |
| 2026-12-31 | 3 lives; giving up a level costs one | Lives matter, and a stuck player can still continue |
| 2026-12-31 | Loose boulders shake for 3 ticks before they move | Without a delay, players had no time to get away |
| 2026-12-31 | An extra life every 200 points (20 diamonds) | Rewards collecting more than the exit needs |
| 2026-12-31 | Two players can also share one keyboard, with a split screen in large caves | Useful on its own, and prepares the online mode |
| 2026-12-31 | Progress is saved in local storage; after game over the player restarts at the same cave | Unlocked caves are never lost |
| 2026-12-31 | The first cave of every series is open from the start | Players can choose a series, but its caves still open one after another |
| 2026-12-31 | The view shows about 20 by 12 cells, and scrolls only when the player gets near an edge; V switches to the whole cave | As in the original; on large screens the whole cave was visible, and very small |
| 2027-01-01 | Five difficulties share one progress | A player who is stuck can pass a cave at an easier difficulty, then go back to a harder one |
| 2027-01-01 | Difficulty does not change the speed | Faster levels did not feel good to play |
| 2027-01-02 | Loose boulders wait 2 ticks, and 1 tick at difficulties 4 and 5 | 3 ticks left so much time that boulders were hardly a danger |
| 2027-01-02 | Some caves have passages that close behind the player | The order of the rooms then matters, and a wrong order cannot be undone |
| 2027-01-02 | An extra life every 500 points (50 diamonds) | 200 points gave about one extra life per cave |
| 2027-01-02 | A beep every 2 seconds in the last 20 seconds | The player looks at the cave, not at the clock |

## Open questions

- None at the moment.
