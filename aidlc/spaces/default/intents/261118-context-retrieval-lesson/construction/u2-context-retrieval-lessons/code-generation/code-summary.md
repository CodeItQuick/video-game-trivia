# Code Summary: u2-context-retrieval-lessons

## Files Created or Modified

- `domain/src/lessons/context_retrieval.ts` (new). 37 lessons in 13 slots, QUIZ-766 to QUIZ-778. Every lesson has a boss fight and a `seeLessonId`.
- `domain/src/lessons/index.ts`, `groups.ts` and `boss-fight.ts`. These files open the area. The six groups hold 7, 7, 6, 6, 6 and 5 lessons.
- `domain/tests/lessons.test.ts` and `server/tests/role-track.test.js`. The literals pin the 37 ids, 37 boss fights of 5 questions, the six group titles and a branch count of 37.
- `frontend/test/features/lessons/__snapshots__/lesson-steps.test.ts.snap`. The snapshot only adds lines.
- `server/src/domain/dist/`. The output is rebuilt after each merge.
- `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. It holds decision-log entries QUIZ-766-1 to QUIZ-778-5 and E54-1.
- `.claude/skills/writing-a-lesson/SKILL.md`. It has seven new rules from the batches.
- `.claude/launch.json`. It has a `server-memory` entry that starts the API without `server/.env`.
- `jira.md`. The file marks QUIZ-766 to QUIZ-778 and E54 done, and it files QUIZ-780, QUIZ-781 and QUIZ-782.
- `NOW.md`. E54 moves from **Next** to the finished epics.

The work is on `aws-dlc-workflow`. QUIZ-766 landed as a direct commit (`971a86ca`), and 12 batch merges (`! m`) and the close commits follow it. Nothing is pushed.

## Key Decisions

- Each later batch ran in its own worktree and merged with a real merge commit. Each merge resolved the test literals and the snapshot, and then rebuilt the dist.
- Batches could link only inside their own slot. The close added 9 links between batches (`68ca9aea`).
- QUIZ-766 failed both of its reads: 3 overclaims, then 1 more. Under FR5.3 the work stopped, and the person chose one more fix with no third read.
- 6 of 12 parallel batches failed their first fresh read (QUIZ-767, 768, 769, 770, 773 and 775). Each second read found no overclaim and left only minor findings. One more fix closed them, and that fix is the "Fix the second-read findings" commit. The other 6 batches passed their first read, and one fix closed their minor findings.
- The epic close read the strings that changed after the batch reads. It found one overclaim in a `notCovered` sentence. After one fix, a second read passed.

## Checks Run

| Check | Result |
|-------|--------|
| `npm test`, domain | 779 passed |
| `npm test`, server | 358 passed |
| `npm test`, frontend | 1220 passed |
| `npm test`, e2e | 45 passed and 1 failed. The failure was `accessibility.spec.ts` "the background is inert while it is open", a `waitForNextQuestion` timeout. The spec passed 27 of 27 runs on a rerun. QUIZ-109 already covers this. |
| First full run | Failed. `lesson-check.test.ts` found 2 check statements over 20 words. They were fixed in `5f0ddb3e`. |
| `npm --prefix domain run build` | Exit 0. "context_retrieval: 0 claims have no lesson". |
| `npm run lint:domain` | 0 errors |
| Domain line coverage | 97.5%, against a baseline of 97.4% |
| Page check at 1280 and 375 px | 664 pages. No page scrolls sideways, and the console shows no errors. |
| `adversarial-pr-review` | 1 chunk was hunted, and 1 finding survived refutation. It is minor and filed as QUIZ-782. |
| `validate-backlog.mjs` | "Backlog is internally consistent." |

## Deviations From the Plan

- Plan Step 7 asks for a fresh read of the whole area at the close. The batch reads covered all 37 lessons. The close read covered only the strings that changed after those reads: the 9 links, one `notCovered` sentence and two check statements.
- Lesson 21 dropped its `-136` gap guesser round, because of the thousands-comma defect, QUIZ-780.
- Two lesson titles changed: "Near misses hurt more" and "Fewer tokens can mean better answers". The lesson ids did not change.
- The batch merge script did not run `lesson-check.test.ts`, so the two long statements reached `aws-dlc-workflow`. The full run before the close found them.
- The close commit `79b7eb53` used `sed -E` with `\|`, which `sed -E` reads as alternation. It changed 13 prose lines in `jira.md` from "No" to "Yes". The repair commit reverts those lines.
