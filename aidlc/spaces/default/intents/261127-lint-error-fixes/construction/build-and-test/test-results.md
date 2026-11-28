# Test Results: E60 Lint Error Fixes

Run on 2026-11-28 at `78b7bfa4` on `more-lessons-available`.

## Build

| Command | Exit | Result |
|---|---|---|
| `npm run build` in `domain/` | 0 | Citations up to date, `tsc` clean, 0 claims with no lesson |
| `npm run build` in `frontend/` | 0 | Built. Chunk-size advice only |
| `npm run check:citations` | 0 | 7937 questions cited, generated files up to date |

The builds left `server/src/domain/dist` and `server/public` unchanged.

## Lint

| Command | Exit | Errors | Warnings |
|---|---|---|---|
| `npm run lint:domain` | 0 | 0 | 11 |
| `npm run lint:server` | 0 | 0 | 5 |
| `npm run lint:frontend` | 0 | 0 | 5 |

## Tests

Root `npm test`, exit 0:

| Suite | Files | Tests | Failed |
|---|---|---|---|
| domain (Vitest, Node) | 43 | 988 | 0 |
| server (Vitest, Node) | 22 | 358 | 0 |
| frontend (Vitest, jsdom) | 44 | 1391 | 0 |
| e2e (Playwright, Chromium) | — | 46 | 0 |

## Coverage

| Package | Command | Exit | Lines | Baseline |
|---|---|---|---|---|
| domain | `npm run coverage` | 1 | not printed | 97.87% |
| domain | `npx vitest run --coverage --coverage.reportOnFailure` | 1 | 97.93% | 97.87% |
| server | `npm run coverage` | 0 | 88.16% | 88.33% |
| frontend | `npm run coverage` | 0 | 94.67% | 94.67% |

## Failure details

- `domain/tests/lesson-check.test.ts:435`, "the shipped lessons > have no problems": `Error: Test timed out in 5000ms.` It failed in two of two coverage runs and passed in `npm test`. This is the open flake QUIZ-810. E60 did not cause it, and E60 does not fix it.
- Server line coverage is 0.17 points below the baseline. The person accepted this as QUIZ-877 at Code Generation. A clean worktree reads 88.38%.
