# The regression set

106 questions, each with a verdict and its defects. A rule or a reviewer is measured
against them. QUIZ-1199 made the set on 2026-12-23.

**The user did not accept the verdicts yet.** Until then each one is a proposal, and
`acceptedByUser` is `false`. The ten fixtures are the exception: the user confirmed
their defects on 2026-12-22, but not the verdict `reword`.

| File in `fixtures/` | Questions | Use |
|---|---|---|
| `reviewed-questions.ts` | 10 | The fixtures of QUIZ-1198, all defective. Tuning is allowed |
| `tuning-questions.ts` | 48 | Tuning is allowed |
| `held-out-questions.ts` | 48 | Measurement only |

## No rule is tuned on the held-out part

A rule that is tuned on every example passes every example. The held-out part shows
if a rule works on a question that it never met. So:

- Do not read `held-out-questions.ts` to write a rule, a word list or a brief.
- Do not copy an example from it into a rule, a test, a skill or a page.
- Run the finished rule on it, and report the count for the two parts apart.
- If you change a rule because of a held-out question, move that question to
  `tuning-questions.ts`, and put a new question in its place.

**Limit:** the rules QQ001 to QQ033 were written before this set. Their authors looked
at reports on all banks, so an author possibly met one of these questions. The held-out
part is clean only for a change after 2026-12-23.

## How the questions were picked

A script took two questions for each tier of each of the 12 branches of the AI-Assisted
Developer track, by a hash with a fixed seed. One goes to each part. No question of an
older fixture file is in the sample. Two were picked by hand, because rule QQ033 found
that their key and their evidence disagree (QUIZ-1285). They are in the tuning part.

`form` is `short` when each answer has three words or fewer, or when the question
declares `format: 'short'`. The others are `scenario`. Many tiers have only one form,
so a tier of a branch can give two questions of the same form. In total, 56 are short
and 40 are scenario. Only three declare `format: 'scenario'`, because the field is new.

## How the verdicts were made

Two fresh agents read each question with its key and its ledger claims. They ran no
script and did not know each other, so the labels do not repeat what a rule says.

- `good`: no blocker and no major defect.
- `reword`: the idea is sound, and new words remove the defects.
- `replace`: no change of words gives it a value or one defensible answer.

The two readers agreed on "good" or "not good" for 87 of the 96 questions. An entry
holds the major and blocker defects that both readers named. If they named no common
category, it holds those of each. Minor defects are not in the file.

| | Tuning, 48 | Held out, 48 |
|---|---|---|
| Good | 12 | 14 |
| Reword | 36 | 32 |
| Replace | 0 | 2 |
| Known to confuse | 11 | 12 |
| Known to leak the answer | 11 | 8 |
| Known to disagree with the evidence | 6 | 4 |
| Weak distractors | 14 | 13 |
| No practical use | 4 | 6 |

A category is one of the nine in [precedence.md](precedence.md). "Known to confuse" is
`comprehension`, `sufficient-information` and `one-defensible-answer`. "Known to leak the
answer" is `guess-resistance`. "Known to disagree with the evidence" is
`factual-correctness`.

## The 13 questions where the readers differ

Read these first. Each `proposed` verdict is a decision of the author of the set.

| Question | Part | Readers | Proposed | Defects |
|---|---|---|---|---|
| `ai-workflow/mid#43` | Held out | reword, good | reword | distractor-quality |
| `ai-workflow/mid#69` | Tuning | reword, good | good | None |
| `ai-workflow/senior#38` | Tuning | good, reword | reword | one-defensible-answer |
| `ai-workflow/senior#36` | Held out | good, reword | reword | comprehension |
| `vibe-coding/junior#29` | Tuning | replace, reword | reword | practical-relevance |
| `llm-apis/mid#100` | Held out | replace, reword | reword | practical-relevance, guess-resistance |
| `agentic-coding/junior#2` | Held out | reword, good | reword | factual-correctness |
| `agentic-coding/mid#11` | Held out | good, reword | good | None |
| `agent-specs/junior#12` | Held out | reword, good | reword | factual-correctness |
| `agent-specs/mid#64` | Tuning | reword, replace | reword | distractor-quality |
| `agent-specs/senior#100` | Tuning | reword, replace | reword | distractor-quality |
| `ai-security/mid#52` | Tuning | reword, good | good | None |
| `ai-governance/staff#83` | Tuning | good, reword | reword | guess-resistance |

## To accept the list

Say "I accept the verdicts", with each change that you want. Then `acceptedByUser` becomes
`true` in the two files, and QUIZ-1199 closes.
