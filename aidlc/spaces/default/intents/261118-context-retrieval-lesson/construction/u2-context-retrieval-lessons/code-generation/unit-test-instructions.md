# Unit Test Instructions: u2-context-retrieval-lessons

## Test Framework

Vitest in `domain/` and `server/`. The domain build (`npm --prefix domain run build`) also runs `scripts/check-lessons.mjs`, which checks the structure, the word count and the claims of every lesson. No new test file and no new configuration: each batch updates the literals of the existing suites.

## How to Run This Unit's Tests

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

4. The claims that still have no lesson:

   ```
   node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs context_retrieval
   ```

   Pass after a batch: no claim of that batch is listed. Pass at the epic close: it prints 0.

All four commands run before the first batch (Step 1 of the plan), so the runner is ready before the first test step.

## Expected Coverage Targets

The team has no fixed line floor. Line coverage of `npm --prefix domain run coverage` must not go down from the baseline that Step 1 records. Build and Test checks it on the full suite.

## Mocking and Stubbing

None. The tests read the real lesson data.

## Test Data

The ledger `docs/research/practice/context_retrieval.md` and the bank `domain/src/context_retrieval_questions/` are read, not changed. The literals in `domain/tests/lessons.test.ts` (the ordered id list, the per-area block, the group titles and the boss counts) and the per-branch count in `server/tests/role-track.test.js` are expected values, written as literals.
