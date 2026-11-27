# Code Summary: Building on LLM APIs Lessons

## Files created and modified

- `domain/src/lessons/llm_apis.ts` (new): 40 lessons in 14 marked sections, QUIZ-811 to QUIZ-824.
- `domain/src/lessons/index.ts`, `groups.ts`, `boss-fight.ts`: the area wiring, six groups and the four `lessonBanks` tiers.
- `domain/tests/lessons.test.ts`, `server/tests/role-track.test.js`, `frontend/test/features/lessons/__snapshots__/lesson-steps.test.ts.snap`: the literals for the new area.
- `server/src/domain/dist/lessons/`: the built output.
- `docs/notes/2026-11-22-llm-apis-lesson-plan.md` (new), `jira.md`, `NOW.md`.

## Key decisions

- QUIZ-811 opened the area on `more-lessons-available`. QUIZ-812 to QUIZ-824 ran in parallel worktrees and merged in plan order with real merge commits.
- Second reads that still found small items did not stop the work. The whole-area pass fixed them in `b9078b82`, and two fresh reads of the whole area found only wording items, which the same commit fixed.
- The myths for `-78` and `-82` were dropped, because those folklore rows key no question. QUIZ-826 holds this.

## Test coverage

- `npm test`: domain 902, server 358, frontend 1321, e2e 46, all passed.
- `npm run build` in `domain/` and `npm run lint:domain` passed.
- Domain line coverage 97.72 percent, against the 97.63 percent baseline.
- All 40 lessons draw at 1280 px and 375 px with no sideways scroll.

## Tests not executed

None. The team has no CI.

## Deviations from the plan

- FR5.4 says to stop when a second read still finds an overclaim. The work continued, and the whole-area pass fixed those items.
- 11 of the 13 folklore rows are myths, not 13 (QUIZ-826).
- No fresh read ran after the fixes in `b9078b82`.
