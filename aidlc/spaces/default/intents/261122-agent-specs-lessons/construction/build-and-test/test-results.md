# Test Results: Agent Specs & Planning Lessons

Run on 2026-11-22 on `more-lessons-available`, at `57766fc9` and later.

| Suite | Command | Result |
|---|---|---|
| Domain | `npm test` (Vitest) | 856 passed |
| Server | `npm test` (Vitest) | 358 passed |
| Frontend | `npm test` (Vitest, jsdom) | 1281 passed |
| End to end | `npx playwright test` (Chromium) | 46 passed |
| Domain build | `npm run build` in `domain/` (citations check, `tsc`, `check-lessons.mjs`) | exit 0 |
| Claims without a lesson | `claims-without-lesson.mjs agent_specs` | 0 |
| Lint | `npm run lint:domain` | exit 0 |
| Coverage | `npm --prefix domain run coverage` | 97.63 percent line coverage, baseline 97.56 percent |

## Timeout under load

An earlier full run, with two read agents active, failed one test:
`domain/tests/lesson-check.test.ts` "the shipped lessons > have no problems"
took 9303 ms against the 5000 ms limit. The same test passed alone in
3350 ms. An earlier coverage run failed the same test and
`folklore-questioner.test.ts` the same way. Both later runs above passed with
no other load. The timeout is filed as QUIZ-810.

## Page check

All 35 lessons drew every step page at 1280 px and 375 px with no sideways
scroll and no load error: 634 step pages in the in-app Chromium browser.
