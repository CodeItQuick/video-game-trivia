---
name: keying-a-bank-to-its-ledger
description: Use when an area needs to go from no evidence to a converted bank end to end — opening a ledger in docs/research/practice/, grading it, then rewriting domain/src/<area>-questions/*.ts against it. Also use when a ledger carries Questions references but the quiz shows no citations, when a bank ticket is blocked behind a ledger ticket, or when a converted tier keys a claim that turns out to be folklore.
---

# Keying a Bank to its Ledger

## Overview

Two skills already own the halves of this job. `evidence-based-practice-questions`
builds the graded ledger and stops before touching `domain/src/`.
`sharpening-quiz-questions` rewrites the questions and does not research. Neither
owns the seam, and the seam is where the work silently fails.

**Confirmed baseline:** `scripts/validate-citation-wiring.mjs` reports that
`docs/research/practice/agile.md` carries **13 keyed question references and
`agile` is not in `ENABLED_AREAS`**, so 0 of 10 `agile-coach.ts` stems appear in
the generated citations file. Someone did the research, wrote the references, and
shipped a bank that displays none of it. Nothing failed: `generate-citations.mjs`
validates only the areas it was told about, so an unlisted area is not
under-cited, it is unread. Assume a new area is unwired until the script says
otherwise.

**The cycle, and why it is one job.** Run three times now —
`software_testing`, then `security` (QUIZ-092 into QUIZ-063), then
`system_design` (QUIZ-094 into QUIZ-064). Each run is six invocations: L1, L2,
then one tier file at a time. The ticket pair is real work sequencing, not
bookkeeping: a bank ticket cannot start until its ledger ticket reaches L2,
because **only `strong` and `moderate` claims may key an answer and L1 grades
nothing.**

## When to Use

- "Open a ledger for X, then convert its bank"
- A `QUIZ-` ticket says "Depends on" a ledger ticket for the same area
- A ledger sits at L2 with a full `Questions` column and the quiz shows no sources
- A bank's questions are all "What is X?" and an evidence ledger exists or could

Not for: research alone (that is `evidence-based-practice-questions`), form alone
on a bank with no ledger (that is `sharpening-quiz-questions`), or wiring a quiz
into the app (that is `adding-a-quiz`).

## The seam with the two halves

| `evidence-based-practice-questions` | This skill | `sharpening-quiz-questions` |
|---|---|---|
| What does the evidence say? | Is the evidence reaching the player? | Can the answer be guessed from form? |
| The ledger | The wiring between them | The `RawQuestion` text |
| Stops before `domain/src/` | Owns `ENABLED_AREAS` and the reference column | Reads the keyed claim, and never grades a claim |
| `validate-ledger.mjs` | `validate-citation-wiring.mjs` | `short-form-stats.mjs` and four more |

Use all three in order. This one is the checklist that spans them.

**And the fourth, added 2026-09-08.** `converting-a-bank-to-categories` owns the
vocabulary a bank is grouped by and the topic picker that reads it. It never
opens a ledger and this skill never draws a category. They meet in one place: an
area with no ledger must open one *before* its retag, because `claim-budget.mjs`
reads a ledger and the first tags together and reports nothing without both. An
area that already has a ledger retags first. That table lives in step 1 of the
other skill.

## Place in the question workflow

`docs/question-quality/workflow.md` shows the whole route from a research claim
to a reviewed question. This skill is step 3.

- **Owns:** the link from a question to its evidence: the `Questions` column of a ledger
  and `ENABLED_AREAS`.
- **Input:** a ledger at L2 or better from `evidence-based-practice-questions`, one bank, and the
  objectives of the area from `designing-learning-objectives`.
- **Output:** a `Questions` reference for each keyed claim, and citations that reach the player.
- **Next:** `sharpening-quiz-questions` for the words of each question.
  `validate-citation-wiring.mjs` is the check.

**When two rules conflict, `docs/question-quality/precedence.md` decides.** The
order is: factual correctness, exactly one defensible answer, sufficient
information, comprehension, practical relevance, distractor quality, resistance
to guesses, brevity, consistent style. A lower requirement never overrides a
higher one. Report a conflict that you cannot resolve. Do not pick silently.

## Scope

Which areas this may run on is decided by
`evidence-based-practice-questions`' own **Scope** section, not here. What
belongs here is what is left, as of 2026-08-30:

**Done, all four tiers converted:** `software_testing`, `security`,
`system_design`.

**Ledger exists, bank not converted:** `agile` (L4, wired by QUIZ-095) and
`devops` (L2) start at step 4, since steps 2 and 3 are already paid.

`code_quality` and `frontend` look ready and are not: both sit at L1 with **zero**
graded claims, so nothing in either may key an answer. They need an L2 pass first,
filed as QUIZ-096 and QUIZ-097. A ledger with claims in it is not the same as a
ledger you can key against, and the maturity line is the only thing that says which.

**No ledger yet:** `dsa` (QUIZ-093, and its ledger is deliberately thin —
complexity is mathematics and must not be graded as an empirical finding).

**Never:** `general_questions`, `work_style`, `dev-personality-questions`. The
first is trivia; the other two are Likert instruments where "the correct answer
is longer" has no meaning and `research-backed-questions` owns the evidence.

## Invariants

Check with
`node .claude/skills/keying-a-bank-to-its-ledger/scripts/validate-citation-wiring.mjs`.
The npm command is `npm run questions:validate-evidence -- docs/research/practice/<area>.md`. It runs this
script, `validate-ledger.mjs` and the check of the citations.

- **The area is added to `ENABLED_AREAS` in `domain/scripts/generate-citations.mjs` on
  the first tier commit.** This is the one that fails silently and the reason for
  the baseline above. It is documented in `docs/research/practice/README.md:42`
  and in no skill, which is why three runs nearly missed it.
- **Detect the line ending, never assume it.** A scripted edit using the wrong
  ending matches nothing, rewrites the file unchanged, and reports success.
  Ledgers are LF. The backlog was CRLF and is LF in Git as of 2026-08-30, and Git
  converts on checkout, so **both** assumptions have now caused a silent failure.
  Read an ending off the file before matching on one.
- **One rung per run, so L1 and L2 are separate invocations.** A ticket targeting
  L2 is two passes, and its bank ticket is blocked across both.
- **No folklore claims exist at L1.** L1 enumerates findings; the beliefs those
  findings correct are added at L2. Converting a bank straight after L1 yields
  zero folklore distractors and a tier that tests recall.
- **A first conversion keys ten questions a tier, and a graded ledger holds far
  more claims.** A tier file grows past ten only by the appended rounds of
  `converting-a-bank-to-categories`. `security` finished with 7 of 55 claims uncovered per tier's worth,
  `system_design` with 6 of 52. Uncovered claims are the designed outcome, not a
  coverage failure, and covering one means displacing a keyed question.
- **`**Status:** ✅ Done` goes on the `**Type:** … | **Priority:** …` line.** On
  its own line the backlog validator reads the ticket as open and disagrees with
  the summary table.

## Process

Work **one invocation per rung, then one tier file per sitting**. Six sittings
per area. Two tier files in one pass produces two shallow conversions, because
the claim selection for the second is made while the first is still being argued.

### 1. Read the bank before the ledger

Print every stem:

```bash
grep -h "        question:" domain/src/<area>-questions/*.ts
```

A bank of "What is X?" stems is the normal starting state and every question in
it will triage as **Replace**, not Reword: a definition compressed to three words
is a vocabulary item, which the short form bans.

**Read the answers too, not only the stems.** `system_design/architect.ts#4`
keyed "a distributed system can guarantee at most two of three" as correct and
parked the accurate statement in `d`, which is never displayed. The bank was
teaching the folklore and hiding the correction. No gate finds this; only reading
does.

### 2. L1, then stop

Invoke `evidence-based-practice-questions`. Four queries is enough for a
landscape pass. Record in `## Open gaps` which parts of the bank no claim can
ever reach — for a vocabulary-heavy bank that is most of it, and saying so stops
the next pass chasing it.

### 3. L2, then stop

A second invocation. Grade every claim and **add the folklore rows**, because
step 5 needs them and L1 produced none. Aim queries at practitioner *belief*, not
only at findings: "microservices expected benefits not realized" and "CAP theorem
misinterpretation" are what earned the folklore rows for `system_design`.

### 4. Choose the objectives of the tier, then their claims

**Objectives come first.** Read `docs/learning-objectives/<area>.json`. If it does not exist, run
`designing-learning-objectives` on the claims of the area, and stop. Choose the objectives of this tier by what the role
does and by the gaps in practice. Entry tiers take one clear decision. Senior tiers take
decisions with trade-offs and constraints that interact. Use a different situation when an
objective comes back.

Then take the claims that those objectives link with the role `supports`. A `background`,
`limits` or `unscored-prediction` link never keys an answer. An uncovered claim is not a reason to
write a question. This list shows the keyable claims that still have `—`, as a check on evidence that no
objective uses:

```bash
grep "^| <area>-" docs/research/practice/<area>.md \
  | awk -F'|' '$7 ~ /—/ && ($4 ~ /strong|moderate/) {print $2, $4}'
```

If a claim in the list belongs to a real decision that no objective names, propose the objective.
Leave the other claims uncovered.

### 5. Convert one tier file

Follow `sharpening-quiz-questions`. In the short form, the scenario goes in `setup`, `question` is one
sentence, and each answer has one to five words. No two answers mean the same thing. Then the gate loop,
which is where the time goes:

```bash
node .claude/skills/sharpening-quiz-questions/scripts/short-form-stats.mjs domain/src/<area>-questions
node .claude/skills/sharpening-quiz-questions/scripts/question-friction.mjs domain/src/<area>-questions
grep -c "—\|–" domain/src/<area>-questions/*.ts
```

**Expect to iterate, and expect the flag to move.** On `staff.ts#1` trimming four
options to three words turned `c` into a quantity phrase; fixing that made
`a` the odd one out; the third pass cleared it. Re-run after every fix rather
than batching, or you will fix a flag you already moved.

### 6. Record the references and wire the area

Add `<file>#<index>:<role>` to each claim's `Questions` cell. On the **first**
tier of a new area, also add the area to `ENABLED_AREAS`. Then:

```bash
node .claude/skills/keying-a-bank-to-its-ledger/scripts/validate-citation-wiring.mjs
node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/<area>.md
npm run generate:citations
cd domain && npm test -- --run && npm run build && npm run lint
```

`validate-quiz.mjs` will still fail for the area until the last tier lands,
because the unconverted tiers carry single-tag questions. That is expected
mid-conversion and is not a regression.

### 7. Stop, and commit one tier

Report the claims keyed, the folklore distractors placed, and the flags fixed.
**Do not open the next tier file in the same invocation.**

### 8. Close the ticket after the fourth tier

Mark it done with a `**Shipped:**` note carrying what the ticket cannot infer
later: that every question was a Replace, how many folklore distractors actually
landed against how many were wanted, and which claims stay uncovered.

## Common Mistakes

- **Converting straight after L1.** The ledger looks finished and has no folklore
  rows, so every distractor is invented and the tier tests recall. Both banks that
  hit this were caught only because the rubric was re-read.
- **Manufacturing a folklore row to fill the quota.** The rubric asks for a
  folklore distractor per question; `security` reached 9 of 40 and
  `system_design` 6 of 40, because tool-measurement findings correct a vague
  optimism nobody states out loud. Grading something `folklore` on a shallow
  search is the failure that makes the whole ledger worthless. Record the
  shortfall in `## Open gaps` instead.
- **Keying two claims that contradict each other.** `system_design-01` and `-09`
  say a monolith beats microservices and the reverse. Both are true and the
  boundary is replication. **A question that omits the regime is unanswerable**,
  so state it in the `setup` or grade the pair `contested`.
- **Keying a correlational claim as though it were causal.**
  `system_design-23` links complexity to bug-fixing effort across 1,252 projects
  with no established direction. The `explanation` has to say so, or the question
  promises that refactoring buys throughput.
- **Batching gate fixes.** Fixing three flags then re-running hides which fix
  created which new flag, and length fixes create shape flags by design.
- **Writing the correct answer into a slot that is not `c`.** `devops/staff.ts#4`
  shipped from its first draft with the right answer in `b` and a wrong one in `c`,
  and every gate passed: they measure shape, length and friction, and the citation
  generator only checks that references resolve. Nothing verifies that the key is
  the true answer, and nothing can. **Re-read every `c` against its own question
  before committing a tier**, as a separate pass from the flag loop:
  `grep -h "        c: " domain/src/<area>-questions/*.ts` next to the stems.
- **Forgetting `ENABLED_AREAS`.** Everything passes. The ledger validates, the
  build is green, and the player sees no sources at all.
