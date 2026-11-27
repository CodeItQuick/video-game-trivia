# Build and Test Summary: Building on LLM APIs Lessons

## Build status

The domain build and the domain lint pass. The work needs no new dependency and no environment variable.

## Test types

The test strategy is Minimal, so this stage wrote no extra test instruction file. The existing suites ran: domain, server and frontend unit tests (Vitest; the frontend in jsdom), the end-to-end suite in Chromium through Playwright, the lesson checks in the domain build, and the claims script.

## Coverage expectations

The team has no fixed line floor. Domain line coverage must not go down from the Step 1 baseline of 97.63 percent. This work has no Units.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| TC-coverage | Testing Contract, team `## Testing Posture` | Line coverage not below 97.63 percent | 97.72 percent | `test-results.md`, Coverage | build-and-test | Met |
| TC-suite-green | Testing Contract, scope floor | The existing suite stays green | All suites pass; two failures under load passed on a rerun (QUIZ-810, QUIZ-827) | `test-results.md`, Tests | build-and-test | Met |
| TC-ci | Testing Contract, CI line | Tests run in CI before merge | Not applicable | The plan runs no CI Pipeline | ci-pipeline | N/A |
| NFR2-claims | `requirements.md` NFR2 | Claims script prints 0 | `llm_apis: 0 claims have no lesson` | Domain build output | build-and-test | Met |
| NFR4-pages | `requirements.md`, FR4.5 | No sideways scroll at 1280 px and 375 px | None on 40 lessons, in Chromium | `test-results.md`, Browser check | build-and-test | Met |

## Readiness

- Build-ready: yes.
- Test-ready: yes.
- Deployment-ready: yes. The domain build output is committed, and this work has no migration.

## Known limitations

- `npm test` exits 1 when the inert-background end-to-end test fails under load (QUIZ-827).
- The lesson check needs a longer timeout under load (QUIZ-810).
- FR5.4 ran with a deviation. The work did not stop when a second read still found an item (`code-summary.md`).
