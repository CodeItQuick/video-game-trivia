# A branch in a helper is a defect only if a caller still passes on its other path

Added on 2026-11-02. The first heuristic from a validator section.

**Rule:** Control flow in a helper is usually a driving step, a default or a
fake. It is a defect when one of its paths lets a calling test assert less, or
assert something else, and still pass.

**Apply it:** If this branch took its other path, would a test that calls the
helper assert less, or assert something else, and still pass? If yes, it is a
defect. If no, it is a driving step, a default or a fake. Read the callers,
not only the helper. A quiet `return` in setup is a yes when a caller asserts
an absence. For a `beforeEach` or `beforeAll` hook, the callers are the tests
in its block.

**Example:** before `be5a2f5`, a setup helper in
`server/tests/role-test-crediting.test.js` held:

```js
if (!body.gameInstanceMade) return body;
```

A refused start returned quietly. The test "records answers against the
branches, not against backend-developer" then asserts that `own.size` is 0. It
is 0 when nothing ran, so the test passes with no setup.

**Backed in code:** the `helper` warning in
`.claude/skills/writing-tests/scripts/validate-tests.mjs` finds the
candidates. It reads spec files only, so a helper in `support/` is not
scanned (QUIZ-519). The `hookFlow` warning finds the same shape in a hook.

**Evidence:** No graded claim covers the rule. software_testing-59 (moderate)
grades the detector: heuristic smell tools misclassify over 70% of instances.

**Found by:** QUIZ-518. Two setup helpers returned quietly on a refused start,
in `server/tests/returning-player.test.js` and
`server/tests/role-test-crediting.test.js`. `be5a2f5` cleared the warning by a
move into `server/tests/support/sittings.js` `sitQuestions`, which does not
check the start. The defect probably survives there.

**Why no script:** the past hits on 2026-11-02, from snapshots of the fix
commits `08662ca^` to `be5a2f5`:

| Class | Count |
|---|---|
| Driving step: a fixed-count loop that steps the app or seeds a store | 10 |
| Default: `??` or a default that fills an omitted argument | 8 |
| Caller switch: a branch on a parameter that each test fixes | 6 |
| Fake: a stub that picks a reply by request or call count | 3 |
| System reply: a poll-until loop that throws at its cap | 2 |
| Formula: a branch inside arithmetic | 1 |
| False hit: one ternary reported again for each nested helper (QUIZ-520) | 2 |
| Defect | 2 |

`hookFlow` had 1 hit in all of history, at `server/tests/app.test.js:533`: a
loop that seeds four sittings. Every test in its block asserts an exact id
list, so the loop decides nothing. The script exempts 5 more hooks that only
restore `process.env`.

The script is right 2 times in 34 for `helper`. Only the callers show whether a path lets a
test pass with less, and the script reads the helper alone. A first pass that
read the helper alone missed both defects.
