# Test Results: Vibe Coding Lessons

Run on 2026-11-22 on `more-lessons-available`, at `33e08210`.

| Suite | Command | Result |
|---|---|---|
| Domain | `npm test` (Vitest) | 815 passed |
| Server | `npm test` (Vitest) | 358 passed |
| Frontend | `npm test` (Vitest, jsdom) | 1246 passed |
| End to end | `npx playwright test` (Chromium) | 46 passed |
| Lesson check | `check-lessons.mjs` | exit 0 |
| Claims without a lesson | `claims-without-lesson.mjs vibe_coding` | 0 |
| Type check | `npx tsc` in `domain/` | exit 0 |
| Lint | `npm run lint:domain` | no errors |
| Coverage | domain line coverage | 97.56 percent, baseline 97.5 percent |

## Flaky test

The first full run had one end-to-end failure in `e2e/role-track.spec.ts`,
"<branch> reaches its own results screen". A rerun of `e2e/role-track` passed
28 of 28, and a second full run passed 46 of 46. The flake predates E55. It is
filed as QUIZ-796.

## Page check

All 26 lessons drew every step page at 1280 px and 375 px with no sideways
scroll: 478 step pages in the in-app Chromium browser.
