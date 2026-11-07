# Where each heuristic was found in this repository

This file holds the provenance of each heuristic in this repository. The
heuristic files in `writing-tests/references/` are portable, so they cannot
carry it. The provenance is the defect that found each heuristic, with its
file paths, ticket ids, commits and dated snapshot ranges. The text under each
heading is a verbatim copy of the fields that the heuristic file held before
the move.

## an-assert-that-can-fail.md

Added on 2026-11-02.

**Example:** before `cede45e`, `e2e/motion.spec.ts:82` held
`expect(s.animationName ?? s.duration).toBeTruthy()`. The object has the key
`name`, not `animationName`, so `??` always gave `duration`, a string such as
`'0s'`. A string is truthy, so the assert could not fail.

**Backed in code:** the `weak` warning in
`$HOME/.claude/skills/writing-tests/scripts/validate-tests.mjs` finds eight weak
matcher shapes and a boolean collapsed by `every`, `some` or `has`. It does not
flag `toBeTypeOf`, `expect.any(String)`, `expect.stringMatching(/./)` or
`not.toHaveLength(0)` (QUIZ-529).

**Found by:** QUIZ-527. `domain/tests/leadership-questioner.test.ts:15`,
"never runs out of questions during a sitting", reads the categories. A dry
pool still gives a category, so blank stems go unseen. It survives at HEAD.
The count also found the `motion.spec.ts:82` assert above, and QUIZ-528.

**Why no script:** 114 distinct asserts on 2026-11-02, from snapshots of
`85a3eb6` to `726cd91`:

| Class | Count |
|---|---|
| Uncontrolled: the exact value comes from a random draw or the clock | 31 |
| Collapsed: the predicate is right, and a failure shows only `false` | 27 |
| Knowable: the test fixes the exact value and checks less | 23 |
| Contract: presence, sign or range is the whole promise | 15 |
| Guard: a later assert checks the same subject exactly | 10 |
| Vacuous, carried: cannot fail, but another assert checks the title | 5 |
| Defect: cannot fail, or the title names a property that nothing checks | 3 |

Two independent tables agreed on 57 of 114. The split was the defect bar.
"A realistic wrong value passes" is the warning's own target, and it holds for
almost every knowable hit. The bar here is narrower: the assert cannot fail,
or the title names a property that nothing checks.

The collapsed hits are the exception: the script was right on 27 of 30. That
part can become its own validator section.

## console-line-that-checks-nothing.md

Added on 2026-11-02.

**Found by:** QUIZ-509. Before `7543cd2`, the test "scale on press, and not
under reduced motion" in `e2e/motion.spec.ts:66` computed `reduced` and only
logged it. Nothing asserted reduced motion. The same count found two partial
checks in the same file, at `:59` and `:80`. All three are fixed at HEAD.

**Why no script:** the past hits on 2026-11-02, from snapshots of `7543cd2^`
to `cede45e`:

| Class | Count |
|---|---|
| Echo: an assert checks the whole printed value | 5 |
| Input dump: prints an input, and the asserts check the named part | 1 |
| Partial: a printed field that the title names, and no assert checks it | 2 |
| Probe only: printed, never asserted | 1 |

The script is right 3 times in 9. It cannot match a printed value to the
asserts that check it, or to the test title.

## control-flow-in-a-helper.md

Added on 2026-11-02. The first heuristic from a validator section.

**Example:** before `be5a2f5`, a setup helper in
`server/tests/role-test-crediting.test.js` held:

```js
if (!body.gameInstanceMade) return body;
```

A refused start returned quietly. The test "records answers against the
branches, not against backend-developer" then asserts that `own.size` is 0. It
is 0 when nothing ran, so the test passes with no setup.

**Backed in code:** the `helper` warning in
`$HOME/.claude/skills/writing-tests/scripts/validate-tests.mjs` finds the
candidates. It reads spec files only, so a helper in `support/` is not
scanned (QUIZ-519). The `hookFlow` warning finds the same shape in a hook.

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

## environment-stub-decides-the-assert.md

Added on 2026-11-02.

**Example:** `server/tests/claim.test.js` "refuses a caller whose token does
not verify" stubs a tenant and asserts 401. With the tenant, a bad token gets
401 from `identity.refused` (`server/src/app.js:398`). Without it, the same
request gets 401 from `!tokens.configured` (`:405`). So the test passes if the
stub is lost.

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

## expected-value-is-not-a-formula.md

Added on 2026-11-02.

**Example:** `domain/tests/game.test.ts:641`, "rounds a share that does not
divide evenly", reads `worth` from a random junior draw, MMR 40 to 60. It
expects `Math.round(worth * 0.333)`, the formula at `domain/src/game.ts:95`.
A `Math.floor` mutant passes on 19 of the 50 junior questions, and a
`Math.ceil` mutant passes on the other 31.

**Found by:** QUIZ-536, the rounding test above. It survives at HEAD. QUIZ-537
holds two tests that check less than their titles, and a sibling test covers
each:

- `domain/tests/branch-rating.test.ts:19` says "six", and
  `400 * THRESHOLD_TOP_TIER_QUESTIONS` passes for any value of the constant.
  `:29` asserts the literal 2400.
- `domain/tests/game.test.ts:819` says "as a gain", and no assert checks the
  sign. `:628` checks a positive gain.

Two relation defects lived only on the `sleak/frontend-audit` branch, at
`5819a04`: `40 - gotRight` in `server/tests/returning-player.test.js:84`, and
`first.questionsRemaining - gotRight` in
`server/tests/role-test-crediting.test.js:150`. The draw was not seeded, so a
sitting with ten wrong answers gave 0, and a server that never decrements
passed. Neither reached main. HEAD asserts the literal 30 and a seeded
`first.questionsRemaining - 10`.

**Why no script:** 14 hits on 2026-11-02. 11 were live, and 3 came from
snapshots of the 41 commits that `git log -G` found, from `2141338` to HEAD.
The 2 false hits were `ordered[i - 1]?.factor` in
`domain/tests/work-style-questioner.test.ts` before `f04de7a`, and the sort
comparator at `domain/tests/game.test.ts:702`. QUIZ-538 holds them.

## expected-value-is-not-the-input.md

Added on 2026-11-02.

**Example:** `server/tests/app.test.js:484-492` sends `origin: DEV_ORIGIN`,
and the dev tests expect `access-control-allow-origin` to be that same origin.
If `server/src/app.js:41` becomes `origin: true`, `@fastify/cors` reflects any
origin. The request still sends the dev origin and gets it back, so both tests
pass. A request from another origin tells the two apart.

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

## one-behavior-per-test.md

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
- **An e2e journey:** a browser setup takes seconds, so one test walks the flow
  with one setup. A test that runs the full setup twice is two tests.

**Evidence:** No graded claim covers one behavior per test. `SKILL.md` keeps
arrange/act/assert and one assertion per test under "Still out".

**Found by:** QUIZ-517. Three domain tests check two behaviors each. In
`domain/tests/mbti-questioner.test.ts:25`, a failure on guess 1 stops the test
and hides guesses 2 and 3. The `longTest` count found QUIZ-525:
`e2e/motion.spec.ts:60` checks the staged entry, then reloads and replays the
whole game for reduced motion.

**Why no script:** On 2026-11-02 a script counted the tests that assert, act,
then assert again, in `domain/tests`, `server/tests` and `frontend/test`. It
found 19 of 1,126 tests, and only 3 were real splits:

| Class | Count |
|---|---|
| False hit: the act only reads, for example `JSON.parse(res.body)` | 8 |
| Guard | 5 |
| Sequence | 3 |
| Real split | 3 |

The `longTest` hits, from `53ead59` to HEAD and sampled before it: 11 long
bodies. 4 were driving steps, 2 inline arrangement, 2 comments and blank
lines, 1 an e2e journey, 1 one act with two claims, and 1 a real split.

A rule that is right 3 times in 19 is noise. If the rule skips plain reads, it
is right 3 times in 11, and that is still noise. Whether the second act needs
the first result is a judgment about the code.

## one-name-one-job.md

Added on 2026-11-02.

**Example:** `branch` in `domain/tests` builds a `Branch`. `branch` in
`frontend/test` builds a track payload row with `built`, `rating` and
`progress`. Two layers, two shapes, so it was a clash, and `8d43e5c` renamed
one to `branchOf`.

**Backed in code:** the `sameName` warning in
`$HOME/.claude/skills/writing-tests/scripts/validate-tests.mjs` finds one function
name with two bodies in spec files. The `copied` failure finds identical
bodies, but it misses a copy in `function` and arrow form, and a copy that
differs only in types (QUIZ-529).

**Found by:** QUIZ-518. Before `be5a2f5`, `sit` in `server/tests/requeue.test.js`
failed loudly on a refused start, and `sit` in
`server/tests/returning-player.test.js:38` returned quietly. "Which one is
right?" points at the loud copy, and that reaches the defect without a read of
the callers.

**Why no script:** 12 names on 2026-11-02, 8 from snapshots of `afd528a^` to
`be5a2f5` and 4 at HEAD in `support/`:

| Class | Count |
|---|---|
| Name clash: one name, two jobs | 6 |
| Drifted copy: one job, two bodies | 2 |
| Missed copy: the same code in another syntax or with other types | 3 |
| Defect: a drifted copy whose difference lets a test pass with less | 1 |

The script is right 1 time in 12. It cannot tell one job from two.

## owning-layer.md

Added on 2026-11-02.

**Rule:** Put all the cases for a behavior in the lowest layer that can
observe it. The layers, from lowest to highest, are `domain/tests`,
`server/tests`, `frontend/test` and `e2e`. The number of tests at each layer
follows from where the behaviors live. Do not aim for a shape.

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

## wait-before-a-held-read.md

Added on 2026-11-02.

**Found by:** `e2e/accessibility.spec.ts:102` before `83fbef2`. A
`page.evaluate` ran right after `goto`, but `main.ts` mounts the app in
`installAuth0(app).finally(…)`. With a tenant set, the mount comes after
`load`, so the read raced the mount. Two more defects came from this count,
and other sections also found them: a read after `waitForTimeout(400)` at
`:66`, and an 80 ms transition probe in `e2e/motion.spec.ts:19`.

**Why no script:** the past hits on 2026-11-02, from snapshots of `ef93af3`
to `cede45e`:

| Class | Count |
|---|---|
| Race: nothing waits for the state before the read | 1 |
| Waited only by a fixed sleep | 1 |
| Transient sample: the read wants one moment of a transition | 1 |
| Waited by an earlier step that the validator cannot see | 3 |
| Locator read of a value fixed once the element attaches | 1 |

The script is right 3 times in 7. It cannot see that a helper such as
`playToGameOver` ends on a visible element, so it cannot tell a waited read
from a race.

## wiring-not-a-copy.md

Added on 2026-11-02. Split from `owning-layer.md`.

**Backed in code:** three checks. None of them is a script yet.

1. Every route in `server/src/app.js` has a server test. A text scan found 12
   of 12 on 2026-11-02. No script runs it.
2. Branch coverage on the route handlers. It catches QUIZ-512, because the
   `null` branch at `server/src/app.js:554` runs in no test. This needs a test
   run, so it belongs to `verifying-tests`.
3. Mutation testing, per test. A test that kills no mutant that another test
   misses is a copy. This needs a test run, so it belongs to `verifying-tests`.

**Found by:** QUIZ-512, QUIZ-514, and the validator unit tests in `3e1d642`,
as listed in `owning-layer.md`.

**Why no script:** checks 2 and 3 are scripts, but not text scans. They stay
here until `verifying-tests` ships them.
