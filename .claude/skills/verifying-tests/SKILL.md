---
name: verifying-tests
description: Use when asking whether the tests actually verify anything, and to close the gaps it finds — running coverage or mutation testing, reading a coverage report, deciding what an untested file or a surviving mutant means, then writing the missing tests. Also use before trusting a module you are about to change, when a suite is green and a bug shipped anyway, or when someone proposes a coverage target.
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
| `work-style-questioner.ts` before | 96% statements, but 68.18% mutation — 27 survivors |
| `work-style-questioner.ts` after | 78.79% mutation — 16 survivors, from four tests |
| Mutation cost | 6 to 11 seconds for one file |

**Re-measured 2026-08-30**, after QUIZ-056 wired `npm run coverage` and
`npm run mutate`. The 2026-08-29 row above is what the sweep started from, and
the numbers below are what the same commands report now.

| | |
|---|---|
| `domain` headline statements | 91.07% |
| `domain` logic-only statements | 93.8% across 23 files |
| `domain/src/statistics.ts` | 100% statements, 90% branches |
| `leadership-questioner.ts` mutation score | 97.84%, 4 survivors, 0 uncovered |
| `work-style-questioner.ts` mutation score | 81.54%, 12 survivors |
| The three files still under 80% statements | `game-runner.ts`, `display-messages.ts`, `game.ts` |

**Re-measured again 2026-08-30**, after a sweep of `domain` and `server`.

| | |
|---|---|
| `domain` logic-only statements | 97.7% across 28 files |
| `frontend` logic-only statements | 96.2% across 43 files |
| `server` logic-only statements | 96.5% across 10 files |
| The one file still under 80% in `domain` | `game-runner.ts`, and what is left is its readline prompter |
| `answered-questions.js` mutation score | 68.33% covered before four tests, 75.00% after |

**Exclusions are per package and they are not all in one place.** The
`NOT_LOGIC` list in `weakest-covered.mjs` drops question banks, generated
tables, test support, `.d.ts` and `*.definition.ts` — the last because
`frontend`'s fifteen quiz definitions are one-statement config objects that sit
at 100% and lift an unweighted mean. Everything else belongs in the package's
own `coverage.exclude`, so the headline is honest too: `server` excludes
`src/domain/dist/**`, which is the domain package built into it. Before that
exclusion, 92 of the 104 files in `server`'s report were another package's code
and four of them were the whole of its weak list.

The second questioner is the sharper illustration: its tests were rewritten the
same day, it covers 96% of statements, and a third of its mutants still lived.
Four tests moved it eleven points — not by chasing mutants, but by asserting
four behaviours nobody had written down: the full Likert scale rather than its
endpoints, a blank display once the sitting is exhausted, an empty category
before the first question, and that a shuffle returns a permutation rather than
merely the same set.

Always quote the pair. A score alone says nothing about whether the tests you
wrote were worth writing.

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
| `scripts/weakest-covered.mjs`, Stryker | `$HOME/.claude/skills/writing-tests/scripts/validate-tests.mjs` |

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
  headline meaningless. `weakest-covered.mjs` excludes `*-questions/`,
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

**`domain` runs in incremental mode** (QUIZ-925). `cd domain && npm run mutate -- src/<file>.ts`
keeps its results in `reports/stryker-incremental.json`, which is gitignored. A
second run reuses the result of each mutant whose source file and tests did not
change, so the survivor step can follow each feature. Measured on 2026-12-17:
`work-style-questioner.ts` took 57 seconds on the first run and 17 on the
second, with the same score. A file of 27 mutants took 8 seconds both times,
because the dry run is most of that time.

Add `--force` when something changed that is not the mutated file or a test
file: a module that the file imports, a test support module, a dependency or
the config. Incremental mode does not see those changes and reuses a stale
result. `npm run mutate -- src/<file>.ts --force` runs each mutant of that file
again and writes the new results.

**Three traps, all hit on a first run here.**

`buildCommand` in `stryker.config.json` is `npm run build`, which is
`node scripts/generate-citations.mjs --check && tsc && ...`. Stryker copies the
package into `.stryker-tmp/` and runs it there. The generator reads the ledgers
and a skill script through paths relative to the repo root, and those paths do
not exist in the copy, so every run dies with `MODULE_NOT_FOUND`. Passing `--buildCommand ""`
works because the vitest runner transpiles TypeScript itself.

`.stryker-tmp/` survives a failed run, and vitest then collects the sandbox copy
as well as the real tests — every test executes twice and the coverage report
lists both. Delete it before trusting a coverage number.

`vitest.related` cannot trace `server`'s tests to their source, because they
reach it through `createRequire` rather than an `import`. Every run exited with
`No tests were executed. Stryker will exit prematurely.` Fixed on 2026-08-30 by
setting `"vitest": { "related": false }` in `server/stryker.config.json`, so the
command above now works there unchanged. A new package written in the same style
will need the same line.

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

### 4. Write the missing tests

**This is part of the run, not a follow-up.** A survivor list handed over
without tests is half the job: the reader has to reconstruct the classification
before they can act on it, and by then the run has gone cold.

Write tests for the **missing test** and **unspecified** buckets only.

- **Equivalent** gets nothing. There is no test to write.
- **Dead code** gets nothing either — see the stop below.

Write the test the behaviour deserves, then check the mutant died. Aiming at the
mutant produces a test that asserts an implementation detail: it goes green, the
score rises, and nobody is better off.

An **unspecified** survivor needs the decision before the test. Say what the
behaviour should be, get agreement, then write it. Do not let the mutation
report choose.

Then re-run the suite and the mutation, and report the score before and after.

### 5. Stop before changing production code

Tests are additive; deleting code is not. Report the **dead code** survivors and
**wait**, with one line each on what has no reader and why.

Deleting is the right fix for them and a test would be the wrong one — freezing
in place something that should not exist. But it is a change to the system, not
to its tests, and it belongs to whoever owns that code. File it (QUIZ-057 is the
example) rather than doing it inside a testing pass.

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
- **Stopping at the survivor list.** The first run of this skill reported 27
  survivors and wrote nothing, which left the reader to redo the classification
  before they could act. Classify *and* write the tests; stop only at the code
  changes.
- **Reporting a score without the before and after.** "68.18%" says nothing on
  its own. The pair says whether the tests you just wrote were worth writing.
