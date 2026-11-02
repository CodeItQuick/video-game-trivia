# One test checks one behavior

Added on 2026-11-02.

**Rule:** A test checks one promise that the code makes. It can use many
asserts to check that one promise. Split a test by behavior, never by the
number of asserts.

Three shapes have more than one act and are still one behavior:

- **Sequence:** the next step needs the state that the last assert checked.
  `server/tests/branch-progress.test.js:61` adds 250 after a clamp to 0, and
  gets 250 only because the clamp held.
- **Guard:** the first assert checks a precondition, then the test acts.
  `server/tests/session-store.test.js:45` checks that the store is empty before
  it counts two sessions.
- **An e2e journey:** a browser setup takes seconds, so one test walks the flow.

**Apply it:** Does the second act need the result of the first assert? If the
answer is yes, keep one test. If the answer is no, split it.

**Backed in code:** nothing. The rule is not "fewer asserts". The ledger grades
that rule against: software_testing-97 (strong) says that more assertions find
more faults.

**Evidence:** No graded claim covers one behavior per test. `SKILL.md` keeps
arrange/act/assert and one assertion per test under "Still out".

**Found by:** QUIZ-517. Three domain tests check two behaviors each. In
`domain/tests/mbti-questioner.test.ts:25`, a failure on guess 1 stops the test
and hides guesses 2 and 3.

**Why no script:** On 2026-11-02 a script counted the tests that assert, act,
then assert again, in `domain/tests`, `server/tests` and `frontend/test`. It
found 19 of 1,126 tests, and only 3 were real splits:

| Class | Count |
|---|---|
| False hit: the act only reads, for example `JSON.parse(res.body)` | 8 |
| Guard | 5 |
| Sequence | 3 |
| Real split | 3 |

A rule that is right 3 times in 19 is noise. If the rule skips plain reads, it
is right 3 times in 11, and that is still noise. Whether the second act needs
the first result is a judgment about the code.
