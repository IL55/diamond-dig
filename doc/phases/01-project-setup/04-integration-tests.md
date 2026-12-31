# 04: Integration tests

**Depends on:** [01](01-scaffold.md), [03](03-connection-test.md)

## Goal

Test the real pages in a browser, not only the rules.

## Scope

- Playwright, using the installed Chrome
- Game page: loads without errors and draws the cave
- Connection test page: two pages connect with copied codes and exchange a message

## Acceptance criteria

- [x] `npm run test:integration` starts the dev server and passes
- [x] The unit tests still run separately with `npm test`
