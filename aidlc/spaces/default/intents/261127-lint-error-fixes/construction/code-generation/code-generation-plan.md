# Code Generation Plan: Lint Error Fixes

## Summary

- Builds: epic E60 with 15 stories in `jira.md`, then fixes all 1,337 lint errors story by story, with one commit per story
- Touches: `jira.md`, `NOW.md`, `scripts/generate-citations.mjs`, the three ESLint configs, `domain/src/`, `domain/tests/`, `server/tests/`, `frontend/test/`, the ledgers in `docs/research/practice/`, and the rebuilt `server/src/domain/dist/`
- Tests: the existing suites stay green, about 8 new or changed unit tests for the null removal and the generator, and the three lint commands at 0 errors

## Inputs

- Requirements: `inception/requirements-analysis/requirements.md` (FR1 to FR11, NFR1 to NFR6).
- Scan with the error inventory and the fix batches B1 to B9: `inception/reverse-engineering/developer-scan.md`.
- Code knowledge base: `aidlc/spaces/default/codekb/trivia-dota-2/code-quality-assessment.md`.

## Rules for every step

- Load `writing-tests` before a test file is edited. Load `verifying-tests` before a module is changed and its suite is trusted. Load `maintaining-the-backlog` before `jira.md` is edited.
- Never run a bare `eslint --fix`. Use `--fix` only with a rule filter (`--rule` plus `--no-eslintrc` is not available in flat config, so use `npx eslint <path> --fix --fix-type <type>` or a small rule-only config passed with `-c`). Never auto-fix `unicorn/name-replacements`.
- Never edit `server/src/domain/dist/` or `domain/src/generated/` by hand. Edit the source or the generator, then build.
- Never turn a rule off and never add an `eslint-disable` comment. The only config change is the `allowList` in Step 13.
- Never fix a warning. Never fix an existing bug found on the way: file a ticket in `jira.md` for it and go on.
- Never insert a question into a bank file. Renames move whole files only.
- After each story: run the story's lint command, then the tests of the touched packages, then the build. Run one fix cycle per check. If a check still fails after that cycle, stop and report.
- Each story ends with one commit (or more, when the 8-line rule asks for a split) in Arlo's Commit Notation, with the story id in the summary. Mark the story done in `jira.md` with a `**Shipped:**` note in the same commit, and run `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`. Never push.

## Steps

- [x] **Step 1: Baseline.** Run the test runner check and record the baseline: `npm run test:domain`, `npm run test:server`, `npm run test:frontend` (test counts), `npm run coverage` in `domain`, `server` and `frontend` (line coverage), and the three lint commands (error and warning counts). Write the numbers into `code-summary.md` later. Traces to NFR1, NFR4, NFR5.
- [x] **Step 2: File the stories (FR2).** Add epic E60 Lint Error Fixes to `jira.md`, with its summary row, and the stories QUIZ-859 to QUIZ-873 below. Each story has the error count, the files, and the pass criterion "the rules of this story report 0 errors, and the tests and the build pass". Run the backlog validator. Commit `. d File E60 lint error stories QUIZ-859 to QUIZ-873`.
  - QUIZ-859 Comment style auto-fix (FR3.1, batch B1)
  - QUIZ-860 Other safe auto-fixes (FR4.1, batch B2)
  - QUIZ-861 Citation generator output passes lint (FR6, batch B4)
  - QUIZ-862 Kebab-case domain files with no folder change (FR7.1, batch B5a)
  - QUIZ-863 Kebab-case `<area>_questions` folders and their files (FR7.2, FR7.4, batch B5b)
  - QUIZ-864 Kebab-case frontend test files (FR7.3, batch B5c)
  - QUIZ-865 Await member access (FR5.1, batch B3)
  - QUIZ-866 No null in domain production code (FR8.1, batch B6)
  - QUIZ-867 No null literal in tests (FR8.2, batch B6)
  - QUIZ-868 Name replacements by hand plus allowList (FR9, batch B7)
  - QUIZ-869 SonarJS errors (FR10.1, batch B8)
  - QUIZ-870 Shared bank-test pattern (FR11.1, batch B9a)
  - QUIZ-871 Array sort rules (FR11.2, batch B9b)
  - QUIZ-872 Function scope and assignment rules (FR11.3, batch B9c)
  - QUIZ-873 Remaining unicorn rules in domain (FR11.4, batch B9d)
- [x] **Step 3: QUIZ-859 (FR3.1).** Auto-fix `unicorn/no-asterisk-prefix-in-documentation-comments` and `unicorn/single-line-block-comment-style` only, in `domain` (outside `src/generated/`), `server/tests` and `frontend/test`. Check with `git diff --stat` that no comment text was deleted. Commit type `a`.
- [x] **Step 4: QUIZ-860 (FR4.1).** Auto-fix the safe rules one rule at a time (`prefer-node-protocol`, `no-zero-fractions`, `new-for-builtins`, `numeric-separators-style`, `prefer-set-has`, `prefer-global-this`, `prefer-split-limit`, `no-useless-undefined`, `prefer-ternary`, `no-negated-array-predicate`, `prefer-direct-iteration`, and the other single fixable hits except `name-replacements`). Read each diff. Revert a fix that changes behavior and fix it by hand.
- [x] **Step 5: QUIZ-861 (FR6).** Change `scripts/generate-citations.mjs`: omit `year` when it is unknown, write kebab-case file names under `domain/src/generated/citations/`, use `//` comments, and give `sort` a compare function. Update the types and the imports that read `year` or the old file names. Regenerate. Then write or update a test that a citation with no year has no `year` key. `npm run check:citations` must pass.
- [x] **Step 6: QUIZ-862 (FR7.1).** `git mv` the 11 domain files that need no folder change to kebab-case. Update every import in `domain/src`, `domain/tests`, `scripts/` and the skills that name them.
- [x] **Step 7: QUIZ-863 (FR7.2, FR7.4).** `git mv` the 26 `domain/src/<area>_questions/` folders to `<area>-questions/` and the snake_case files inside to kebab-case. Update every import, the `Banks:` lines of the ledgers in `docs/research/practice/`, the `require` paths in `server/tests/`, `scripts/` and the skills. Delete the old folders from `server/src/domain/dist/` and rebuild the domain. Run the full domain and server tests.
- [x] **Step 8: QUIZ-864 (FR7.3).** `git mv` the 25 frontend test files to kebab-case and move their snapshot files with them. The Vue components keep their names.
- [x] **Step 9: QUIZ-865 (FR5.1).** Fix `unicorn/no-await-expression-member` by hand in `server/tests/` and `frontend/test/`: bind the awaited value, then read the member.
- [x] **Step 10: QUIZ-866 (FR8.1).** Remove `null` from hand-written `domain/src/` code (17 errors). Use `undefined` or an optional field. Where the value reaches the API JSON, the server keeps the JSON value it sent before (NFR1). Then add or update one test per changed function in `domain/tests/`.
- [x] **Step 11: QUIZ-867 (FR8.2).** Remove the `null` literal from the domain, server and frontend tests. Use `toBeNull()` and similar matchers for API and production values that are `null` [Q2].
- [x] **Step 12: QUIZ-868 (FR9).** Rename plain abbreviations by hand (`res` to `response`, `err` to `error` and similar). Add the domain terms (`DevOps`, the MBTI pairs, and any other term the developer finds) to the `allowList` of `unicorn/name-replacements` in the configs that need it. List each allowList term in the story's `**Shipped:**` note for the person to check.
- [x] **Step 13: QUIZ-869 (FR10.1).** Fix the 26 SonarJS errors by hand, file by file, as the scan lists them.
- [x] **Step 14: QUIZ-870 (FR11.1).** Fix the shared pattern in the 21 domain bank tests (`bank.map(categoryOf)` and the inner `countIn` arrow).
- [x] **Step 15: QUIZ-871 (FR11.2).** Fix `no-array-sort` and `require-array-sort-compare` (use `toSorted` with a compare function).
- [x] **Step 16: QUIZ-872 (FR11.3).** Fix `consistent-function-scoping`, `no-top-level-assignment-in-function` and `no-this-outside-of-class`.
- [x] **Step 17: QUIZ-873 (FR11.4).** Fix the remaining unicorn rules in `domain/src/` and `domain/test-mbti-manual.js`.
- [x] **Step 18: Final check (FR1, NFR1 to NFR5).** Run the three lint commands (0 errors, 21 warnings or less), root `npm test`, the domain and frontend builds, and the coverage commands. Compare with the Step 1 baseline.
- [x] **Step 19: Close the epic.** Update `NOW.md` (E60 finished, in ten lines or fewer). Mark E60 done in `jira.md`. Run the backlog validator. Commit. The `adversarial-pr-review` of the epic diff runs in Build and Test, before E60 is reported done to the person.

## Traceability

| Requirement | Steps |
|---|---|
| FR1.1, FR1.2, FR1.3 | 3 to 18 |
| FR2.1, FR2.2, FR2.3 | 2, each story commit, 19 |
| FR3.1 | 3 |
| FR4.1 | 4 |
| FR5.1 | 9 |
| FR6.1, FR6.2, FR6.3 | 5 |
| FR7.1 | 6 |
| FR7.2, FR7.4 | 7 |
| FR7.3 | 8 |
| FR8.1 | 10 |
| FR8.2 | 11 |
| FR9.1, FR9.2 | 12 |
| FR10.1 | 13 |
| FR11.1 to FR11.4 | 14 to 17 |
| NFR1 to NFR5 | 1, after each story, 18 |
| NFR6 | every story commit |

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "We write the production code or lesson content for a step, then update and run that layer's tests.",
  "scope": "express",
  "test_strategy": "minimal",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: test-after\n- **Methodology evidence**: The root `CLAUDE.md` says \"Write tests after the production code is written\" for feature work. The org default is also test-after. The git history shows no test-first commits for lesson batches. Lesson content is checked by the domain build (`scripts/check-lessons.mjs`), not by a test that is written first.\n- **Ordering**: We write the production code or lesson content for a step, then update and run that layer's tests.\n- After each task, we run the tests, the TypeScript build and the linter, in that order (root `CLAUDE.md`, rule 4). The linter is `npm run lint:domain` from the root.\n- Test runner: Vitest in `domain/`, `server/` and `frontend/`. Playwright (Chromium only) for `e2e/`. Root `npm test` runs all four.\n- A new lesson area must update the literals in `domain/tests/lessons.test.ts` (the ordered id list and a per-area block) and the per-branch count in `server/tests/role-track.test.js`.\n- Before we edit a test file, we load `writing-tests`. Before we change a module and trust its suite, we load `verifying-tests`.\n- We have no CI and no fixed coverage floor. The coverage report runs before a merge, and line coverage must not go down. The org 80% line floor and the CI-before-merge rule do not apply to this team.\n- We fix linter errors and leave warnings. We run one fix cycle for tests and one for lint, then report and stop."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:c8be3e7575bb3594a17d64f0ae3e46e2a9976aac75d52d0593a18a59afb4dc82",
  "contract_sha256": "sha256:403bda80225ef01ac16e50f31946bb52c79f504f44ae0d8fcae5c0cacf7f972a"
}
```
