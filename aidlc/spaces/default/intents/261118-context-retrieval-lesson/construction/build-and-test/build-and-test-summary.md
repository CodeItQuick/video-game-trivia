# Build and Test Summary

## Build Status

The domain build and the domain lint pass at HEAD `45af2ee8`. This intent changes lesson data, two test files, the built domain output and documents. It changes no frontend source, no server source and no database schema.

This stage ran no command. The person asked for the documents only (message 6f1e12fd). Each actual value comes from a run recorded on 2026-11-21. `test-results.md` names each run.

## Test Types

| Type | File | Status |
|------|------|--------|
| Unit | `u1-lesson-plan` and `u2-context-retrieval-lessons` `unit-test-instructions.md` | Written in Code Generation |
| Integration | `integration-test-instructions.md` | Written in this stage |
| Performance | none | Not written: the Standard strategy needs none, and no NFR sets a performance target |
| Security | none | Not written: the Standard strategy needs none, and no NFR sets a security target |

## Coverage Expectations

- **Project:** line coverage of `npm --prefix domain run coverage` must not fall below 97.4%. The team sets no fixed floor (`team.md`, Testing Posture).
- **u1-lesson-plan:** no code. Its checks are the plan ids against the claims script and `validate-backlog.mjs`.
- **u2-context-retrieval-lessons:** the per-area block in `domain/tests/lessons.test.ts` (5 tests) and the branch count in `server/tests/role-track.test.js`.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|-----------|--------|----------|--------|----------|--------------|---------|
| NFR1 | `requirements.md`, NFR1 | Tests, build and `npm run lint:domain` pass | All four suites passed, build exit 0, lint 0 errors | U2 checkpoint proof `3782db68`, exit 0 | build-and-test | Met |
| NFR2 | `requirements.md`, NFR2 | Line coverage at or above 97.4% | 97.5% | `test-results.md`, Coverage Report | build-and-test | Met |
| NFR3 | `requirements.md`, NFR3 | Every commit summary uses Arlo's Commit Notation | 60 of 60 commits from `b76999ff` | `git log --format=%s` check in `test-results.md` | build-and-test | Met |
| NFR4 | `requirements.md`, NFR4 | No agent pushes | 60 commits ahead of `origin/aws-dlc-workflow` | `git rev-list --count @{u}..HEAD` | build-and-test | Met |
| NFR5 | `requirements.md`, NFR5 | Lesson prose follows ASD-STE100 | No check measures it | See Known Limitations | build-and-test | Unverified |
| TC-CI | U1 and U2 Testing Contract, org note "CI execution before merge" | CI runs the tests before merge | Not set up | CI Pipeline is still ahead in this plan | ci-pipeline | N/A: CI Pipeline, later in this plan, sets up CI to run these tests before merge |
| TC-VOL | U2 Testing Contract, strategy volume | Five to eight tests for the new component | 5 tests in the `context_retrieval lessons` block | `domain/tests/lessons.test.ts` | build-and-test | Met |
| TC-PAGE | U2 plan Step 7, page check | No sideways scroll at 1280 px and 375 px | 664 pages, no sideways scroll, no console error | Playwright script in Chromium | build-and-test | Met |

## Readiness

- **Build-ready:** yes.
- **Test-ready:** yes. All suites pass, and the e2e suite ran in a real browser engine (Chromium).
- **Deployment-ready:** yes for the lesson data. The person pushes, and Vercel builds a preview of the branch. No migration ships.

The stage does not meet its own success rule. NFR5 is `Unverified`, and this stage executed no command.

## Known Limitations

- **NFR5 conflicts with the lesson skill.** `writing-a-lesson` says that lesson prose follows the blog voice in the QUIZ-550 ticket, not ASD-STE100. The team rule in `team.md` says that lesson prose follows ASD-STE100. No script checks either rule. The fresh agent reads checked each sentence against its ledger row, not against ASD-STE100.
- **NFR1 to NFR5 have no traceability rows.** No unit maps them in its `traceability.json`, so `cross-unit-traceability.md` lists them as uncovered.
- **The coverage run is older than the last four commits.** Those commits change no measured code.
- **Open tickets from this work:** QUIZ-779, QUIZ-780, QUIZ-781 and QUIZ-782.
