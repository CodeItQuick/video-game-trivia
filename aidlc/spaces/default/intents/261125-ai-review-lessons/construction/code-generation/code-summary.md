# Code Summary: Reviewing AI-Generated Code Lessons

## Files created or modified

- `docs/notes/2026-11-25-ai-code-review-lesson-plan.md` (new): the lesson plan and the decision log of each batch.
- `jira.md`: E59, QUIZ-844 to QUIZ-856, and QUIZ-857 (a `game.test.ts` flake found at the QUIZ-846 merge). QUIZ-856 also records the `-16` and `-25` study mismatch. No ticket is marked done yet.
- `domain/src/lessons/ai_code_review.ts` (new): 35 lessons in 12 batch sections.
- `domain/src/lessons/index.ts`, `groups.ts`, `boss-fight.ts`: the area opening and the six groups.
- `domain/tests/lessons.test.ts`, `server/tests/role-track.test.js`, the frontend lesson-steps snapshot: literals for 35 lessons.
- `server/src/domain/dist/`: rebuilt output.

## Key decisions

- QUIZ-844 landed on `more-lessons-available`. QUIZ-845 to QUIZ-855 ran in parallel worktrees and merged in plan order with real merge commits.
- Each batch passed its second fresh read. Every first read found overclaims, and the writer fixed each one in a commit of its own.
- The merges used `.aidlc-engine/merge-batch.mjs`, because all 11 merges conflicted in the same seven files.
- Lesson 9 links to `checking-its-own-work`, and lesson 15 links to `cannot-read-cannot-check`, because the plan Overlap links win.

## Test coverage

- `npm test`: domain 984, server 358, frontend 1391 and 46 end-to-end tests passed.
- Domain build passed. `claims-without-lesson.mjs ai_code_review` prints 0.
- `npm run lint:domain`: no errors.
- Domain line coverage: 97.87 percent, against the 97.81 percent baseline.
- 672 step pages (336 at each width) draw at 1280 px and 375 px with no sideways scroll. `.aidlc-engine/width-check.cjs` ran on its own API and Vite servers. Game pages were measured before an answer only.

## Tests not executed

- None.

## Deviations from the plan

- The whole-area read found 5 problems. Commit `b3e6d7c4` fixes four of them in ten strings. The fifth is a ledger defect and goes to QUIZ-856.
- `game.test.ts` failed twice in full domain runs and passed alone. It is filed as QUIZ-857.
- The optional wording changes for QUIZ-849 and QUIZ-853 were not applied. Each batch already passed its second read.
- `adversarial-pr-review` hunted the non-lesson diff (106 lines, one chunk) and found no defect. The lessons, the dist output, the snapshot, the docs and `jira.md` are outside its scope.
