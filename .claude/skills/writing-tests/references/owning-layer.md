# Each behavior has one owning layer

Added on 2026-11-02.

**Rule:** Put all the cases for a behavior in the lowest layer that can
observe it. The layers, from lowest to highest, are `domain/tests`,
`server/tests`, `frontend/test` and `e2e`. The number of tests at each layer
follows from where the behaviors live. Do not aim for a shape.

**Apply it:** Which is the lowest layer that can call the code and read the
result? That layer gets every case. `wiring-not-a-copy.md` says what the
layers above it add.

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
