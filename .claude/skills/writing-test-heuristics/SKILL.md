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
7 info hits, so most hits for a section are in past fix commits, not on disk.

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
2026-11-02 until this skill runs on a validator section once.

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
  guards and false hits, the answer is "not yet".

## Process

Work **one section or one idea per invocation**. Two at a time share one
classification pass, and the classes blur.

### 1. Measure

```bash
node .claude/skills/writing-test-heuristics/scripts/validate-heuristics.mjs
```

Pick one section with "none yet". For an idea with no section, go to step 3.

### 2. Read the rule

Read the section's cases in `writing-tests/scripts/e2e/`. Find them by the
heading:

```bash
grep -rn "<section key>" .claude/skills/writing-tests/scripts/e2e/
```

The cases show what the script flags and what it passes. Read the matching
invariant in `writing-tests/SKILL.md`. If that text already states the
deciding question, the heuristic takes it over in step 7.

### 3. Check the ledger

```bash
grep -n -i "<topic>" docs/research/practice/software_testing.md docs/research/practice/code_quality.md
```

- A claim grades the idea against: drop it, or keep only the part that the
  claim does not touch.
- A claim supports it: it belongs in the Invariants of `writing-tests`, not in
  `references/`.
- No claim grades it: continue.

### 4. Collect the hits

Live hits:

```bash
node .claude/skills/writing-tests/scripts/validate-tests.mjs --info
```

Past hits are in the `t` commits that fixed the warnings:

```bash
git log --oneline -- domain/tests server/tests frontend/test e2e | grep " t "
git show <commit>
```

For an idea with no section, write a scratch count in the scratchpad, not in
the repo. Record the number of tests that it scanned and the number of hits.

### 5. Classify the hits

Name the classes before you read a hit. Always include **false hit**: in the
one-behavior count, 8 of 19 hits were `JSON.parse(res.body)`, which only
reads. Add the classes that the rule needs, for example guard and sequence.

For more than about ten hits, give the list and the classes to a subagent, and
tell it to be strict. Read two of its hits yourself before you use its table.

### 6. Stop

Report the table of classes and counts, the proposed "Apply it" question, and
the real defects. **Do not write the heuristic file in this pass.** If there
is no real defect, report "not yet" and stop.

### 7. Write (only when asked)

- Write one file in `writing-tests/references/`, named for the rule.
- Fill the six fields. "Backed in code" names the section key, or says
  "nothing". "Why no script" gives the class table and what the script cannot
  decide.
- If `writing-tests/SKILL.md` holds the same question, move it to the file and
  leave a link. Two copies drift.
- File the real defects as one ticket with `maintaining-the-backlog`. Do not
  fix them.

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
- **Promoting a low-precision proxy to a validator section.** A rule that is
  right 3 times in 19 trains the reader to skip the section.
- **Fixing the tests that the count found.** QUIZ-517 was filed, not fixed.
  The fix changes what the suite guarantees, so it gets its own diff.
- **Copying the invariant text into the heuristic.** The rule stays in
  `writing-tests/SKILL.md`. The heuristic holds only the question that decides
  a hit.
