# Unit Test Instructions: Agent Specs & Planning Lessons

## Test Framework

Vitest in `domain/` and `server/`. The domain build (`npm --prefix domain run build`) also runs `scripts/check-lessons.mjs`, which checks the structure, the word count and the claims of every lesson. No new test file and no new configuration: the area opening and each batch update the literals of the existing suites. The plan note and the backlog are checked by `validate-backlog.mjs` and by the claims script.

## How to Run This Work's Tests

1. The lesson suite in the domain package:

   ```
   npm --prefix domain test -- --run tests/lessons.test.ts
   ```

2. The per-branch lesson count in the server package:

   ```
   npm --prefix server test -- --run tests/role-track.test.js
   ```

3. The lesson checks in the domain build:

   ```
   npm --prefix domain run build
   ```

   If the build reports the citations file as stale after a Windows checkout (QUIZ-548), run `node scripts/generate-citations.mjs` from the root, then build again.

4. The claims that still have no lesson:

   ```
   node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs agent_specs
   ```

   Pass before the first batch: it lists 111 claims. Pass after a batch: no claim of that batch is listed. Pass at the epic close: it prints 0.

5. The backlog check, after each `jira.md` change:

   ```
   node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs
   ```

   Pass: "Backlog is internally consistent."

All five commands run before the first batch (Step 1 of the plan), so the runner is ready before the first test step.

## Expected Coverage Targets

The team has no fixed line floor. Line coverage of `npm --prefix domain run coverage` must not go down from the baseline that Step 1 records. Build and Test checks it on the full suite.

## Mocking and Stubbing

None. The tests read the real lesson data.

## Test Data

The ledger `docs/research/practice/agent_specs.md` and the bank `domain/src/agent_specs_questions/` are read, not changed. The literals in `domain/tests/lessons.test.ts` (the ordered id list, the per-area block, the group titles and the boss counts) and the per-branch count in `server/tests/role-track.test.js` are expected values, written as literals.
