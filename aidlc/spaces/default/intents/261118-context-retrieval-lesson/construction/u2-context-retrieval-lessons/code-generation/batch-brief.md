# Batch brief: E54 parallel batches (QUIZ-767 to QUIZ-778)

This is Step 5 of the approved plan
`aidlc/spaces/default/intents/261118-context-retrieval-lesson/construction/u2-context-retrieval-lessons/code-generation/code-generation-plan.md`.
The conductor runs the fresh agent read and the merge (Step 6). You write one batch.

## Setup in your worktree

1. Rename your branch: `git branch -m quiz-<n>-context-retrieval`.
2. Check that your base holds commit `b765c4aa` (`git log --oneline -5`). If it does not, run `git merge --ff-only aws-dlc-workflow`. If that fails, stop and report.
3. If `domain/node_modules`, `server/node_modules` or `frontend/node_modules` is missing, run `npm ci` in that folder. This install is part of the plan.

## Write the batch

- Load the skills `writing-a-lesson` and `writing-tests`, and follow `writing-a-lesson` from step 1 to step 9 for your lessons of `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` (the lesson table names the claims, the myth and the games). The ledger is `docs/research/practice/context_retrieval.md`. Batch 1 (`what-retrieval-buys`, `fewer-made-up-answers-not-none`, `when-retrieval-makes-it-worse` in `domain/src/lessons/context_retrieval.ts`) is the shape to copy.
- Skip skill step 8 (the user's read) and the page look at 1280 px and 375 px: the conductor runs both for the whole epic.

## What the reads of batch 1 found: do not repeat it

The first read found 3 overclaims, and the second read found 1 more. Each one was in a short string, not in the finding text:

1. **Short strings keep the whole boundary.** Every `alt` text, table cell, badge, check answer, guess reveal, boss-fight item and ship-it item states no more than the finding text. Keep each modal ("can"), each "tested" or "in one study", the task or benchmark ("pre-operative questions", "on an Arabic benchmark", "on knowledge-intensive tasks"), the model and the year. "Every model lost accuracy" in place of "Every model tested lost accuracy" is an overclaim.
2. **A result goes to the models that the row gives it to.** If a row has two studies or two model sets, do not give one study's result to the other set.
3. **A headline figure belongs to the row**, not to each study of the row ("up to 12.6 percent ... in two studies" gives the figure to both).
4. **A myth uses only its own row's words.** Never put a figure or a finding from another row into a myth.
5. **Leave out a pair of values whose two sides the boundary does not name.**
6. **A badge holds at most 8 words** (`MAX_BADGE_WORDS`).
7. **A row that names no model:** say that the row does not name it. Where a row gives no year, give the year that the source was published only if the ledger states it.
8. Before you commit, read each short string of your batch against its row once more.

## Files you may change

- `domain/src/lessons/context_retrieval.ts`: only your own slot. Replace the line `export const quiz<n>Lessons: readonly Lesson[] = [];` under the `// ---- QUIZ-<n>` header with your lessons and the filled array. Do not touch another slot.
- `domain/src/lessons/groups.ts`: add each lesson id on its own line right after the `// QUIZ-<n>` line of its group, in plan order. Do not touch other lines.
- `domain/tests/lessons.test.ts` and `server/tests/role-track.test.js`: update the literals so that your branch passes (the ordered id list, the context_retrieval id list, the boss counts and the per-branch count). These lines will conflict at the merge, and the conductor resolves them.
- `frontend/test/features/lessons/__snapshots__/lesson-steps.test.ts.snap`: only if the lesson-steps test fails on your new lessons. Update it with `-u` and check that the diff only adds.
- `server/src/domain/dist/`: only through `npm --prefix domain run build`.
- `seeLessonId`: link only to a lesson in your own batch or in batch 1. Do not edit another batch's lesson. The conductor adds the links between batches at the close.

Do not edit `jira.md`, `NOW.md`, the ledger, the plan note or the AI-DLC plan file. Put any decision-log entry (the kind the plan note asks for) and any `writing-a-lesson` gap in your report. The conductor writes them.

## Checks (run once each, at most one fix cycle each)

1. `npm --prefix domain test -- --run tests/lessons.test.ts`
2. `npm --prefix server test -- --run tests/role-track.test.js`
3. `npm --prefix frontend test -- --run test/features/lessons`
4. `npm --prefix domain run build`
5. `npm run lint:domain`
6. `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs context_retrieval`: no claim of your batch is listed.

Do not run the root `npm test` or Playwright: the e2e suite runs on `aws-dlc-workflow` after the merge.

## Commit

Commit once, with the commit line of your ticket in `jira.md` (`grep -n "^### QUIZ-<n>" jira.md`, then read its `**Commit:**` line). Stage only the files you changed, never `git add -A`. Include the rebuilt dist files. End the message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Never push.

## Report

Return: the branch name and the worktree path; the commit hash; each lesson id with its claims and myth; the result of each check (quote any failure); any claim that you moved between lessons, with the reason; the decision-log entries; the `writing-a-lesson` gaps; and the ledger rows that you were unsure of.
