# Bringing the question banks up to the software_testing standard

2026-08-29. Measured, not estimated. The numbers below are what the repo's own
gates reported on that date; re-run them rather than trusting this table once
any bank has been touched.

## What "aligned" means

`software_testing_questions/` is the only bank that has all three of:

1. **A scenario `setup` and an `explanation` on every question.** The setup puts
   the candidate in a situation instead of asking a definition; the explanation
   is shown after answering, right or wrong.
2. **Clean sharpening gates.** The correct answer is not findable by length or
   by grammatical shape.
3. **An evidence ledger wired to the questions.** `docs/research/practice/software_testing.md`
   carries 32 `key` and 10 `distractor` references, and `software_testing` is the
   single entry in `ENABLED_AREAS` in `scripts/generate-citations.mjs`.

## Measured state

```
for f in domain/src/<area>_questions/*.ts; do
  node .claude/skills/sharpening-quiz-questions/scripts/answer-length-stats.mjs "$f"
  node .claude/skills/sharpening-quiz-questions/scripts/option-parallelism.mjs "$f"
done
```

| Bank | Questions | setup / explanation | Length flags | Parallelism flags | Ledger |
|---|---|---|---|---|---|
| `software_testing` | 40 | 40 / 40 | 3 | 1 | enabled, 32 key + 10 distractor |
| `frontend` | 40 | 40 / 40 | 3 | 1 | 20 claims, **0 references** |
| `agile` | 40 | 0 / 0 | 1 | 16 | 65 claims, 9 `key` references |
| `code_quality` | 40 | 0 / 0 | 0 | 12 | 29 claims, **0 references** |
| `devops` | 40 | 0 / 0 | 1 | 10 | 22 claims, **0 references** |
| `dsa` | 40 | 0 / 0 | 2 | 14 | **none** |
| `system_design` | 40 | 0 / 0 | 40 | 10 | **none** |
| `security` | 40 | 0 / 0 | 40 | 20 | **none** |
| `dev` | 552 | 0 / 0 | 69 | 72 | **none** |

`security` and `system_design` are flagged on **every** question for answer
length. The skill's own threshold note calls that systematic rather than noise:
the correct answer is longer than the wrong ones throughout, so a candidate can
score above chance without reading the material.

`frontend` is one step from aligned. Its bank already carries setups and
explanations and passes both gates; only the ledger links are missing.

## Sharpen before linking evidence, never the reverse

`scripts/generate-citations.mjs` keys a citation to the **question stem text**,
because a bank array carries no file identity at runtime. It exits non-zero when
a reference no longer resolves, and `npm run check:citations` runs inside the
domain build — so a reworded stem breaks the build rather than silently dropping
a citation.

That is the intended behaviour, and it fixes the order of the work: **rewriting a
bank invalidates its citations.** `agile` already has 9 `key` references, so
whoever rewrites those stems re-resolves them in the same change. For every
other area, do the bank first and link afterwards.

`frontend` is the exception that proves it. Its stems are already at the
standard, so its evidence work can start immediately and will not be redone.

## Not in scope

`dev_personality_questions/`, `leadership_questions/` and `work_style_questions/`
are Likert instruments, not tiered multiple choice. They have no correct answer,
so answer-length parity and distractor quality mean nothing there, and their
evidence standard is a different one — `research-backed-questions` owns it, and
writes to `docs/research/work-style/` rather than `docs/research/practice/`.
Leave them out of any alignment sweep.
