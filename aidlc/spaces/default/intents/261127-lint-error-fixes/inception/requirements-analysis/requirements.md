# Requirements: Lint Error Fixes

## Intent Analysis

The person added `eslint-plugin-sonarjs` and `eslint-plugin-unicorn` (both `recommended`) to the three lint configs. The lint now reports 1,337 errors: 854 in `domain`, 324 in `server` tests and 159 in `frontend` tests. 545 errors are auto-fixable. The goal is better code quality: every error is fixed, no rule is turned off, and the program behavior does not change. The work is planned as stories in `jira.md` and built against those stories.

- Type: refactoring (no behavior change), across three packages.
- Source: the request [desc], the scan at `inception/reverse-engineering/developer-scan.md` (batches B1 to B9), and the answers in `requirements-analysis-questions.md` [Q1] to [Q4].
- Earlier decisions in this session: keep all rules on, rename files to kebab-case, remove null with tests.

## Functional Requirements

### FR1 Lint is clean

- **FR1.1** `npm run lint:domain` reports 0 errors.
- **FR1.2** `npm run lint:server` reports 0 errors.
- **FR1.3** `npm run lint:frontend` reports 0 errors.

Pass criterion: each command exits with code 0 and prints no `error` line.

### FR2 The stories exist in jira.md before the code changes

- **FR2.1** `jira.md` has a new epic, E60 Lint Error Fixes, with a summary row.
- **FR2.2** Each fix batch in FR3 to FR11 has one `QUIZ-` story (QUIZ-859 onward) under E60, with its error count, its files and a pass criterion.
- **FR2.3** `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` passes after the stories are filed and after each story is marked done.

### FR3 Comment style (batch B1)

- **FR3.1** Fix `unicorn/no-asterisk-prefix-in-documentation-comments` and `unicorn/single-line-block-comment-style` (380 errors) with `--fix` for these two rules only. No comment is deleted.

### FR4 Other safe auto-fixes (batch B2)

- **FR4.1** Fix the remaining auto-fixable rules other than `unicorn/name-replacements`, for example `prefer-node-protocol`, `no-zero-fractions` and `prefer-global-this`. Read each change before commit.

### FR5 Await member access (batch B3)

- **FR5.1** Fix `unicorn/no-await-expression-member` (49 errors) by hand: bind the awaited value, then read the member.

### FR6 Generated citation output (batch B4)

- **FR6.1** Change `scripts/generate-citations.mjs` so that its output passes lint: omit `year` when it is unknown, write kebab-case file names, and use the comment style the rules want [Q1].
- **FR6.2** Regenerate `domain/src/generated/`, and update every import and type that reads `year` or the old file names.
- **FR6.3** `npm run check:citations` passes after the change.

### FR7 Kebab-case file and folder names (batch B5)

- **FR7.1** Rename the 11 domain files that need no folder change (for example `src/consoleWrapper.ts`, `src/displayMessages.ts`, nine `src/lessons/<area>.ts`), and update every import.
- **FR7.2** Rename the 26 `domain/src/<area>_questions/` folders and the snake_case files inside them. Update every import, the `Banks:` line of the ledgers in `docs/research/practice/`, the `require` paths in `server/tests/`, and the skills and scripts that name these paths.
- **FR7.3** Rename the 25 frontend test files to kebab-case. The Vue components keep their names.
- **FR7.4** Remove the old folders from the committed `server/src/domain/dist/` and rebuild it.

### FR8 No null (batch B6)

- **FR8.1** Remove `null` from hand-written `domain/src/` code (17 errors) and use `undefined` or an absent value. Add or update a test for each changed function.
- **FR8.2** Remove the `null` literal from domain, server and frontend tests (63 errors). Tests that check an API or production value that is `null` use `toBeNull()` and similar matchers [Q2].

### FR9 Names (batch B7)

- **FR9.1** Rename plain abbreviations by hand, for example `res` to `response` and `err` to `error`. Never use the rule's auto-fix [Q3].
- **FR9.2** Add the domain terms to the `allowList` of `unicorn/name-replacements` in each config that needs it: `DevOps`, the MBTI pairs (`eVsI`, `sVsN`, `tVsF`, `jVsP`) and any other term that the person confirms in the story.

### FR10 SonarJS (batch B8)

- **FR10.1** Fix the 26 SonarJS errors by hand: 13 in domain, 5 in server tests, 8 in frontend tests.

### FR11 Remaining hand fixes (batch B9)

- **FR11.1** Fix the shared pattern in the 21 domain bank tests (`bank.map(categoryOf)` and the inner `countIn` arrow), 42 errors.
- **FR11.2** Fix the array sort rules (`no-array-sort`, `require-array-sort-compare`).
- **FR11.3** Fix the function-scope and assignment rules (`consistent-function-scoping`, `no-top-level-assignment-in-function`, `no-this-outside-of-class`).
- **FR11.4** Fix the rest of the unicorn rules in `domain/src/` and `domain/test-mbti-manual.js`.

## Non-Functional Requirements

- **NFR1 Behavior does not change.** Root `npm test` passes after each story, with the same test count or more. The API JSON output stays the same: where domain code changes `null` to `undefined`, the server keeps the JSON value it sent before.
- **NFR2 The build passes.** `npm run build` in `domain` (with `check:citations` and the lesson checks) and in `frontend` passes after each story. `server/src/domain/dist/` carries the rebuilt output.
- **NFR3 No rule is weakened.** No rule is turned off, and no `eslint-disable` comment is added. The only config change is the `allowList` in FR9.2.
- **NFR4 Warnings do not grow.** The lint warning count stays at 21 or less. Warnings are not fixed on purpose.
- **NFR5 Coverage does not drop.** Line coverage after the epic is not lower than before it.
- **NFR6 Small commits.** Each story lands as one or more commits in Arlo's Commit Notation on `more-lessons-available` [Q4]. A commit over 8 changed lines does not claim `.` or `^` for `F` or `B` types.

## Constraints

- Never edit `server/src/domain/dist/` by hand. Edit `domain/src` and build.
- Agents never push. The person pushes.
- One fix cycle for tests and one for lint per story, then report.
- Do not run a bare `eslint --fix`. It applies wrong names (FR9) and edits generated files (FR6).
- Load `writing-tests` before a test file is edited, and `verifying-tests` before a module is changed and its suite is trusted.
- Load `maintaining-the-backlog` before `jira.md` is edited. Update `NOW.md` when the epic finishes.
- Run `adversarial-pr-review` on the epic diff before E60 is marked done.

## Assumptions

- [assumption] The `name-replacements` allowList is a rule option, not a weakened rule, so it meets NFR3. Rationale: the rule still checks every other name.
- [assumption] A folder rename keeps git history when the move is done with `git mv`. Rationale: the team uses git history for the bank files.
- [assumption] The 21 warnings come only from `eslint-plugin-ai-feedback` and stay out of scope.

## Out of Scope

- Lint warnings.
- Lint for `server/src/` and `frontend/src/`. Their scripts lint tests only, and this epic does not widen them.
- Changes to the API contract.
- The `MODULE_TYPELESS_PACKAGE_JSON` warning (QUIZ-765).

## Open Questions

- The full list of domain terms for the allowList (FR9.2). Each story names its terms for the person to confirm.
- The order of the stories. The scan suggests B1, B2 and B4 first, because they are mechanical, and B5 before B7, because renames change names.
