# Code Summary: Agent Specs & Planning Lessons

## What was built

- The plan note `docs/notes/2026-11-22-agent-specs-lesson-plan.md`: 35 lessons
  in 6 groups and 12 batches, with each of the 111 listed claims in one lesson
  and each of the 14 folklore rows the myth of one lesson. (FR1)
- The E56 epic and tickets QUIZ-797 to QUIZ-809 in `jira.md`, with QUIZ-810
  filed for a defect found on the way. (FR2)
- The `agent_specs` lesson area: `domain/src/lessons/agent_specs.ts` with one
  marked section a batch, wired in `index.ts`, `groups.ts` and `boss-fight.ts`.
  (FR3)
- 35 lessons, each in the build order, with findings, an `order`, a boss fight
  and two or more picked games. (FR4)

## How it was built

- QUIZ-797 opened the area on `more-lessons-available`. QUIZ-798 to QUIZ-808
  ran in parallel worktrees on `quiz-<n>-agent-specs`, and each merged with a
  real `! m` merge commit. (FR5.1, FR5.2)
- Each batch got a fresh agent read against its ledger rows, with one fix
  round. No batch reached the stop rule. (FR4.2, FR5.4)
- The merges resolved the conflicts with a script: the base file of each
  side, plus the new section of the batch. The script also added the links
  that cross a batch. Lessons 3 and 15 keep the Overlap links of the plan.
- A whole-area read found 16 overclaims, fixed in `e9a58d5f` and `b29748cd`.
  The read of those fixes found 3 more. The user approved the fixes, which
  are in `adf29122`. (FR4.2)
- QUIZ-809 dated the stale counts in the ledger research log, in `d6fb17b5`.

## Checks

- `claims-without-lesson.mjs agent_specs` prints 0. (FR4.5)
- `npm test` passes: domain 856, server 358, frontend 1281, e2e 46. (NFR3)
- `npm run build` in `domain/` exits 0.
- `npm run lint:domain` exits 0.
- The coverage run stopped on two test timeouts under load, so this stage has
  no line coverage figure to set against the 97.56 percent baseline. QUIZ-810
  holds the timeout.
- `adversarial-pr-review` ran on `60c96d54..HEAD`. One hunter read the wiring
  and the test literals (100 changed lines) and proposed no finding. The
  lesson data, the dist output, the snapshot, `jira.md` and the notes were out
  of its scope. (FR6.1)

## Page check

All 35 lessons drew every step page at 1280 px and at 375 px with no sideways
scroll and no load error: 634 step pages in all.

## Close

The user read the lessons on 2026-11-22. `cd4df452` marks QUIZ-797 to
QUIZ-808 and E56 done and updates `NOW.md`. (FR6.2, FR6.3)
