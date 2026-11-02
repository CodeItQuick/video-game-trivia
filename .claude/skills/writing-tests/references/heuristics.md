# Testing heuristics

A heuristic is a house rule that no ledger claim grades. `SKILL.md` admits an
invariant only when a graded claim supports it, so heuristics live here, apart
from the invariants. Read this file when you decide what a new test covers and
where it goes.

Every entry has the same fields:

- **Rule:** what to do.
- **Apply it:** the question that decides one case.
- **Evidence:** the ledger claims that touch it, and their grades.
- **Found by:** the failures in this repo that the rule would have prevented.
  A rule without one is a preference, and it does not go in.
- **Why no script:** what a script measured, or why a script cannot measure it.

An entry leaves this file in one of two ways. If a ledger claim grades it,
move it to the Invariants in `SKILL.md`. If a script can count it, move it to
`scripts/validate-tests.mjs`.

---

## H1. Each behavior has one owning layer

Added on 2026-11-02.

**Rule:** Put all the cases for a behavior in the lowest layer that can
observe it. The layers, from lowest to highest, are `domain/tests`,
`server/tests`, `frontend/test` and `e2e`. The number of tests at each layer
follows from where the behaviors live. Do not aim for a shape.

**Apply it:** Which is the lowest layer that can call the code and read the
result? That layer gets every case. H2 says what the layers above it add.

**Backed in code:** nothing yet. Which layer can observe a behavior is a
judgment about the code, not about the test text.

**Example:** branch ratings.

- `domain/tests/branch-rating.test.ts` owns the rating rules: every threshold,
  and "no threshold means not started".
- `server/tests` adds one case. The domain tests cannot see whether
  `server/src/app.js:554` sends `null` for a branch with no bank. QUIZ-512
  found that no route test reaches it.
- `frontend/test` checks only that the page draws "Not started" from the
  payload.
- `e2e` adds nothing. No browser-only fact is involved.

**Evidence:** No graded claim supports or refutes the rule. The ledger
`docs/research/practice/software_testing.md` grades the test shapes, and none
of them passes:

- software_testing-44, folklore: "a suite must be mostly unit tests because
  the pyramid says so".
- software_testing-42, moderate: real suites do not follow the pyramid's
  proportions.
- software_testing-43, unsupported: component tests find more defects than
  end-to-end tests.

**Found by:** three gaps on 2026-11-02.

1. QUIZ-512: the domain owned "no bank means null progress", and no route test
   checked the wiring.
2. QUIZ-514: the frontend unit tests owned the double-click guard, and the e2e
   test ran the browser timing for one answer style of two.
3. The validator unit tests in `3e1d642` repeat cases that the CLI files in
   `scripts/e2e/` already own. They add no defect that the CLI cases miss.

**Why no script:** The cheapest proxy is a test title that appears in two
packages. On 2026-11-02 it found 2 titles, both in `domain/tests` and
`server/tests`. It catches none of the three gaps above, so it was rejected.

## H2. A higher layer checks the wiring, not a copy of the cases

Added on 2026-11-02. Split from H1.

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

**Evidence:** the same claims as H1.

**Found by:** QUIZ-512, QUIZ-514, and the validator unit tests in `3e1d642`,
as listed in H1.

**Why no script:** checks 2 and 3 are scripts, but not text scans. They stay
here until `verifying-tests` ships them.
