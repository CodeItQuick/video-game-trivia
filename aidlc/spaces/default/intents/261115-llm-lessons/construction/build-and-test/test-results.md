# Test Results — How LLMs Work Lessons

## Run 2 — after loop-back 1 (final)

Run on 2026-11-15, on the uncommitted working tree, after the QUIZ-764 test fix.

| Command | Exit / Result |
|---|---|
| `cd domain && npm run build` | 0 |
| `cd domain && npx vitest run` | 41 files, 711 passed |
| `cd server && npx vitest run` | 22 files, 358 passed |
| `cd frontend && npx vitest run --environment jsdom` | 44 files, 1157 passed |
| `cd frontend && npx vue-tsc -b` | 0 |
| `npm run lint:domain` | 0 |
| `npm run e2e` (Playwright, Chromium) | 46 passed, 1 skipped, 0 failed |

The scoped commands of `unit-test-instructions.md` are inside the domain and server runs above, so each ran once.

### Target Verification Matrix (final)

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| T-NFR1 | requirements.md NFR1 | `npm run build` in `domain/` exits 0 | Exit 0 | Run 2 | build-and-test | Met |
| T-NFR2-unit | requirements.md NFR2; Testing Contract strategy | One test per new requirement, all pass | 6 new tests pass | Run 2, domain suite | build-and-test | Met |
| T-NFR2-lint | requirements.md NFR2 | Lint and the type build have no new error | Both exit 0 | Run 2 | build-and-test | Met |
| T-FLOOR | Testing Contract scope floor | The existing suite stays green | All Vitest suites and Playwright green | Run 2 | build-and-test | Met |
| T-NFR3 | requirements.md NFR3 | Each lesson draws at desktop and 375 px with no sideways scroll | No sideways scroll | Code Generation page check in a real browser (`code-summary.md`); not repeated in this stage | code-generation | Met |
| T-NFR4 | requirements.md NFR4 | The build's lesson limits hold | Lesson check passed | Run 2 domain build | build-and-test | Met |
| T-CI | Testing Contract | CI before merge | — | The plan runs no CI Pipeline | — | N/A |

## Run 1 — before loop-back 1

Run on 2026-11-15, on the uncommitted working tree.

## Build

| Command | Exit | Result |
|---|---|---|
| `cd domain && npm run build` | 0 | Citations current, `tsc` clean, lesson check passed |
| `cd frontend && npx vue-tsc -b` | 0 | Clean |
| `npm run lint:domain` | 0 | No errors |

## Unit tests (scoped commands from `unit-test-instructions.md`)

| Command | Files | Tests | Result |
|---|---|---|---|
| `cd domain && npx vitest run tests/lessons.test.ts` | 1 | 9 passed | Pass |
| `cd server && npx vitest run tests/lessons.test.js tests/role-track.test.js` | 2 | 27 passed | Pass |

## Full suites (scope floor: the existing suite stays green)

| Command | Files | Tests | Result |
|---|---|---|---|
| `cd domain && npx vitest run` | 41 | 711 passed | Pass |
| `npm run test:server` | 22 | 358 passed | Pass |
| `npm run test:frontend` | 44 | 1157 passed | Pass |
| `npm run e2e` (Playwright, Chromium) | — | 45 passed, 1 failed, 1 skipped | **Fail** |

## Failure details

- **Test:** `e2e/motion.spec.ts:60` › the results screen enters in three staged chunks.
- **Assertion:** `expect.poll(enterSteps).toEqual(['0s', '0.08s', '0.16s'] …)` timed out after 10000 ms. The poll received a longer list of `.enter-step` blocks than the three it expects.
- **Reproduced:** yes. It failed again in `npx playwright test e2e/motion.spec.ts` (3 passed, 1 failed).
- **Cause:** this work did not cause it. This work changed no file under `frontend/src` or `e2e/`. `GameOver.vue` has four `.enter-step` elements, and it changed (QUIZ-628, QUIZ-629) after the test last changed on 2026-11-01.
- **Filed:** QUIZ-764 in `jira.md`, E2 Tech Debt, P2.

## Coverage

This scope sets no coverage floor. No coverage command ran.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| T-NFR1 | requirements.md NFR1 | `npm run build` in `domain/` exits 0 | Exit 0 | Build table above | build-and-test | Met |
| T-NFR2-unit | requirements.md NFR2; Testing Contract strategy | One test per new requirement, all pass | 6 new tests, 9/9 pass | `domain/tests/lessons.test.ts` run | build-and-test | Met |
| T-NFR2-lint | requirements.md NFR2 | Lint and the type build have no new error | Both exit 0 | Build table above | build-and-test | Met |
| T-FLOOR | Testing Contract scope floor | The existing suite stays green | Vitest suites green; e2e 1 failed | Full-suite table above | build-and-test | Not Met |
| T-NFR3 | requirements.md NFR3 | Each lesson draws at desktop and 375 px with no sideways scroll | No sideways scroll on any step | Code Generation page check in a real browser (`code-summary.md`); not repeated in this stage | code-generation | Met |
| T-NFR4 | requirements.md NFR4 | The build's lesson limits hold | The lesson check passed | Domain build | build-and-test | Met |
| T-CI | Testing Contract | CI before merge | — | The plan runs no CI Pipeline | — | N/A |

## Loop-Back Log

### Loop-back 1 — 2026-11-15T12:30:00Z

- **Diagnosis:** `e2e/motion.spec.ts:60` expects three `.enter-step` blocks with delays `0s`, `0.08s` and `0.16s`. QUIZ-623 (`bf1cff79`, 2026-11-11) added the right-answers line to the first block on purpose, so a multiple-choice results screen has four blocks: `0s`, `0s`, `0.08s`, `0.16s`. The screen is right, and the test is stale.
- **Root-cause stage:** code-generation (the test file is source this repair changes). The defect came before this work. The user chose "Retry with fix" to fix QUIZ-764 inside this work.
- **Planned fix:** in `e2e/motion.spec.ts`, expect the delays of the four blocks, with the first block repeated. Change no file under `frontend/src`. Mark QUIZ-764 done with a `**Shipped:**` line.
- **Estimated impact:** effort under an hour. Financial cost none. Risk low: one assertion in one e2e test.
