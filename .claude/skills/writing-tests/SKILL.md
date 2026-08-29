---
name: writing-tests
description: Use when writing or revising a test in domain/tests, frontend/test, server/tests or e2e — especially when a test needs an if, a loop, a ternary or a try/catch to say what it means. Also use when a test passes but you cannot say which case it exercised, when a suite is green and a bug shipped anyway, or when reviewing a test file for shape rather than coverage.
---

# Writing Tests

## Overview

A test with a branch in it asserts different things on different runs. Green
then means "one of several things held", and red does not say which. The
extreme case is already in this repo, at `server/tests/app.test.js:137`:

```js
if (body.correctAnswer === false || body.correctAnswer === 'partial') {
    expect(typeof body.questionReview.questionText).toBe('string');
    // ...three more assertions
}
```

When the answer comes back correct, that test asserts nothing at all and passes.
It has been green since it was written, and it is not testing anything on a run
where the condition is false.

**Confirmed baseline:** `scripts/validate-tests.mjs` reported **68 branches or
loops inside test bodies across 7 of 16 test files** when this skill was
written, plus 11 in test-file helpers. `work-style-questioner.test.ts` alone had
26. Assume a test file has this until measured otherwise; it is the default
shape here, not an exception.

The same run reports **8 helpers defined in more than one spec file** — `HOST`
in four, `SESSION` in three, `mountAndFlush`, `mockFetchSuccess`, `startQuiz`
and `escapeForRegExp` in two each. Copies drift: a fix applied to one is
silently absent from the other, and neither file admits the other exists.

**The distinction the count cannot make.** Control flow that *drives* the system
is fine — answering 99 questions needs a loop. Control flow that *decides an
assertion* is not. The rule is therefore about `expect`, not about `for`:

> Every `expect` in a test must run on every pass of that test.

A loop that clicks is driving. A loop containing an `expect` whose subject
changes per iteration is deciding. An `if` around an `expect` is always deciding.

## When to Use

- Writing a new test anywhere in `domain/tests`, `frontend/test`, `server/tests`, `e2e`
- A test needs an `if`, a `for`, a ternary or a `try/catch` to express itself
- "This suite is green but the bug shipped"
- Reviewing a test file for shape rather than for coverage

Not for: deciding *what* to test, or whether coverage is sufficient. This skill
is about the shape of a test once you know what it should assert. Also not for
the quiz banks — a `RawQuestion` file is data, and `sharpening-quiz-questions`
owns it.

## The seam with `verifying-tests`

| This skill | `verifying-tests` |
|---|---|
| Is this test honestly written? | Do the tests verify anything? |
| The text of a test file | Coverage and mutation reports |
| Finds what is untestable-by-construction | Finds what is untested |
| `scripts/validate-tests.mjs` | `.claude/skills/verifying-tests/scripts/weakest-covered.mjs` |

They meet at the vacuous test: this skill catches it by shape, that one by
consequence. Run this one first — it is a regex, not a test run.

## The seam with `adding-a-quiz`

| This skill | `adding-a-quiz` |
|---|---|
| What shape should this test be? | Which files does a quiz need? |
| Any test file | The quiz's own tests, among the rest of the wiring |
| `scripts/validate-tests.mjs` | `.claude/skills/adding-a-quiz/scripts/validate-quiz.mjs` |

`adding-a-quiz` says a new quiz needs a factory test and a lobby-union update.
This skill says what those tests may look like.

## Scope

**In:** the shape of a test in `domain/tests`, `frontend/test`, `server/tests`
and `e2e` — whether every assertion runs, and where control flow may live.

**Out:** what to test and how much. Coverage is a different argument, and a
suite can be 100% covered and entirely vacuous, which is the failure this skill
exists for.

**Deferred:** naming, arrange/act/assert layout, fixture duplication, and the
rest of test craft. Deferred deliberately on 2026-08-29: those are judgment with
no measurable gate, and folding them in would turn a skill with a hard rule and
a number into a style guide that gets skimmed. Add them once this one has been
run and the 68 is coming down.

## Invariants

Check with `node .claude/skills/writing-tests/scripts/validate-tests.mjs`.

- **Every `expect` runs on every pass.** The whole rule. A test that can complete
  without reaching an assertion is a test that passes when the system is broken.
- **No `if`, `else`, `switch`, ternary or `||` fallback inside a test body.**
  Each one means the test does not know what it is asserting. `||` is included
  because `expect(a || b)` hides which of the two held.
- **No `try/catch` to assert a throw.** Use `expect(() => …).toThrow()`. A
  `try/catch` that forgets to fail in the no-throw path passes silently.
- **Loops may drive, never assert.** A `for` that clicks twenty-four times is
  fine. A `for` containing `expect` is a single test pretending to be twenty-four
  — when it fails you get one message and have to work out which iteration.
- **Parameterisation lives outside the test.** `for (const quiz of quizzes)
  test(...)` in a `describe` is correct and the validator never flags it: it
  produces twelve named tests, each straight-line, each failing on its own.
- **A driving loop is a named helper.** `playToGameOver(page, quiz)` reads as one
  step in the test. The same loop inline buries the assertions.
- **No helper is defined in two spec files.** The second copy is the defect, not
  the fifth. Two copies drift, and the file that has the stale one still passes.
- **Helpers live in `<test root>/support/`, not in a spec file.** A spec file
  holds tests. `e2e/support/quiz-catalog.ts` is the shape: named for its
  subject, importable, and impossible to copy by accident because importing is
  easier than retyping.

## Fixing the four shapes

**Conditional assertion** — the vacuous pass.

```js
// Passes when the answer is correct, asserting nothing.
if (body.correctAnswer === false) expect(body.questionReview.answers).toHaveLength(4);

// Assert the condition too, so a surprise is a failure.
expect(body.correctAnswer).toBe(false);
expect(body.questionReview.answers).toHaveLength(4);
```

If the condition genuinely varies, the test does not control its input. Fix the
setup, not the assertion.

**Loop containing expect** — one test pretending to be many.

```js
// One failure message for nine factors.
for (const factor of factors) expect(scores[factor]).toBeGreaterThan(0);

// Assert the whole shape at once: the message names the factor that differed.
expect(scores).toEqual({ patience: expect.any(Number), /* ... */ });
// Or parameterise, when each case deserves its own name.
for (const factor of factors) it(`scores ${factor}`, () => { /* ... */ });
```

**Ternary in an expectation** — the test computing the answer it wants.

```js
expect(score).toBe(isReversed ? 2 : 4);   // reimplements the code under test
```

Two tests, each with a literal. A test that computes its expectation passes when
the computation and the code are wrong in the same way.

**try/catch for a throw.**

```js
try { parse(bad); expect.fail('should have thrown'); } catch (e) { /* ... */ }
expect(() => parse(bad)).toThrow(/unparseable/);   // this instead
```

## Where helpers live

```
domain/tests/support/       frontend/test/support/
server/tests/support/       e2e/support/
```

One module per subject, named for what it provides rather than for being a
helper: `quiz-catalog.ts`, `candidate.ts`, `sittings.ts`, `mounting.ts`. A file
called `helpers.ts` becomes a junk drawer, because nothing is ever the wrong
place to put something.

**What moves.** Anything a spec file defines that is not a test: driving loops,
answer strategies, mount wrappers, fetch mocks, shared constants like `HOST`.

**What stays.** A one-line arrangement used by a single test, where naming it
would cost more than reading it. The test that says what it does in three lines
does not need a helper.

**The trigger is the second use, not the fifth.** `escapeForRegExp` is nine
identical lines in two e2e specs; it should have moved the moment the second
spec wanted it. Waiting for a third means the third is written by copying
whichever copy was nearest.

**Moving a helper out is not hiding it.** The validator warns on control flow in
helpers wherever they live — a support module gets read the same way, and a
conditional that decides an assertion is still a defect there. The reason to
move is reuse and a spec file that reads as a list of behaviours, never to quiet
the report.

## Process

Work **one test file per invocation**. A sweep across seven files produces
seven shallow rewrites and one enormous diff nobody reviews.

### 1. Measure

```bash
node .claude/skills/writing-tests/scripts/validate-tests.mjs <file>
```

Read every hit before changing anything. Some are driving loops that only need
moving into a helper; some are vacuous passes that have never tested anything.

### 2. Classify each hit

Driving or deciding. Deciding hits are defects and get fixed. Driving hits move
into a named helper, and the helper gets no `expect` that varies by iteration.

### 3. Stop

Report what each hit is and which are vacuous, and **wait**. Do not rewrite the
tests in the same pass that diagnosed them.

The default outcome of this skill is a classified list, nothing else. A test
rewrite arriving with its own justification gets far less scrutiny than one that
arrives after the justification has been accepted — and rewriting a test changes
what the suite guarantees, which is exactly the change that should be read
slowly.

### 4. Fix (only when asked)

One file. Apply the shapes above. Then run the suite that owns it:

```bash
cd domain && npm test -- --run        # or: cd server && npm test
cd frontend && npm test -- --run
npm run e2e                            # from the root
```

A rewrite that makes a previously-vacuous test assert something may go red. That
is the test finding a real defect, not a regression in your edit — read it before
you "fix" it.

## Common Mistakes

- **Deleting the condition instead of asserting it.** Removing `if (x)` and
  keeping the body makes the test fail on the other path, which looks like the
  same bug and is not. Assert `x`, then assert the body.
- **Moving a conditional into a helper to quiet the script.** The validator
  warns rather than fails on helpers precisely because that is where this hides;
  `e2e/lobby-smoke.spec.ts` currently has six such hits. A helper that decides an
  assertion is the same defect one function further away.
- **Reading a loop over cases as a driving loop.** Nine `expect`s in a `for` is
  nine tests wearing one name. The failure message is the tell: if it cannot say
  which case broke, it should have been nine tests.
- **Parameterising with a loop inside the test instead of around it.** Around it
  produces named tests that fail independently. Inside it produces one test that
  stops at the first failure and hides the rest.
- **Treating the 68 as a cleanup task.** It is a list of places the suite may not
  be testing what it claims. Work it one file at a time, when touching that file
  anyway.
- **Copying a helper into the second spec that needs it.** It is faster than
  extracting for exactly as long as it takes the two to diverge. `startQuiz` and
  `escapeForRegExp` were copied between two e2e specs the day they were written.
- **Naming the module `helpers.ts`.** Everything qualifies, so everything lands
  there, and nobody can tell from an import what they are getting. Name it for
  the subject.
- **Extracting a helper to quiet a warning.** The warning follows it into
  `support/`. A conditional that decides an assertion is a defect at any
  address; move helpers for reuse, fix them for correctness.
