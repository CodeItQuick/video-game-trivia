# An environment stub must decide the assert

Added on 2026-11-02.

**Rule:** A test that sets an environment variable must fail when the
variable has its other value. If the assert holds either way, the stub decides
nothing, and the test checks less than its setup claims.

**Apply it:** If the variable that this test sets had its other value, set or
unset, would the test still pass? Read the code that reads the variable, not
only the test. If yes, it is a defect. If no, the value is a controlled input:
make sure that a hook puts it back.

**Example:** `server/tests/claim.test.js` "refuses a caller whose token does
not verify" stubs a tenant and asserts 401. With the tenant, a bad token gets
401 from `identity.refused` (`server/src/app.js:398`). Without it, the same
request gets 401 from `!tokens.configured` (`:405`). So the test passes if the
stub is lost.

**Backed in code:** the `environment` warning in
`.claude/skills/writing-tests/scripts/validate-tests.mjs` finds
`process.env` in a test body. It exempts a whole file that calls `stubEnv`,
so a stub that decides nothing does not show.

**Evidence:** software_testing-83 (strong) says that a test that reads the
environment is non-deterministic. That claim backs the rule "no raw
`process.env` in a test", which is an Invariant in `SKILL.md`. No claim grades
this question. software_testing-59 (moderate) grades the detector.

**Found by:** QUIZ-523. The two 401 tests in `server/tests/claim.test.js`.
`cbc15b7` replaced each write with `vi.stubEnv` and fixed the leak, but it
kept the asserts, so the defect survives at HEAD.

**Why no script:** the past hits on 2026-11-02, from snapshots of `53ead59^`
to `cbc15b7`:

| Class | Count |
|---|---|
| Controlled set, restored by a hook | 8 |
| Controlled set, restored in the body | 4 |
| Restore line in the body | 6 |
| Defect: the assert holds on both values | 4 |

22 hits are 11 tests. The script is right 4 times in 22. Only the code that
reads the variable shows whether the assert depends on it. A first pass that
read the tests alone found no defect.
