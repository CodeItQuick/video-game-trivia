# A higher layer checks the wiring, not a copy of the cases

Added on 2026-11-02. Split from `owning-layer.md`.

**Rule:** A layer above the owning layer adds a test only for a fact that the
owning layer cannot see. That fact is one of two kinds:

- **Wiring:** the layer calls the code below it and passes the result through.
  One case is usually enough.
- **A fact only that layer has:** an HTTP status, serialization, CSS, or
  browser timing.

**Apply it:** If you delete this test, which defect does no other test catch?
If the answer is none, the test is a copy. If the answer is "the wiring", keep
one case.

**Backed in code:** three checks. None of them is a script yet.

1. Every route in `server/src/app.js` has a server test. A text scan found 12
   of 12 on 2026-11-02. No script runs it.
2. Branch coverage on the route handlers. It catches QUIZ-512, because the
   `null` branch at `server/src/app.js:554` runs in no test. This needs a test
   run, so it belongs to `verifying-tests`.
3. Mutation testing, per test. A test that kills no mutant that another test
   misses is a copy. This needs a test run, so it belongs to `verifying-tests`.

**Evidence:** the same claims as `owning-layer.md`.

**Found by:** QUIZ-512, QUIZ-514, and the validator unit tests in `3e1d642`,
as listed in `owning-layer.md`.

**Why no script:** checks 2 and 3 are scripts, but not text scans. They stay
here until `verifying-tests` ships them.
