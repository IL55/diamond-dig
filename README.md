# boulder_dash

A Boulder Dash style browser game. The plan and architecture are in [doc](doc/README.md).

## Commands

Install dependencies once with `npm install`, then:

| Command | What it does |
|---|---|
| `npm run dev` | Start the game at http://localhost:5199 |
| `npm test` | Run the unit tests |
| `npm run test:integration` | Run the integration tests (needs Google Chrome) |
| `npm run typecheck` | Check types and the layer boundary |
| `npm run build` | Type check and build into `dist/`, including `boulder-dash.html`, the whole game in one file |

## Publishing

Every push runs all tests. Pushes to `main` then publish to GitHub Pages:

- Game: https://il55.github.io/boulder_dash/
- Game as one file to download and send: https://il55.github.io/boulder_dash/boulder-dash.html
- Connection test: https://il55.github.io/boulder_dash/connection-test.html
