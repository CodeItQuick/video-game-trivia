---
name: verifying-tests
description: Use when asking whether the tests actually verify anything — running coverage or mutation testing, reading a coverage report, deciding what an untested file or a surviving mutant means, or before trusting a module you are about to change. Also use when a suite is green and a bug shipped anyway, or when someone proposes a coverage target.
---

# Verifying Tests

## Overview

Coverage answers "did any test execute this line". Mutation answers "would any
test notice if this line changed". They are not the fast and slow versions of
one check; the second is the question you actually care about, and the first is
a cheap way to find code no test reaches at all.

This repo has the proof. `server/tests/app.test.js:137` wrapped four assertions
in `if (body.correctAnswer === false || ...)`. On a run where the answer was
correct it asserted nothing — and every line it touched was still covered.
Coverage graded that file green for as long as it existed.

**Confirmed baselines**, measured 2026-08-29:

| | |
|---|---|
| `domain` headline statements | 81.6% |
| `domain` logic-only statements | 88.1% across 22 files |
| `domain/src/statistics.ts` | 3.92% statements, 0% branches |
| `leadership-questioner.ts` mutation score | 62.93% — 129 killed, 43 survived, 33 uncovered |
| `work-style-questioner.ts` | 96% statements, but 68.18% mutation — 27 survivors |
| Mutation cost | 6 to 11 seconds for one file |

The second questioner is the sharper illustration: its tests were rewritten the
same day, it covers 96% of statements, and a third of its mutants still live.

**The headline is inflated and should not be quoted.** 62 of the 83 files in
`domain`'s coverage report are question banks: arrays of literals that any suite
"covers" by importing them. `scripts/weakest-covered.mjs` drops those and the
test support modules, which is why the honest figure is the second row.

**A survivor from that mutation run**, on a line with full coverage:

```
- const sVsC = this.styleScores.SC >= 0 ? 'S' : 'C';
+ const sVsC = true ? 'S' : 'C';
```

Three tests execute that line. None distinguishes the two branches, because the
assertion is `expect(style[3]).toMatch(/[SC]/)` — true either way. That is what
mutation buys and coverage cannot.

## When to Use

- "How well tested is this?", "what should I add tests for?"
- Before changing a module you did not write and do not trust
- After making a previously-vacuous test assert something, to see what else hides
- Someone proposes a coverage percentage as a gate

Not for: deciding the shape of a test — `writing-tests` owns that. Also not for
end-to-end confidence: `npm run e2e` answers "does the app work", which neither
of these does.

## The seam with `writing-tests`

| This skill | `writing-tests` |
|---|---|
| Do the tests verify anything? | Is this test honestly written? |
| Coverage and mutation reports | The text of a test file |
| Finds what is untested | Finds what is untestable-by-construction |
| `scripts/weakest-covered.mjs`, Stryker | `.claude/skills/writing-tests/scripts/validate-tests.mjs` |

They meet at the vacuous test. `writing-tests` catches it by shape — an `if`
around an `expect`. This skill catches it by consequence — a mutant nothing
kills. Run the cheap one first.

## Scope

**In:** coverage and mutation runs for `domain`, `frontend` and `server`, and
what to do with a gap.

**Out:** end-to-end confidence, and what a test should assert.

**Deferred:** wiring these into CI, and any score threshold. QUIZ-044 is skipped
by decision, so these run locally on demand. Deferred on 2026-08-29 with a
reason that outlasts the CI decision: a mutation threshold is met most cheaply
by weak assertions that kill mutants without meaning anything, so a number in a
pipeline buys less than a person reading survivors.

## Invariants

- **Coverage is a filter, never a grade.** It finds files no test reaches. It
  cannot tell you a reached file is tested, and in this repo it has already
  failed to.
- **Read the logic-only figure.** Question banks and generated tables make the
  headline meaningless. `weakest-covered.mjs` excludes `*_questions/`,
  `generated/` and `tests/`.
- **Never gate on a mutation score.** The cheapest way to raise it is a test
  that kills a mutant without asserting anything a reader would recognise.
  Survivors are a reading list, not a debt.
- **Mutate one file at a time.** Eleven seconds for `leadership-questioner.ts`;
  the whole of `domain/src` is a different order of magnitude, and a wall of
  survivors gets skimmed rather than read.
- **A surviving mutant is a question, not a defect.** Four answers are all
  valid: the mutant is equivalent, the test is missing, the behaviour is
  genuinely unspecified, or the code is dead and should go.
- **Check for an equivalent mutant before writing anything.** Some survivors
  cannot be killed, because the mutation does not change behaviour. Proving that
  costs a minute; chasing one costs an afternoon and ends in a test that asserts
  an implementation detail to no purpose.

## Running them

Stryker and `@vitest/coverage-v8` are installed and configured in all three
packages. Neither has an npm script yet — see QUIZ-056.

```bash
# Coverage: seconds. Run it whenever you want to know what is untouched.
cd domain && npx vitest run --coverage --coverage.reporter=json-summary
node ../.claude/skills/verifying-tests/scripts/weakest-covered.mjs domain

# Mutation: one file, about ten seconds. Run it on code you are about to trust.
cd domain && npx stryker run --mutate src/<file>.ts --buildCommand "" --reporters clear-text
```

**Two traps, both hit on the first run here.**

`buildCommand` in `stryker.config.json` is `npm run build`, which is
`node ../scripts/generate-citations.mjs --check && tsc`. Stryker copies the
package into `.stryker-tmp/` and runs it there, where `../scripts` does not
exist, so every run dies with `MODULE_NOT_FOUND`. Passing `--buildCommand ""`
works because the vitest runner transpiles TypeScript itself.

`.stryker-tmp/` survives a failed run, and vitest then collects the sandbox copy
as well as the real tests — every test executes twice and the coverage report
lists both. Delete it before trusting a coverage number.

## Process

Work **one package per invocation**, and within it one file at a time for
mutation.

### 1. Coverage first, for the map

```bash
cd <package> && npx vitest run --coverage --coverage.reporter=json-summary
node ../.claude/skills/verifying-tests/scripts/weakest-covered.mjs <package>
```

The output is the list of files nothing reaches. That is a fact, and it needs no
mutation run to act on.

### 2. Mutation on one file, for the truth

Pick a file you are about to change or about to trust. Not the weakest one from
step 1 — a file at 4% needs tests, not analysis.

### 3. Classify every survivor

Four buckets, and **equivalent goes first** because it is the only one where the
right action is to write nothing:

| Bucket | What it means | What to do |
|---|---|---|
| **Equivalent** | The mutation cannot change behaviour | Nothing. Note it so the next run does not re-litigate it |
| **Dead code** | Nothing reads the mutated value | Delete the code, not add a test |
| **Missing test** | Real behaviour nobody checks | Write the test the behaviour deserves |
| **Unspecified** | The code does something nobody decided | Decide first, then test |

Write the answer down per survivor before writing any test; a list worked top to
bottom produces tests aimed at the mutant rather than at the behaviour.

**Worked example**, from `work-style-questioner.ts` on 2026-08-29 — 68.18%
score, 27 survivors, against 96% statement coverage on the same file:

```
- const MIN_RAW_FACTOR_SCORE = QUESTIONS_PER_FACTOR * LOWEST_WEIGHT;
+ const MIN_RAW_FACTOR_SCORE = QUESTIONS_PER_FACTOR / LOWEST_WEIGHT;
```

Equivalent. `LOWEST_WEIGHT` is 1, so both are 11. Unkillable by construction.

```
- question: new Question(raw.question, LIKERT_ANSWERS, 0, [raw.factor]),
+ question: new Question(raw.question, LIKERT_ANSWERS, 0, []),
```

Dead. `getCurrentQuestionTags()` returns `[this.currentQuestion.factor]` from
the wrapper and never reads the `Question`'s tags, so the argument has no
reader. A test here would pin down something that should be deleted (QUIZ-057).

```
- if (next) ordered.push(next);
+ if (true) ordered.push(next);
```

Also dead, and less obvious: every factor holds exactly `QUESTIONS_PER_FACTOR`
questions and the loop runs exactly that many rounds, so the pool cannot run dry
and the guard cannot fire.

The remaining survivors split into missing tests — the `?? ''` answer fallbacks,
`currentQuestion?.factor` before any question is asked, the unasserted slots of
`EMPTY_DISPLAY` — and two unspecified: the Fisher-Yates bounds, where the tests
assert the order varies and holds the same set, but never that a shuffle
produces a valid permutation.

### 4. Stop

Report the numbers and the classified survivors, and **wait**. Do not write the
tests in the pass that found the gaps.

The default outcome is a list. Adding tests changes what the suite guarantees,
and a test written to kill a specific mutant is exactly the kind that should be
read slowly.

## Common Mistakes

- **Quoting the headline coverage.** 81.6% here is mostly question banks. The
  logic-only figure is 88.1%, and one file inside it is at 3.92%.
- **Treating coverage as the fast mutation test.** They answer different
  questions. The vacuous `app.test.js` tests were fully covered and verified
  nothing.
- **Setting a mutation-score target.** It is met most cheaply by assertions
  nobody would write on purpose. Read survivors instead.
- **Running Stryker across a whole package.** Minutes instead of seconds, and a
  survivor list long enough that it gets skimmed.
- **Writing a test to kill the mutant.** Write the test the behaviour deserves,
  then check the mutant died. Aiming at the mutant produces a test that asserts
  an implementation detail.
- **Forgetting to delete `.stryker-tmp/`.** Vitest picks it up, runs everything
  twice, and the coverage report counts the sandbox.
- **Treating a 4%-covered file as a mutation target.** `statistics.ts` does not
  need a survivor list; it needs tests. Mutation is for code that already has
  them.
- **Writing a test for an equivalent mutant.** `11 * 1` and `11 / 1` are the
  same number, and no assertion can tell them apart. Check whether the mutation
  can change behaviour at all before deciding it is a gap — it is the first
  question, not the last.
- **Treating dead code as a missing test.** Two survivors here were unread
  values and an unreachable guard. A test would have frozen both in place; the
  fix is deletion.
