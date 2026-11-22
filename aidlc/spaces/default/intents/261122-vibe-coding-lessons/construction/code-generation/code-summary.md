# Code Summary: Vibe Coding Lessons

## What was built

- The plan note `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`: 26 lessons
  in 5 groups and 9 batches, with each of the 84 listed claims in one lesson
  and each folklore row the myth of one lesson. (FR1)
- The E55 epic and tickets QUIZ-783 to QUIZ-791 in `jira.md`, with QUIZ-792
  and QUIZ-793 filed for defects found on the way. (FR2)
- The `vibe_coding` lesson area: `domain/src/lessons/vibe_coding.ts` with one
  marked section a batch, wired in `index.ts`, `groups.ts` and `boss-fight.ts`.
  (FR3)
- 26 lessons, each in the build order, with findings, an `order`, a boss fight
  and two or more picked games. (FR4)

## How it was built

- QUIZ-783 opened the area on `more-lessons-available`. QUIZ-784 to QUIZ-791
  ran in parallel worktrees on `quiz-<n>-vibe-coding`, and each merged with a
  real `! m` merge commit. (FR5.1, FR5.2)
- Each batch got a fresh agent read against its ledger rows. Seven of eight
  later batches failed the first read on short strings, and each passed the
  second read after one fix round. No batch reached the stop rule. (FR4.2,
  FR5.4)
- A fresh read of the whole area found two slips in lesson 18 and several
  minor ones. All are fixed in `be7f0f10`. (FR4.2)
- The conductor added the eight links that cross a batch, and lesson 16 links
  to the plan Overlap lesson `checking-its-own-work`.

## Checks

- `claims-without-lesson.mjs vibe_coding` prints 0. (FR4.5)
- `npm test` passes: domain 815, server 358, frontend 1246, e2e 46. (NFR3)
- `npx tsc` and `check-lessons.mjs` exit 0. `npm run build` in `domain/` still
  stops on the stale-citations check (QUIZ-548, CRLF), which predates E55.
- `npm run lint:domain` reports no errors.
- Domain line coverage is 97.56 percent, against a baseline of 97.5 percent.

- `adversarial-pr-review` ran on `d59f4fc8..HEAD`. One hunter read the
  wiring and the test literals (93 changed lines), and no finding survived.
  The lesson data, the dist output, the snapshot, `jira.md` and the notes were
  out of its scope. (FR6.1)

## Not done in this stage

- The user read of the lessons, and the close of the tickets and E55 (FR6.2,
  FR6.3).

## Page check

All 26 lessons drew every step page at 1280 px and at 375 px with no sideways
scroll: 478 step pages in all. The 28 guess rounds now use the `%` unit, so
none shows "50percent" (QUIZ-794 holds the 14 Context & Retrieval rounds).
