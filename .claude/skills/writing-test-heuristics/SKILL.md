---
name: writing-test-heuristics
description: Use when adding a heuristic to .claude/skills/writing-tests/references/, when a validate-tests.mjs warning or info section has hits and no written question decides them, or when a testing rule of thumb is proposed and no ledger claim grades it. Also use when a heuristic file is missing a field, or names a validator section that no longer exists.
---

# Writing Test Heuristics

## Overview

The validator in `writing-tests` reports 15 judged sections: 13 warnings and 2
info. A judged section finds candidates, and a person decides each one. The
script cannot tell a driving loop from a deciding loop, or a guard assert from
a second behavior. That decision is the heuristic.

The first three heuristics came from ideas that the user had before any
count. Two of them went wrong at first:

- "Fewer asserts per test" was graded against by software_testing-97 (strong).
  Only the kernel, one behavior per test, survived (`84edef7`).
- The first owning-layer entry held two judgments and was split (`665ea5c`).

From now on, most heuristics come from the validator's judged sections, not
from an idea.

**Confirmed baseline:** `scripts/validate-heuristics.mjs` on 2026-11-02 found
**0 of 15 judged sections with a heuristic**. The live repo has 0 warnings and
7 info hits. A warning count of 0 does not mean that the hits were fixed. Two
runs, two different shapes:

- `helper`: 34 past hits and 2 defects. The fixes moved most hits into
  `support/`, which the validator does not scan (QUIZ-519). 71 are there
  today.
- `hookFlow`: 1 hit in all of history, a seed loop. No hook is in `support/`.
  The verdict was "not yet", and the section joined the `helper` heuristic.

A heuristic file has six fields: Rule, Apply it, Backed in code, Evidence,
Found by, and Why no script. `writing-tests/SKILL.md` defines them.

## When to Use

- "Write a heuristic for the `<section>` warning"
- "Turn this rule of thumb into a heuristic"
- The validator reports a warning, and you cannot say which question decides it
- `validate-heuristics.mjs` shows a section with "none yet"

Not for: adding or changing a validator section (that is `writing-tests`), or
fixing the tests that a count finds (file them with `maintaining-the-backlog`).

## The seam with `writing-tests`

| This skill | `writing-tests` |
|---|---|
| Which question decides each hit? | Is this test honestly written? |
| Writes `references/*.md` | Reads `references/*.md` before a new test |
| Counts and classifies hits | Reports hits |
| `scripts/validate-heuristics.mjs` | `.claude/skills/writing-tests/scripts/validate-tests.mjs` |

A heuristic whose proxy is right on most hits is a validator section. Hand it
to `writing-tests`.

## Scope

**In:** the 15 judged sections, and a rule of thumb that no ledger claim
grades.

**Out permanently:** the 12 failure sections. The script decides each hit, so
no person decides anything.

**Deferred:** heuristics for skills other than `writing-tests`. Deferred on
2026-11-02 until this skill writes one heuristic from a validator section.

## Invariants

Check with `node .claude/skills/writing-test-heuristics/scripts/validate-heuristics.mjs`.

- **Every heuristic file has the six fields.** The fields are what make an
  entry a heuristic and not a preference. "Found by" is the one that is
  dropped first.
- **"Backed in code" names its validator section key in backticks**, for
  example `` `helper` ``. The script reads the key to find which sections have
  a heuristic. A key that the validator renames fails, so the link cannot rot.
- **One judgment per file.** Two judgments in one file get one "Apply it"
  question that fits neither (`665ea5c`).
- **No heuristic without a real defect in "Found by".** If a count finds only
  driving steps, guards and false hits, the answer is "not yet". A section
  that joins an existing heuristic needs no defect of its own, because that
  file already has one.
- **The rule stays in `writing-tests`. The question moves here.** The rule is
  what the script flags. The question decides each flagged hit. One copy of
  each, so they cannot drift apart.

## Process

Work **one section or one idea per invocation**. Two at a time share one
classification pass, and the classes blur.

### 1. Measure

```bash
node .claude/skills/writing-test-heuristics/scripts/validate-heuristics.mjs
```

Pick one section with "none yet". For an idea with no section, go to step 3.

Read the files in `writing-tests/references/` first. A section can share a
question with a heuristic that exists: `hookFlow` asks the `helper` question
about the tests in a block, not the callers. Count it anyway. If the existing
question decides every hit, the section joins that file in step 7.

### 2. Read the rule

The section key appears in the CLI expected results, not in the case titles.
Find the cases by the result key or by the `describe` heading:

```bash
grep -rn "{ <key>:" .claude/skills/writing-tests/scripts/e2e/
grep -n "'<key>'" .claude/skills/writing-tests/scripts/e2e/validator-cli.mjs
```

The cases show what the script flags and what it passes. Then find every place
in `writing-tests/SKILL.md` that states the rule. For `helper` there were five,
plus a comment in the validator.

The pass cases carry no result key, so only the `describe` heading finds them.

If the prose and the CLI cases disagree, the cases are the behavior. File the
prose as a ticket (QUIZ-519 is the model), and classify against the cases.

Also read each warn case against the question that you expect. A warn case can
hold a second judgment. The `hookFlow` warn case
`if (process.env.CI) store.seed(fixtures)` fails off CI, so it does not pass
quietly. Its fault is a setup that depends on the machine (QUIZ-521).

### 3. Check the ledger

Search for the words of the shape (for `hookFlow`: `beforeEach`, `setup`,
`fixture`, `hook`), and also for `smell`, `heuristic` and `detector`:

```bash
grep -n -i -E "<shape words>|smell|heuristic|detector" docs/research/practice/software_testing.md docs/research/practice/code_quality.md
```

- A claim grades the idea against: drop it, or keep only the part that the
  claim does not touch.
- A claim supports it: it belongs in the Invariants of `writing-tests`, not in
  `references/`.
- A claim grades the detector, not the idea: software_testing-59 says that
  smell detectors misclassify over 70%. Put it in "Why no script". It does not
  grade the heuristic.
- No claim touches it: continue.

### 4. Collect the hits

Live hits:

```bash
node .claude/skills/writing-tests/scripts/validate-tests.mjs --info
```

Past hits: a diff shows a helper move, not the line that the validator
flagged. Run today's validator on a snapshot of each fix commit and its parent
instead:

```bash
git archive <commit> domain/tests frontend/test server/tests e2e | tar -x -C <scratch dir>
(cd <scratch dir> && node <repo>/.claude/skills/writing-tests/scripts/validate-tests.mjs)
```

Start from the parent of the earliest fix, and step forward. The drop between
two snapshots names the commit that cleared each hit.

On an old commit, `git archive` fails if one of the four folders did not exist
then. Keep only the folders that `git cat-file -e <commit>:<folder>` finds.

For each cleared hit, ask: did the fix remove the hit, or move it out of the
scanned files? A move into `support/` clears the warning and keeps the code.

Hits that the script exempts are out of the population, as the failure
sections are, because the script decides them. Record their number. For
`hookFlow`, 5 `process.env` restores were exempt.

**If you find fewer than five hits, widen the search once:**

- Snapshots from before the section existed. Today's validator reads them
  correctly. Sample every 40th test commit.
- The `support/` modules, copied into the scratchpad as spec files.

Five is a choice, not a measure: a class table of one row cannot test a
question. If the wider search still finds fewer than five, report the count
and "not yet".

For an idea with no section, write a scratch count in the scratchpad, not in
the repo. Record the number of tests that it scanned and the number of hits.

### 5. Classify the hits

Name the classes before you read a hit, and always include **false hit**. A
false hit is a call that only reads (8 of 19 in the one-behavior count were
`JSON.parse(res.body)`), or a duplicate report of one line (QUIZ-520). You may
revise the classes once, after a first read. Record what you added. The
`helper` run added three classes this way.

Classify each hit as it was before the fix, then check what the fix did. A
cleared warning is not a fixed defect: `be5a2f5` cleared a quiet-return guard
and kept the vacuous pass (QUIZ-518).

**Read the callers, not only the flagged span.** The span alone hid a dead
ternary and a `?? 0` that ends a loop. A quiet `return` in setup is a defect
only when a caller asserts an absence, and only the caller shows that.

The work scales with the number of helpers, not hits: 34 hits were 20 helpers
and about 480 lines. For more than about ten hits, give a subagent the hit
list, the flagged bodies, their callers, the snapshot path, and the classes.
Tell it to be strict. Classify the same hits yourself, compare the two tables,
and read every hit where they differ. In the `helper` run, the subagent found
both defects and the first pass found neither.

### 6. Stop

Report the table of classes and counts, the proposed "Apply it" question, and
the real defects, with whether each one survives at HEAD. **Do not write the
heuristic file in this pass.** If there is no real defect, report "not yet"
and stop.

A past defect counts in "Found by" if it was real when the test ran. If it
probably survives at HEAD, say so and file it in step 7.

### 7. Write (only when asked)

- If the section joins a heuristic that exists, add its key to that file's
  "Backed in code" and its count to "Why no script". Write no new file.
- Otherwise write one file in `writing-tests/references/`, named for the rule.
- Fill the six fields. "Backed in code" names the section key, or says
  "nothing". "Why no script" gives the class table and what the script cannot
  decide.
- Move the deciding question out of `writing-tests/SKILL.md` into the file,
  and leave a link where it was. For `helper`, it is in step 2 of that skill's
  Process, "Classify each hit", not in an Invariant. For `hookFlow` there was
  no question to move: the text says only "as in a helper".
- File the real defects and any prose that disagrees with the CLI cases, with
  `maintaining-the-backlog`. Do not fix them.

### 8. Validate and commit

```bash
node .claude/skills/writing-test-heuristics/scripts/validate-heuristics.mjs
node .claude/skills/writing-process-skills/scripts/validate-skill.mjs .claude/skills/writing-tests
node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs
```

Commit as `. d`. The heuristic changes no program behavior.

## Common Mistakes

- **Writing the heuristic from what you already believe.** "Fewer asserts"
  felt true, and software_testing-97 (strong) says the reverse. Step 3 comes
  before the count for this reason.
- **Two judgments in one file.** The owning-layer entry also held "check the
  wiring, not a copy". It was split a commit later (`665ea5c`).
- **A count with no false-hit class.** Without it, 19 hits read as 19 defects.
  The real number was 3.
- **Reading a warning count of 0 as "fixed".** The `helper` hits moved into
  `support/`, which the validator does not scan. 71 are there today.
- **Grepping the section key for its cases.** `grep -rn helper` matched about
  40 lines in 6 files, with `helperAmbient`, `helperSleep` and `copied`. The
  cases sit under their `describe` heading.
- **Collecting past hits from diffs.** A diff shows a helper move, not the
  flagged line. Snapshots of the fix commits gave the exact 34.
- **Classifying a helper without its callers.** The first pass classed the
  quiet-return guard by the helper alone, and missed both defects.
- **Trusting one classification.** Compare two independent tables. Spot checks
  assume that the subagent is the weaker reader, and in the `helper` run it
  was the stronger one.
- **Promoting a low-precision proxy to a validator section.** A rule that is
  right 3 times in 19 trains the reader to skip the section.
- **Fixing the tests that the count found.** QUIZ-517 and QUIZ-518 were filed,
  not fixed. The fix changes what the suite guarantees, so it gets its own
  diff.
