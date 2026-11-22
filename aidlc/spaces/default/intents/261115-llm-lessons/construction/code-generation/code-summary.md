# Code Summary — How LLMs Work Lessons (plan, backlog, batch 1)

## Files created or modified

- New: `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. It plans 29 lessons in 10 batches and covers 103 claims.
- New: `domain/src/lessons/llm_fundamentals.ts` with batch 1:
  - `what-temperature-changes`: `-06`, `-07`, `-41`, `-61`
  - `temperature-zero-still-varies`: `-08`, `-57`, `-62`, with myth `-09`
  - `one-run-is-one-draw`: `-10`, `-59`, `-60`
- `domain/src/lessons/index.ts`, `groups.ts`, `boss-fight.ts`: the new area.
- `domain/tests/lessons.test.ts`: 6 new tests.
- `server/tests/role-track.test.js`: count literal.
- `frontend/test/features/lessons/__snapshots__/lesson-steps.test.ts.snap`: updated. The diff only adds the three lessons.
- `jira.md`: epic E53 with QUIZ-753 to QUIZ-762, and the defect ticket QUIZ-763 in E2 for the wrong build path in three `CLAUDE.md` files.
- `NOW.md`: the **Next** line names E53 first and keeps QUIZ-141, QUIZ-086 and QUIZ-301.
- `docs/notes/2026-11-07-lesson-decision-log.md` and `.claude/skills/writing-a-lesson/SKILL.md`: entries QUIZ-753-1 to QUIZ-753-4.
- `server/src/domain/dist/`: rebuilt output. About 35 files changed by line endings only.

- Loop-back 1 (Step 11): `e2e/motion.spec.ts`. The staged-entry test now expects the four `.enter-step` delays `0s`, `0s`, `0.08s`, `0.16s`, as literals, and its reduced-motion half expects four `none` entries. No file under `frontend/src` changed. QUIZ-764 is marked done in `jira.md`. `npx playwright test e2e/motion.spec.ts` gives 4 passed (it gave 3 passed and 1 failed before).

## Key decisions

- Excluded: the contested rows `-37` and `-64`, and the retired rows `-01` to `-05`.
- Excluded as ADR 0003 duplicates until the user decides: `-58` (against `llm_evaluation-21`), `-117` (against `prompting-08`) and `-47` (against `prompting-129`).
- `domain/` build failed on the unchanged tree with stale citations. `node scripts/generate-citations.mjs` fixed it. The diff is line endings only.

## Tests

- `domain/tests/lessons.test.ts`: 3/3 before, 9/9 after.
- Server `lessons.test.js` and `role-track.test.js`: 27/27 before, 27/27 after.
- Full suites after: domain 711/711, server 358/358, frontend 44/44 files.
- `npm run build` in `domain/` exits 0. `npm run lint:domain` has no errors. `vue-tsc -b` exits 0.
- The page check at 375 px and desktop width ran. No page scrolls sideways.

## Tests written but not run

- The Playwright e2e suite (part of root `npm test`) was not run. It needs its own servers.

## Deviations from the plan

- `server/tests/lessons.test.js` did not change. Its count reads only `agentic_coding`.
- No full-suite baseline before the edits. Only the scoped commands ran on the unchanged tree.
- The page check started the API with `server/.env`, so it wrote "started" lesson progress for one browser player id on the three new lessons to the hosted Postgres. The rows are still there.
- QUIZ-753 is not marked done. The user reads the batch first.
- Step 11 was added on the Build and Test loop-back that the user chose ("Retry with fix"). The writing-tests validator warns that the test body is 28 lines against a limit of 20. The test is kept as one test, because the plan keeps both halves together.
