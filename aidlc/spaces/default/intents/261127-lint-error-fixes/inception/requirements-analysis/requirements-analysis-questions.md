# Requirements Analysis Questions

Intent: fix every linter error in `domain`, `server` tests and `frontend` tests (1,337 errors after SonarJS and Unicorn were added), write the stories in `jira.md`, then build against them.

Decided earlier in this session: all rules stay on. File names move to kebab-case in their own story. Null goes away in its own story, with tests. Warnings (21) stay.

## Q1. [developer] Generated citation files

119 domain errors are in `domain/src/generated/`. `scripts/generate-citations.mjs` writes these files, and `npm run check:citations` fails the domain build when they differ from a fresh run. A hand edit or `--fix` there breaks the build. Most errors are `"year": null` (99) and the `citations/<area>.ts` file names (14).

A. Change the generator so that its output passes lint (omit `year` when it is unknown, kebab-case file names), then regenerate
B. Add `src/generated/` to the domain lint `ignores`. Generated output is not linted
C. Both: fix the generator for the cheap rules, and ignore the folder for the rest
X. Other (please specify)

[Answer]: A

## Q2. [developer] Null in tests that mirror the API

Most `no-null` hits in `server/tests/` (21) and `frontend/test/` (30) compare against values that `server/src` and the API JSON return as `null`. `server/src` is not linted. Changing `null` to `undefined` in production code drops the key from the JSON, so the API contract changes.

A. Keep `null` in production code. In the tests, use `toBeNull()` and other matchers with no `null` literal
B. Remove `null` from the production code too, and change the API to omit the keys (contract change, with tests)
C. Keep `null` in production code and add an `eslint-disable` line where a test must build a `null` value
X. Other (please specify)

[Answer]: A

## Q3. [developer] Wrong names from `unicorn/name-replacements`

The rule flags 117 names. Its fixer picks wrong names for domain terms, for example `DevOpsQuestioner` to `DevelopmentOpsQuestioner` and the MBTI `eVsI` to `errorVsI`. 59 of the server hits are `res` in `server/tests/app.test.js`.

A. Rename the plain abbreviations by hand (`res` to `response`), and add the domain terms (`DevOps`, the MBTI pairs and similar) to the rule's `allowList` in the config
B. Rename every flagged name by hand, domain terms included
C. Turn `unicorn/name-replacements` off
X. Other (please specify)

[Answer]: A

## Q4. [delivery lead] How the stories are built

The scan splits the work into about nine batches (comment style, safe auto-fixes, await member, generated output, renames, null, names, SonarJS, the rest). Each batch becomes one `QUIZ-` story under a new epic, E60.

A. One story at a time on the current branch `more-lessons-available`, one commit per story, tests, build and lint after each
B. Each story in its own git worktree on a ticket branch, merged back with a merge commit (the lesson-batch way)
C. One story at a time on a new working branch, for example `lint-error-fixes`
X. Other (please specify)

[Answer]: A
