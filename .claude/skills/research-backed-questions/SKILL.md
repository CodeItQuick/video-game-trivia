---
name: research-backed-questions
description: Use when the work-style factor banks in domain/src/work-style-questions/ need to be checked against research — when asked whether an item actually measures its factor, when the evidence base for the nine-factor instrument needs documenting, or when authoring or revising work-style Likert items. Researches one factor at a time via the Consensus connector, writes a cited note to docs/research/work-style/, and flags items that do not hold up. Does not rewrite items.
---

# Research-Backed Work-Style Questions

## Overview

The nine work-style factors are workplace labels — `do-it-now`, `ownership`,
`openness-to-change` — not established psychometric constructs. The items under
them were authored in one pass on intuition. That is fine for a first draft and
insufficient for an instrument that produces a candidate profile an employer
might act on.

This skill closes that gap in one direction only: it establishes **what each
factor should be measuring** according to research, writes that down with
citations, and marks which of the 11 items under it hold up. It does not rewrite
items. Flagging and rewriting are separate passes because the first is
evidence-driven and the second is craft — collapsing them produces confident
rewrites resting on thin sources.

**Scope: work-style only.** The technical banks (`dev-questions`,
`security-questions`, and the rest) are out of scope. Peer-reviewed literature
cannot adjudicate what a unit test is, and forcing this skill onto those files
produces weak citations attached to strong-sounding claims.

## When to Use

- Asked whether the work-style items measure what they claim to
- The instrument's evidence base needs documenting
- Authoring new work-style items, or revising existing ones for substance
- Before any change to `QUESTIONS_PER_FACTOR` or the factor list

Not for: making items less guessable, fixing tone, or balancing answer length.
That is form, not substance — use `sharpening-quiz-questions`, which owns it.

## The seam with `sharpening-quiz-questions`

| This skill | `sharpening-quiz-questions` |
|---|---|
| Does this item measure the construct? | Can the answer be guessed from form? |
| Evidence from literature | Measurable tells in the file |
| Work-style Likert banks only | Any `*-questions/` bank |
| Flags, never rewrites | Rewrites |

Run this one first. It decides what an item should be about; the other decides
how it should read.

## Place in the question workflow

`docs/question-quality/workflow.md` shows the whole route from a research claim
to a reviewed question. This skill is step 1.

- **Owns:** the work-style items, and the evidence for each work-style factor.
- **Input:** one work-style factor and its 11 items.
- **Output:** a cited note in `docs/research/work-style/`, with a verdict for each item.
- **Next:** `sharpening-quiz-questions` for the form of an item, after an instruction to
  apply the verdicts. `validate-bank.mjs` is the check.

**When two rules conflict, `docs/question-quality/precedence.md` decides.** The
order is: factual correctness, exactly one defensible answer, sufficient
information, comprehension, practical relevance, distractor quality, resistance
to guesses, brevity, consistent style. A lower requirement never overrides a
higher one. Report a conflict that you cannot resolve. Do not pick silently.

## Invariants

These break silently. Check them before and after any edit, with
`node .claude/skills/research-backed-questions/scripts/validate-bank.mjs`.

- **Exactly `QUESTIONS_PER_FACTOR` (11) items per factor.** The questioner asks
  the entire bank — there is no draw — so an off-by-one item count shifts the raw
  score range for that factor alone and breaks comparability with the other eight.
  Items may be reworded or swapped; adding or removing one means changing the
  constant and all nine banks together.
- **Reverse-scored balance.** Every bank currently runs 3–4 reverse items of 11.
  Reverse items exist to cancel acquiescence bias; the ratio is a research
  question this skill should answer, not drift.
- **`factor` matches the file.** `do-it-now.ts` holds only `factor: 'do-it-now'`.
- **`domain/src` is the source.** `server/src/domain/dist/` is build output and is
  never hand-edited; it changes by running `npm run build` in `domain/`.
- **No schema change to `WorkStyleRawQuestion`.** Traceability lives in the
  research note's item table. Adding a `sources` field ripples into the
  questioner, its tests, and the committed dist for no gain.

## Process

Work **one factor at a time**, start to finish, before starting the next. Nine
factors researched in parallel produce nine shallow notes.

### 1. Research

Read `references/consensus-queries.md` for the query pattern and the citation
rule. Query the Consensus connector, five queries per factor: define, bound,
word, bias, apply.

The rule that governs this whole phase: **no citation that did not come back from
a tool call.** If a factor returns nothing usable, that is a finding — record it
as such rather than reaching for recalled sources.

### 2. Document

Write `docs/research/work-style/<factor>.md` following
`references/doc-template.md`. Give every one of the 11 items a verdict —
`supported`, `weak`, `off-construct`, or `unsupported` — and a one-sentence note.
`unsupported` means the research was silent; it is an expected outcome, not a
failure to try harder.

Commit the note.

### 3. Stop

Report the flagged items and wait. Do not open a file in `domain/src/`.

The default outcome of this skill is a committed research note and a list of
flagged items — nothing else. Proceed to step 4 only on an explicit instruction
to apply changes.

### 4. Apply (only when asked)

One bank file per invocation, prompting between files. Then, from `domain/`:

```bash
npm test -- --run && npm run build && npm run lint
```

and re-run `validate-bank.mjs`. Hand off to `sharpening-quiz-questions` for the
form pass once the substance is settled.

## Common Mistakes

- **Citing a paper the connector did not return.** The single failure that makes
  this skill worse than useless. A note whose sources cannot be resolved is
  actively misleading in a document meant to justify an employment instrument.
- **Treating a topical snippet as a finding.** Consensus returns claim-level
  text. If the snippet does not say the thing, the note says the research was
  inconclusive.
- **Marking everything `weak` to look rigorous.** A verdict distribution with no
  `supported` rows means the construct definition was drawn too narrowly, not
  that the bank is uniformly broken.
- **Rewriting while flagging.** Step 3 exists because a proposed rewrite arriving
  alongside its own justification gets far less scrutiny than one that arrives
  after the justification has been read and accepted.
- **Researching all nine factors before writing any note.** The evidence for
  factor one is stale in context by the time factor nine is done, and the notes
  written last are visibly thinner.
