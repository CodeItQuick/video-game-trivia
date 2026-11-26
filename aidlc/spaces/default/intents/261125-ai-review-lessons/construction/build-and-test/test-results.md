# Test Results: Reviewing AI-Generated Code Lessons

Run on 2026-11-25 on `more-lessons-available`, after commit `b83d9622`. All tests ran in Node, with jsdom for the frontend and Chromium (Playwright) for the end-to-end suite.

## Build

- `npm --prefix domain run build`: exit 0. It prints `ai_code_review: 0 claims have no lesson`, and the same for the four other lesson areas.
- `npm run lint:domain`: exit 0, no error.

## Tests

| Command | Run | Result |
|---------|-----|--------|
| `npm test` (root) | 1 | Exit 1. Domain: 983 of 984 passed. `tests/lesson-check.test.ts > the shipped lessons > have no problems` failed. The file took 5085 ms against the 5000 ms limit (QUIZ-810). The root script stopped, so server, frontend and e2e did not run. |
| `npm test` (root) | 2 | Exit 1. Domain: 984 of 984 passed. Server: 356 of 358 passed. The root script stopped, so frontend and e2e did not run. |
| `npm --prefix server test -- --run tests/auth.test.js tests/session-continuity.test.js` | 3 | Exit 0. 27 of 27 passed. |
| `npm run test:frontend` | 3 | Exit 0. 1391 of 1391 passed (jsdom). |
| `npm run e2e` | 3 | Exit 0. 46 of 46 passed (Chromium). |
| `npm test` (root), at the user's request | 4 | Exit 1. Domain 984/984, server 358/358 and frontend 1391/1391 passed. E2E: 45 of 46 passed. One branch play-through in `e2e/role-track.spec.ts` failed (QUIZ-796). |
| `npm --prefix domain run coverage` | 1 | Exit 0. 984 of 984 passed. |
| `claims-without-lesson.mjs ai_code_review` | 1 | Exit 1 with "no strong or moderate key claim without a lesson". This is the pass result: 0 claims. |
| `validate-backlog.mjs` | 1 | "Backlog is internally consistent." |

## Failure Details

Run 2, server suite:

- `tests/auth.test.js > the routes that read a player id > refuses a bad token on /api/ rather than serving the anonymous path`. The file took 8977 ms.
- `tests/session-continuity.test.js > a session served by a second instance > asks a question against an instance that never made the session`. The file took 9679 ms.

Both tests passed alone in run 3. This intent changed no server source and no server test, other than the `review` count in `role-track.test.js`. The backlog already records both failures: QUIZ-551 for `session-continuity`, and the wave 2 note under QUIZ-723 for both tests.

Run 4, end-to-end suite: one branch play-through in `e2e/role-track.spec.ts` failed (QUIZ-796). The same suite passed 46 of 46 in run 3.

## Accepted Failure

On 2026-11-26 the user accepted the failure ("accept the failures"). Each failing test failed in only one full run and passed when its file ran alone. This intent changed none of these tests and none of the code that they test. QUIZ-810, QUIZ-551, QUIZ-723 and QUIZ-796 record the flaky tests.

## Coverage

Domain line coverage is 97.87 percent (statements 97.69, branches 87.27, functions 95.61). The baseline from Code Generation Step 1 is 97.81 percent.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|-----------|--------|----------|--------|----------|--------------|---------|
| NFR1 | requirements.md NFR1 | Domain build lesson check passes | Exit 0 | Build output above | build-and-test | Met |
| NFR2 | requirements.md NFR2 | No sideways scroll at 1280 and 375 px | 672 step pages, no sideways scroll (Chromium) | `.aidlc-engine/width-check.cjs`, Code Generation | build-and-test | Met |
| NFR3-build | requirements.md NFR3 | Build exits with no error | Exit 0 | Build output above | build-and-test | Met |
| NFR3-lint | requirements.md NFR3 | Lint has no error | Exit 0 | Lint output above | build-and-test | Met |
| NFR3-tests | requirements.md NFR3, Testing Contract scope floor | Full suite green | Runs 1 and 2 failed on load-timed tests. Each failing file passed alone. | Runs 1 to 3 above | build-and-test | Not Met |
| NFR3-coverage | requirements.md NFR3, team.md | Line coverage of at least 97.81 percent | 97.87 percent | Coverage output above | build-and-test | Met |
| FR4.5 | requirements.md FR4.5 | 0 claims without a lesson | 0 | Claims script above | build-and-test | Met |
| FR2.5 | requirements.md FR2.5 | Backlog consistent | Consistent | `validate-backlog.mjs` | build-and-test | Met |
| NFR4 | requirements.md NFR4 | ASD-STE100 and blog voice | Each batch passed a second fresh read, and the whole-area read fixes are in `b3e6d7c4` | code-summary.md | build-and-test | Met |
| CI | Testing Contract | CI before merge | N/A | the plan runs no CI Pipeline | ci-pipeline | N/A |
