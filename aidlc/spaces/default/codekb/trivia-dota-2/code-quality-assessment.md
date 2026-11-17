# Code Quality Assessment

## Tests

- Domain: `domain/tests/lessons.test.ts`, `lesson-check.test.ts`, `lesson-view.test.ts`, `boss-fight.test.ts` (Vitest). Not opened beyond the count literals.
- Server: `server/tests/lessons.test.js`, `server/tests/role-track.test.js`. These hold per-area lesson counts that each new batch changes.
- Coverage and mutation scripts exist in each package. No tests ran in this scan.

## Build gate

`domain` `npm run build` runs `generate-citations.mjs --check`, `tsc`, then `check-lessons.mjs`. The check is the main quality gate for lessons. See `component-inventory.md`, "Lesson Check", for its rules.

## Lint and CI

ESLint in `domain/`. No CI: QUIZ-044 was skipped by decision (NOW.md).

## Documentation

Dense doc comments with ticket ids. The writing-a-lesson skill, the design note `docs/notes/2026-11-07-lesson-format.md`, the decision log `docs/notes/2026-11-07-lesson-decision-log.md` and the ordering note `docs/notes/2026-11-13-comeau-lesson-ordering.md` hold the authoring rules. `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md` is the newest plan example.

## Technical debt and risks for this intent

- The check accepts a `contested` claim in `claimIds`. `llm_fundamentals` has 2 contested rows. A lesson can teach them as fact and pass the build.
- No script finds lesson text that states more than its ledger row. The skill's step 5 is a manual read, and two earlier reviews found 4 and 13 such sentences.
- `frontend/src/features/lessons/lesson-types.ts` is a hand copy of the domain types.
- The project `CLAUDE.md` and `server/CLAUDE.md` name the build output `server/src/dist`. The real path is `server/src/domain/dist`.
- On Windows, the build can report `practice-citations.ts` as stale because of CRLF line ends. The skill says to run `node scripts/generate-citations.mjs` and commit nothing if git shows no content change.
- A group title that is not a bank category gives no results-page pointer, and no check catches it beyond the typed helper.
