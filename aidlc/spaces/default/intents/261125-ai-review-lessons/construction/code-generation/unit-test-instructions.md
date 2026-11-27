# Unit Test Instructions: Reviewing AI-Generated Code Lessons

## Test Framework

Vitest in `domain/`, `server/` and `frontend/`. The domain build (`npm --prefix domain run build`) also runs `scripts/check-lessons.mjs`, which checks the structure, the word count and the claims of every lesson. No new test file and no new configuration: the area opening and each batch update the literals of the existing suites and the frontend lesson-steps snapshot. The plan note and the backlog are checked by `validate-backlog.mjs` and by the claims script.

## How to Run This Work's Tests

1. The lesson suites in the domain package:

   ```
   npm --prefix domain test -- --run tests/lessons.test.ts tests/lesson-check.test.ts --testTimeout=60000
   ```

   The long timeout keeps `lesson-check.test.ts` green while parallel batch agents load the machine (QUIZ-810).

2. The per-branch lesson count in the server package:

   ```
   npm --prefix server test -- --run tests/role-track.test.js
   ```

3. The lesson steps in the frontend package:

   ```
   cd frontend && npx vitest run --environment jsdom test/features/lessons
   ```

   A batch adds keys to the lesson-steps snapshot. Pass: the snapshot diff removes no line.

4. The lesson checks in the domain build:

   ```
   npm --prefix domain run build
   ```

5. The claims that still have no lesson:

   ```
   node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs ai_code_review
   ```

   Pass before the first batch: it lists 97 claims. Pass after a batch: no claim of that batch is listed. Pass at the epic close: it prints 0.

6. The backlog check, after each `jira.md` change:

   ```
   node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs
   ```

   Pass: "Backlog is internally consistent."

All six commands run before the first batch (Step 1 of the plan), so the runner is ready before the first test step.

## Expected Coverage Targets

The team has no fixed line floor. Line coverage of `npm --prefix domain run coverage` must not go down from the baseline that Step 1 records. Build and Test checks it on the full suite.

## Mocking and Stubbing

None. The tests read the real lesson data.

## Test Data

The ledger `docs/research/practice/ai_code_review.md` and the bank `domain/src/ai_code_review_questions/` are read, not changed, except the Open gaps counts by their own ticket. The literals in `domain/tests/lessons.test.ts` (the ordered id list, the reading-order row, the per-area block, the group titles and the boss counts) and the per-branch count in `server/tests/role-track.test.js` are expected values, written as literals.
