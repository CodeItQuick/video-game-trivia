# Code Summary: u1-lesson-plan

## Files Created or Modified

- `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` (new, 256 lines). It lists 37 lessons in six groups: Grounding in Sources 7, Search & Ranking 7, Chunking & Document Preparation 6, Context Selection 6, Long Context & Placement 6, Code & Repository Context 5. Each lesson has an id, a title, a group, an order, its claims, one myth and its games. The note also holds the batch table, the area-opening steps, the overlap links to other areas, the rows that name no model, the risks and an empty decision log.
- `jira.md` (487 lines appended). E54 Context & Retrieval Lessons, with 13 tickets QUIZ-766 to QUIZ-778, appended after E53 and in the summary table.
- `NOW.md` (one line changed). **Next** names E54 and says that the person approves the plan note before QUIZ-766.

Commits on `aws-dlc-workflow`, not pushed:

- `b76999ff` `. d Add the Context & Retrieval lesson plan`
- `07356517` `. d File E54 Context & Retrieval Lessons and point NOW.md at it`
- `c7e7f013` `. d Add the E54 close and batch rules to its tickets`. This is the review-01 repair. The E54 header now names the dist rebuild after each merge, the second read after a fix, and the epic close. QUIZ-778 carries the close in its acceptance criteria: the pass test, `adversarial-pr-review`, the done marks with `NOW.md`, and the one report. QUIZ-774 says "retrieve-less" in place of "corpus".

## Key Decisions

- QUIZ-766 holds lessons 1 to 3 and the area opening. Every later ticket depends on QUIZ-766 only, and names its worktree branch `quiz-<n>-context-retrieval`.
- QUIZ-777 and QUIZ-778 hold 2 lessons each, so that no ticket holds 1.
- Four lessons (11, 12, 14 and 28) hold two claims. Each pair keys 3 or more questions, so each lesson can carry a boss fight.
- Each of the 21 folklore rows is the myth of exactly one lesson. `-53`, `-87`, `-116`, `-54`, `-145` and `-146` are in no lesson.

## Checks Run

| Check | Result |
|-------|--------|
| Plan ids against `claims-without-lesson.mjs context_retrieval` | 119 plan ids, 119 unique, no difference from the 119 the script lists |
| `validate-backlog.mjs` | Exit 0, "Backlog is internally consistent." |
| `npm test`: domain, server, frontend | Passed (frontend: 44 files, 1183 tests) |
| `npm test`: e2e | **Failed before any test ran:** "Error: http://localhost:3000/api/ is already used, make sure that nothing is running on the port/url or set reuseExistingServer:true in config.webServer." Process 19016 already listens on port 3000. |
| `npm --prefix domain run build` | Exit 0. `server/src/domain/dist` did not change. |
| `npm run lint:domain` | Exit 0 |

## Tests Written but Not Executed

None written: U1 adds no source code. The Playwright e2e suite did not run, because another process holds port 3000. U1 changes no code that the e2e suite reaches.

## Deviations From the Plan

- The plan holds 37 lessons in 13 tickets. The requirements assumed about 34 lessons in about 12 tickets.
- The games column and the list of rows that name no model come from one read. The note flags both for each batch to read again.
- Two overlap links (`what-agent-memory-keeps`, `how-teams-evaluate-today`) come from the lesson titles only.
- The `d` commit for the backlog touches 488 lines and keeps `.`, because the 8-line rule covers `F`, `B` and `C` commits only.
