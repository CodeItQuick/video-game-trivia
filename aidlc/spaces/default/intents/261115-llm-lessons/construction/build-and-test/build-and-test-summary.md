# Build and Test Summary — How LLMs Work Lessons

## Build status

The build succeeded. The domain build (with the lesson check), the frontend type build and the domain lint all exit 0. See `build-instructions.md`.

## Test types

- Unit tests (Vitest, Node): 6 new tests in `domain/tests/lessons.test.ts`, plus the updated count literal in `server/tests/role-track.test.js` and the updated frontend lesson-steps snapshot.
- End-to-end (Playwright, Chromium): the existing suite, with the corrected staged-entry check in `e2e/motion.spec.ts` (QUIZ-764).
- The Minimal strategy writes no integration, performance or security instruction files.

## Coverage expectations

The express scope sets no coverage floor. No Unit-level coverage target exists.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| T-NFR1 | requirements.md NFR1 | `npm run build` in `domain/` exits 0 | Exit 0 | test-results.md, run 2 | build-and-test | Met |
| T-NFR2-unit | requirements.md NFR2; Testing Contract strategy | One test per new requirement, all pass | 6 new tests pass | test-results.md, run 2 | build-and-test | Met |
| T-NFR2-lint | requirements.md NFR2 | Lint and the type build have no new error | Both exit 0 | test-results.md, run 2 | build-and-test | Met |
| T-FLOOR | Testing Contract scope floor | The existing suite stays green | Vitest 711 + 358 + 1157 passed; Playwright 46 passed, 1 skipped | test-results.md, run 2 | build-and-test | Met |
| T-NFR3 | requirements.md NFR3 | Each lesson draws at desktop and 375 px with no sideways scroll | No sideways scroll | Code Generation page check in a real browser; not repeated here | code-generation | Met |
| T-NFR4 | requirements.md NFR4 | The build's lesson limits hold | Lesson check passed | Domain build | build-and-test | Met |
| T-CI | Testing Contract | CI before merge | — | The plan runs no CI Pipeline | — | N/A |

## Readiness

- Build-ready: yes.
- Test-ready: yes. Every suite passes after loop-back 1.
- Deployment-ready: not until the user reads batch 1 (FR5.1).

## Outstanding items

- FR5.1 and FR5.2: the user reads batch 1 before QUIZ-753 is marked done.
- The Code Generation page check, and both e2e runs, used the database in `server/.env`, as `npm run e2e` always does. The page check left "started" progress rows for one test player on the three new lessons.
- The line-ending-only changes in `server/src/domain/dist/` are not for commit.
