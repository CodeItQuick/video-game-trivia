# Unit Test Instructions: Lint Error Fixes

## Test framework

- Vitest in `domain/`, `server/` and `frontend/` (jsdom for `frontend`). The configs exist. Nothing new is set up.
- ESLint flat configs: `domain/eslint.config.js`, `server/eslint.config.mjs`, `frontend/eslint.config.mjs`.

## Commands for this work

Run each command from the project root, as a command of its own.

- Lint gate (FR1): `npm run lint:domain`, `npm run lint:server`, `npm run lint:frontend`. Each reports 0 errors.
- Domain tests: `npm run test:domain`.
- Server tests: `npm run test:server`.
- Frontend tests: `npm run test:frontend`.
- Citation check (FR6.3): `npm run check:citations`.
- Domain build (NFR2): `npm run build` in `domain/` (runs the citation check, `tsc` and the lesson checks).
- Frontend build (NFR2): `npm run build` in `frontend/`.

For one story, run the tests of the packages that the story touches. A story that touches only `server/tests/` runs `npm run test:server`. Steps 7 and 18 run all three test commands.

The Playwright suite in `e2e/` runs only in Step 18, as part of root `npm test`, because no story changes the frontend source.

## New and changed tests

Minimal strategy: one test per requirement that changes behavior-facing code.

- FR6: one test that a citation with no known year has no `year` key in the generated output (in the domain tests that read `domain/src/generated/`).
- FR8.1: one test per changed domain function (about 6), for the value that replaces `null`.
- FR8.2: the changed tests keep their assertions. `toBeNull()` replaces a `toBe(null)` or a `toEqual(null)`.
- FR1: the three lint commands are the check. They need no new test file.

Every other story is a refactoring. Its check is that the existing suites stay green with the same test count or more.

## Expected coverage targets

The team has no fixed floor. Line coverage after the epic must not be lower than the Step 1 baseline (NFR5). Measure it with `npm run coverage` in `domain/`, `server/` and `frontend/`. Build and Test compares the full-suite numbers.

## Mocking and test data

- Do not add mocks. The refactoring keeps the existing fakes and fixtures.
- A renamed fixture or snapshot file moves with its test file (`git mv`).
- The question banks are data. A rename moves a whole file and never changes its content.
