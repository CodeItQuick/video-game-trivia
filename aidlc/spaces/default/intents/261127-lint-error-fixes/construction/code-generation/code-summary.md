# Code Summary: E60 Lint Error Fixes

## Files changed

The work is in commits `9ef46cc3..78b7bfa4` on `more-lessons-available`, one or more commits per story (QUIZ-859 to QUIZ-876).

- Lint configs: `domain/eslint.config.js` has the `unicorn/name-replacements` allowList. No rule is off.
- `domain/src`: kebab-case file and folder names, no `null`, explicit sort compares, the citation generator output in `domain/src/generated/`.
- `scripts/generate-citations.mjs`: omits an unknown `year`, writes kebab-case names.
- `server/src/app.js`: `?? null` keeps the API JSON the same. `doesReachThreshold` replaces `reachesThreshold`.
- Tests in `domain/tests`, `server/tests` and `frontend/test`: JSON fixtures for `null` values, shared helpers in `support/`.
- `server/src/domain/dist/`: rebuilt, old folders removed.
- Skills and ledgers: paths updated to the kebab-case names.

## Key decisions

- Names are renamed by hand. The rule auto-fix never ran.
- `UNDER_CONVERSION` moved to `server/tests/support/under-conversion.js`.
- `sentencesOf` allows at most four closing marks after a sentence end. A SonarJS slow-regex rule forced the bound. `domain/tests/lesson-text.test.ts` holds it.

## Test results

- `npm test` at the root: domain 988, server 358, frontend 1391, e2e 46. All pass.
- `npm run build` in `domain/` passes.
- Lint: 0 errors. Warnings: domain 11, server 5, frontend 5.

## Tests not executed

- Mutation testing did not run. Too many domain logic files changed for one run.

## Deviations from the plan

- The adversarial review of the epic diff ran before Build and Test, at the person's request. It proposed 12 findings, and 8 survived. Each has its own fix commit, `54d0863d` to `e72110fe`.
- NFR5: server line coverage reads 88.17% in the main tree and 88.38% in a clean worktree, against 88.33% before. The person accepted this as QUIZ-877.
- QUIZ-874 stays open: the console prompts return a string typed as a number.
