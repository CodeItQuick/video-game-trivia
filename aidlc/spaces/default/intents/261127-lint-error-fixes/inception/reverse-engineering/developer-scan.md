# Developer Code Scan: lint-error-fixes

Focused scan of the lint area, Minimal depth, commit 9ef46cc32aa85bced1b6f53a892e8a0a8fb487e2 plus the uncommitted lint setup on branch `more-lessons-available`. The scan ran the three lint commands read-only, with a scratch summary formatter in place of `-f json`. It ran no tests, no builds and no `--fix`.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - domain/eslint.config.js
  - domain/package.json
  - domain/src/ (lint results per file and per rule, plus the files that the batches below name)
  - domain/tests/ (lint results per file and per rule)
  - domain/test-mbti-manual.js
  - server/eslint.config.mjs
  - server/tests/
  - frontend/eslint.config.mjs
  - frontend/test/
- **Skimmed only**:
  - domain/src/*_questions/ (question bank data: lint hits counted, content not read)
  - domain/src/generated/ (generated output: lint hits counted)
  - server/package.json, frontend/package.json, package.json (lint scripts and the two new dev dependencies only)
  - scripts/generate-citations.mjs (the `Banks:` parser and the `year: ... || null` line only)
  - server/src/ (one `git grep` for question folder paths, not read)
  - docs/research/practice/ (one count of `Banks:` lines, not read)
- **Left out**:
  - server/src/domain/dist/ (build output)
  - server/public/ (build output)
  - domain/coverage/, domain/reports/ (tool output)
  - node_modules/ in every package
  - .claude/, aidlc/ (AI-DLC install and workspace)

### Packages Found
- domain — library — TypeScript — banks, questioners, game engine, lessons, generated citations. Lint: `eslint .`
- server — service — JavaScript (CommonJS) — Fastify API. Lint: `eslint tests` (tests only)
- frontend — ui — TypeScript and Vue 3 — client. Lint: `eslint test` (tests only)

### Build System
- **Type**: npm, one `package.json` per package. No workspaces.
- **Config Files**: `domain/eslint.config.js`, `server/eslint.config.mjs`, `frontend/eslint.config.mjs`
- **Build Dependencies**: domain builds into `server/src/domain/dist`. Server tests `require` that output.

### APIs Discovered
- None in scope. The lint work changes no route. The no-null batch can change JSON bodies (see Risks).

### Frameworks & Libraries
- eslint — 10.15.0 installed (`^10.15.0` in server and frontend; domain resolves it with no direct entry)
- eslint-plugin-sonarjs — 4.2.3 (`^4.2.3`, new, all three packages) — `configs.recommended`
- eslint-plugin-unicorn — 80.0.0 (`^80.0.0`, new, all three packages) — `configs.recommended`, no overrides
- eslint-plugin-ai-feedback — 1.1.0 (GitHub dependency) — `configs['writing-tests']`
- @typescript-eslint/parser and eslint-plugin — ^8.56.0 (domain), parser ^8.74.0 (frontend)
- @eslint/js ^10.0.1 and @eslint/eslintrc ^3.3.3 (domain, `FlatCompat` for `@typescript-eslint/recommended`)

### Test Coverage
- **Test Directories**: `domain/tests/` (41 files plus `support/`), `server/tests/` (30 linted files with `support/`), `frontend/test/` (42 linted files)
- **Test Frameworks**: Vitest
- **Coverage Config**: present (`coverage` scripts, `@vitest/coverage-v8`), no threshold

### Code Quality Indicators
- **Linting**: the three configs above. Domain lints source and tests. Server and frontend lint tests only. No config has an `ignores` entry, so domain lints `src/generated/`.
- **CI/CD**: none (QUIZ-044 skipped on purpose).
- **Documentation**: doc comments name tickets. No `eslint-disable` comment exists in the linted folders.

### Lint Error Inventory

Totals at the scan:

| Package | Errors | Fixable | Warnings | Files with errors |
|---|---|---|---|---|
| domain | 854 | 366 | 11 | 247 |
| of which `domain/src/generated/` | 119 | 5 | 0 | 19 |
| server | 324 | 118 | 5 | 30 |
| frontend | 159 | 61 | 5 | 42 |
| **All** | **1337** | **545** | **21** | **319** |

Domain, per rule (count / fixable):

| Rule | Count | Fixable | Notes |
|---|---|---|---|
| unicorn/filename-case | 160 | 0 | 14 in `src/generated/citations/`. See batch B5 |
| unicorn/no-asterisk-prefix-in-documentation-comments | 146 | 146 | 1 in generated |
| unicorn/single-line-block-comment-style | 129 | 129 | 4 in generated |
| unicorn/no-null | 128 | 0 | 99 generated, 17 `src/`, 12 `tests/` |
| unicorn/name-replacements | 43 | 34 | Fixer names are wrong in places. See batch B7 |
| unicorn/no-array-callback-reference | 30 | 0 | 21 bank tests at line 53 to 57, plus 9 |
| unicorn/consistent-function-scoping | 30 | 0 | 21 bank tests (`countIn`), plus 9 |
| unicorn/no-array-sort | 25 | 0 | 1 in generated |
| unicorn/require-array-sort-compare | 15 | 0 | |
| unicorn/consistent-boolean-name | 13 | 4 | |
| unicorn/no-zero-fractions | 11 | 11 | |
| unicorn/no-for-each | 10 | 2 | |
| unicorn/no-unreadable-array-destructuring | 8 | 0 | |
| unicorn/prefer-ternary, new-for-builtins | 6 each | 6 each | |
| numeric-separators-style, no-computed-property-existence-check, consistent-class-member-order, no-array-reduce | 5 each | 5, 0, 0, 0 | |
| 44 more unicorn rules | 1 to 4 each | | Listed in `code-quality-assessment.md` by batch |
| sonarjs (9 rules) | 13 | 0 | Batch B8 |

Server, per rule: name-replacements 70 (6 fixable, 59 of them `res`), no-await-expression-member 44, no-asterisk-prefix 36 (36), single-line-block-comment-style 35 (35), prefer-node-protocol 22 (22), no-null 21, no-top-level-assignment-in-function 19, no-array-sort 15, require-array-sort-compare 12, consistent-function-scoping 11, no-useless-undefined 5 (5), no-return-array-push 4, sonarjs/prefer-specific-assertions 4, no-unnecessary-parameters 3 (3), numeric-separators-style 3 (3), no-array-callback-reference 3, 14 more rules at 1 or 2. Server has no filename-case error.

Frontend, per rule: no-null 30, filename-case 25, no-asterisk-prefix 23 (23), single-line-block-comment-style 16 (16), consistent-function-scoping 13, prefer-global-this 8 (8), no-unnecessary-parameters 6, prefer-split-limit 6 (6), no-optional-chaining-on-undeclared-variable 5, no-await-expression-member 5, name-replacements 4 (4), sonarjs/parameterized-tests 3, sonarjs/no-clear-text-protocols 2, sonarjs/unused-import 2, no-zero-fractions 2 (2), 9 more rules at 1.

Files with the most errors: `domain/src/generated/citations/security.ts` (49), `domain/src/lessons/lesson-check.ts` (30), `domain/src/statistics.ts` (22), `domain/src/generated/citations/observability.ts` (22), `domain/src/questioners/folklore-questioner.ts` (19), `domain/src/questioners/tiered-questioner.ts` (19), `domain/tests/tiered-questioner.test.ts` (18), `domain/tests/work-style-questioner.test.ts` (18), `server/tests/app.test.js` (65), `server/tests/drafted-topics.test.js` (49), `server/tests/returning-player.test.js` (24), `frontend/test/features/role-track/RoleTrack.test.ts` (16), `frontend/test/pages/GamePage.test.ts` (12).

### Fix Batches

Counts leave out `domain/src/generated/` except in B4.

- **B1 Comment style, auto-fix.** no-asterisk-prefix-in-documentation-comments and single-line-block-comment-style. Domain 270, server 71, frontend 39: 380 errors, all fixable. Run `--fix --rule` for these two rules only, or `--fix` with a rule filter, so that B7 does not run with them.
- **B2 Other safe auto-fixes.** prefer-node-protocol (server 22), no-zero-fractions, prefer-ternary, new-for-builtins, numeric-separators-style, prefer-set-has, prefer-global-this, prefer-split-limit, no-useless-undefined, no-negated-array-predicate, prefer-direct-iteration and the single fixable hits. About 57 domain, 41 server, 18 frontend. Each change needs a read, because prefer-ternary and no-useless-undefined change code shape.
- **B3 Await member.** no-await-expression-member: server 44 (10 files, 9 in `role-track.test.js`), frontend 5 (`profiled-game-over.test.ts`). Hand fix: bind the awaited value, then read the member.
- **B4 Generated output.** `domain/src/generated/`: 119 errors (no-null 99 from `"year": null`, filename-case 14 for `citations/<area>.ts`, comment style 5, no-array-sort 1). `scripts/generate-citations.mjs` writes these files, and `npm run check:citations` fails the domain build when the files differ from a fresh run. A `--fix` or a hand edit here breaks the build. The fix goes into the generator, or the person decides to add `src/generated/` to the domain `ignores`. That is a decision for the person.
- **B5 Kebab-case renames.** 146 hand-written domain files and 25 frontend test files. Split it:
  - B5a: 11 files with no folder change: `src/consoleWrapper.ts`, `src/displayMessages.ts`, nine `src/lessons/<area>.ts` files. Imports change in `index.ts`, `groups.ts` and the tests.
  - B5b: 26 `src/<area>_questions/` folders (135 files). unicorn reports the folder name first. After a folder rename, snake_case file names inside it (for example `agile_coach.ts`, `junior_dev.ts`, `api_consumer.ts`) report next. The rename also touches the `Banks:` line of 22 ledgers in `docs/research/practice/`, 3 `require` paths in `server/tests/` (`app.test.js:11-12`, `drafted-topics.test.js:14`), many plan notes, the committed `server/src/domain/dist/` (tsc does not delete the old folders), and agent skills that name `<area>_questions`.
  - B5c: 25 frontend test files named after PascalCase Vue components (for example `LessonPage.test.ts`). The components keep their names.
- **B6 No null, with tests.** Domain `src/` 17 (`lesson-view.ts` 5, `role-track-questioner.ts` 3, `folklore-questioner.ts` 2, `grade-the-claim-questioner.ts` 2, `tiered-questioner.ts` 2, `branch-rating.ts`, `game.ts`, `work-style-questioner.ts` 1 each), domain tests 12, server tests 21, frontend tests 30. Most test nulls mirror values that `server/src` (not linted) and the API JSON return.
- **B7 Name replacements, by hand.** Domain 43, server 70, frontend 4. The fixer picks wrong names: `DevOpsQuestioner` to `DevelopmentOpsQuestioner`, `eVsI` (MBTI E vs I) to `errorVsI`, `jVsP` to `indexVsP`, `applicationDeveloperQuestions` to `appDeveloperQuestions`, `dev_questions/junior_dev.ts` to `junior_development.ts`. Do not run `--fix` for this rule. 59 server hits are `res` in `server/tests/app.test.js`.
- **B8 sonarjs, by hand.** 26 errors. Domain 13: prefer-specific-assertions 3 (`lesson-view.test.ts:154,158`, `tiered-questioner.test.ts:114`), no-nested-conditional 2 (`displayMessages.ts:11`), super-linear-regex 2 (`lesson-text.ts:19`, `game.test.ts:65`), cognitive-complexity 1 (`lesson-check.ts:86`), no-nested-assignment 1 (`lesson-view.ts:121`), use-type-alias 1 (`mbti-questioner.ts:85`), redundant-type-aliases 1 (`questioner-factory.ts:38`), parameterized-tests 1 (`questioner-factory.test.ts:50`), no-floating-point-equality 1 (`work-style-questioner.test.ts:142`). Server 5: prefer-specific-assertions 4 (`lessons.test.js:28,43,127,133`), no-empty-collection 1 (`drafted-topics.test.js:218`). Frontend 8: parameterized-tests 3, no-clear-text-protocols 2 (`auth-session.test.ts:106,118`), unused-import 2, prefer-specific-assertions 1.
- **B9 Remaining hand fixes.** Split by shape:
  - B9a: the 21 domain bank tests share one shape: `bank.map(categoryOf)` near line 55 and an inner `countIn` arrow near line 70. 42 errors in one pattern.
  - B9b: array sort: no-array-sort and require-array-sort-compare, domain 39 (hand-written), server 27.
  - B9c: function scope and assignment: consistent-function-scoping (9 domain, 11 server, 13 frontend after B9a), no-top-level-assignment-in-function (server 19), no-this-outside-of-class (domain 3).
  - B9d: the rest of the unicorn rules in `domain/src/` production code (`statistics.ts`, `mastery-map.ts`, `lesson-check.ts`, the questioners): no-for-each, prefer-spread, no-array-reduce, no-unreadable-array-destructuring, consistent-class-member-order, consistent-boolean-name, no-computed-property-existence-check, prefer-switch, and the single hits. Plus `src/index.ts` (no-process-exit, prefer-top-level-await, prefer-await) and `test-mbti-manual.js` (no-empty-file).

### Technical Debt Signals
- No `ignores` in `domain/eslint.config.js`, so generated output is linted (B4).
- `domain/test-mbti-manual.js` is empty and is a known stray file. It fails no-empty-file.
- `domain/package.json` has no `"type"` field. Every domain lint run prints `MODULE_TYPELESS_PACKAGE_JSON` (QUIZ-765).
- The server and frontend lint scripts cover tests only. Production code in `server/src/` and `frontend/src/` is not linted.

## Handoff Summary
- **Intent-relevant finding**: 1337 errors (545 fixable). Nine batches above. B1 alone clears 380 errors safely. 119 domain errors sit in generated output that the citations check guards, so no hand fix or `--fix` can land there (`scripts/generate-citations.mjs:88`, `domain/package.json:8`).
- **Risks / follow-up**:
  - Do not run a bare `--fix`: it applies the wrong name-replacements names (B7) and edits generated files (B4), which fails `check:citations`.
  - unicorn 80 filename-case checks folder names. The 26 `<area>_questions` renames reach ledgers, server test `require` paths, committed dist and skills. A second wave of file-name errors follows each folder rename.
  - Test nulls in server and frontend mirror production values from `server/src` and the API JSON. `undefined` drops a key from JSON. Removing null from those tests changes production code outside the lint scope.
  - Decision for the person: fix the generator or ignore `src/generated/` (B4).
  - Lint warnings (21) stay. Team rule: fix errors only.
