# The expected value is not the input

Added on 2026-11-02.

**Rule:** A name that is the input of a test must not also be its expected
value. If one name is both, the test cannot tell the rule from an echo of its
input.

**Apply it:** Is this name also the input that produces the result? If yes,
add a case whose input differs from the value that it expects. If no, the name
only hides the value: write the literal, with its source in a comment. Read
every use of the name in the file, not only the flagged line.

**Example:** `server/tests/app.test.js:484-492` sends `origin: DEV_ORIGIN`,
and the dev tests expect `access-control-allow-origin` to be that same origin.
If `server/src/app.js:41` becomes `origin: true`, `@fastify/cors` reflects any
origin. The request still sends the dev origin and gets it back, so both tests
pass. A request from another origin tells the two apart.

**Backed in code:** the `namedLiteral` warning in
`.claude/skills/writing-tests/scripts/validate-tests.mjs` finds a local name
that holds a literal and is used as the expected value. It reads only a
`const` in column 0.

**Evidence:** No graded claim covers a name against a literal as the expected
value. code_quality-23 (strong) is about full words against abbreviations, not
about this. software_testing-59 (moderate) grades the detector.

**Found by:** QUIZ-522. The `DEV_ORIGIN` echo survives at HEAD. `e73c205`
(QUIZ-516) changed the expected side to a literal and kept the input, so the
warning cleared and the echo stayed.

**Why no script:** the past hits on 2026-11-02, from snapshots of `dd2f776`
to `e73c205`:

| Class | Count |
|---|---|
| Hidden value: the name stands only for the expected literal | 5 |
| Echo: the same name is the input that produces the result | 2 |

All 7 hits are 2 names. The script is right on 2 of 7 for the echo. It cannot
see that a name feeds the request, because the request is built in a helper.
This is the local twin of the `importedExpected` failure, where the code and
the test read one constant.
