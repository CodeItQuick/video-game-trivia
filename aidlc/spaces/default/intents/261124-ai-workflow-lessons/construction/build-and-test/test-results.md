# Test Results: AI-Assisted Workflow Lessons

Run on 2026-11-25 on `more-lessons-available`, after the E58 close commit `cdacbd00` and the citations split `1c1a3bba`.

## Build

`npm --prefix domain run build`: exit 0. The lesson check printed `ai_workflow: 0 claims have no lesson`, and the same line for the four other lesson areas. The rebuilt `server/src/domain/dist/` differs from the index in line endings only.

## Unit-scoped commands (from `unit-test-instructions.md`)

| Command | Result | Exit |
|---|---|---|
| `npm --prefix domain test -- --run tests/lessons.test.ts tests/lesson-check.test.ts --testTimeout=60000` | 2 files, 104 tests passed | 0 |
| `npm --prefix server test -- --run tests/role-track.test.js` | 1 file, 9 tests passed | 0 |
| `cd frontend && npx vitest run --environment jsdom test/features/lessons` | 13 files, 453 tests passed | 0 |
| `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs ai_workflow` | no strong or moderate key claim without a lesson | 0 |
| `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` | Backlog is internally consistent. | 0 |

## Full suite

`npm test` (root): exit 0.

- domain: 41 files, 943 tests passed
- server: 22 files, 358 tests passed
- frontend: 44 files, 1356 tests passed
- e2e (Playwright, Chromium): 46 passed, 1 skipped

## Coverage

`npm --prefix domain run coverage`: exit 0. All files: 97.63 statements, 87.27 branches, 95.61 functions, 97.81 lines. The baseline from Step 1 of the plan is 97.72 lines.

## Lint

`npm run lint:domain`: exit 0, no errors. The only output is the Node `MODULE_TYPELESS_PACKAGE_JSON` warning for `domain/eslint.config.js`, which is not a lint finding.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| TC-suite-green | Testing Contract scope floor | Existing suite green | All suites pass | `npm test` exit 0 | build-and-test | Met |
| TC-coverage-no-drop | `team.md` Testing Posture | Line coverage at or above 97.72 | 97.81 | `npm --prefix domain run coverage` | build-and-test | Met |
| TC-claims-zero | `unit-test-instructions.md` step 5 | 0 `ai_workflow` claims without a lesson | 0 | claims script, domain build | build-and-test | Met |
| TC-lint | `team.md`, root `CLAUDE.md` rule 4 | No lint errors | No errors | `npm run lint:domain` exit 0 | build-and-test | Met |
| TC-backlog | `unit-test-instructions.md` step 6 | Backlog consistent | Consistent | `validate-backlog.mjs` | build-and-test | Met |
| TC-ci | org Testing Posture | CI before merge | N/A | The plan runs no CI Pipeline, and `team.md` says the team has no CI | N/A | N/A |
