# Code Summary: AI-Assisted Workflow Lessons

## Files created or modified

- `docs/notes/2026-11-24-ai-workflow-lesson-plan.md` (new): the lesson plan and the decision log of each batch.
- `jira.md`: E58, QUIZ-828 to QUIZ-842. QUIZ-828 to QUIZ-840 and E58 are done. QUIZ-841 and QUIZ-842 stay open.
- `NOW.md`: points at QUIZ-141.
- `domain/src/lessons/ai_workflow.ts` (new): 35 lessons in 12 batch sections.
- `domain/src/lessons/index.ts`, `groups.ts`, `boss-fight.ts`: the area opening and the five groups.
- `domain/tests/lessons.test.ts`, `server/tests/role-track.test.js`, the frontend lesson-steps snapshot: literals for 35 lessons.
- `server/src/domain/dist/`: rebuilt output.

## Key decisions

- QUIZ-828 landed on `more-lessons-available`. QUIZ-829 to QUIZ-839 ran in parallel worktrees and merged in plan order with real merge commits.
- Every batch second read found small overclaims. The user approved all the fixes.
- Lesson 22 links to the vibe-coding lesson `cannot-read-cannot-check`, because the plan overlap link wins (QUIZ-760-3).
- Some suggested badges had more than 8 words. The authors shortened them and logged each choice in the plan note.

## Test coverage

- `npm test`: all unit suites and 46 end-to-end tests passed, 1 skipped.
- Domain build passed. `claims-without-lesson.mjs ai_workflow` prints 0.
- `npm run lint:domain`: no errors.
- Domain line coverage: 97.78 percent, against the 97.72 percent baseline.
- 308 step pages draw at 1280 px and 375 px with no sideways scroll. Game pages were measured before an answer only.

## Tests not executed

- None.

## Deviations from the plan

- The whole-area read found one overclaim on row `-16`. Commit `94ce0b37` fixes it.
- `role-track.test.js` failed under load in some batch runs and passed alone. It is filed as QUIZ-842.
