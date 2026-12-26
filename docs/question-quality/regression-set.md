# The regression set

106 questions, each with a verdict and its defects. A rule or a reviewer is measured
against them. QUIZ-1199 made the set on 2026-12-23.

**The user accepted the verdicts on 2026-12-23**, all of them and with no change. The
user confirmed the defects of the ten fixtures on 2026-12-22.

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

## How to measure the rules

`node domain/scripts/measure-rules.mjs` runs each question rule on the set. It gives the true and
false positives and the false negatives of each defect category, and the precision of each
rule. The two parts are apart. It compares the result with `rule-baseline.json`, and
exits 1 on a regression:

- a rule does not find a defect that it found before
- a rule flags a good question that it did not flag before
- a rule flags a corrected fixture for the defect of its original

The domain tests run the same comparison. After a change to a rule, read the changes, and then save
the new baseline with `--save`. A change to a ledger can also change QQ033.

A flag is right only when the question has a serious defect of the category of the rule. The
set holds no minor defect, so the precision is a low estimate.

## How to measure the blind review

`measure-reviews.mjs` of the skill `reviewing-question-clarity` reads the graded runs of one version
of the reviewer brief. The section "When the brief changes" of that skill has the steps. The first
measure is `reviewer-brief-7` on 2026-12-23: 10 held-out questions, picked by a hash, with 3
good and 7 defective, in two runs.

| `reviewer-brief-7`, 10 held-out questions | Mean (lowest to highest run) |
|---|---|
| Known defects found, of 9 | 7 (7 to 7) |
| Known defects that only a minor finding states | 1.5 (1 to 2) |
| Serious warnings that state no known defect | 17 (16 to 18) |
| Defective questions with the verdict `keep`, of 7 | 0 |
| Good questions with `reword` or `replace`, of 3 | 2, the same two in each run |
| Questions whose verdict changed between the runs, of 10 | 0 |

The review finds most known defects, and it also rejects good questions. **Limit:** ten
questions are too few for a number for one category. Four of the six categories with a known
defect have one or two. A warning that states no known defect can still be true, because the
set holds only the defects that its readers named as serious.

### Ten questions in one agent

On 2026-12-24 the same brief reviewed the same ten questions in one agent, three times (QUIZ-1322). Runs 1
and 2 used a general agent, and run 3 used the small agent `question-reviewer`.

| 10 held-out questions | One agent each | Ten in one agent |
|---|---|---|
| Known defects found, of 9 | 7 (7 to 7) | 8 (8 to 8) |
| Known defects that only a minor finding states | 1.5 (1 to 2) | 0.7 (0 to 1) |
| Serious warnings that state no known defect | 17 (16 to 18) | 9 (8 to 10) |
| Defective questions with the verdict `keep`, of 7 | 0 | 0 |
| Good questions with `reword` or `replace`, of 3 | 2 | 2, the same two |
| Tokens for one question | about 92,000 | 6,300 to 11,400 |

The verdict of each question was the same in all five runs. One review of the 30 did not fit the schema, and
a new agent did it again. **Limit:** the new graders are not the graders of the first runs, and ten questions
are few. The result shows no loss. It does not show that a batch is better.

The evidence review was measured on nine fixtures, two times. It gave the correct result for the same 8 of 9
in each run. It passed the defective version of question 10, and one of two new single reviews passed it too.
On the 13 approved questions of the pilot, the batches failed 3, 1 and 2 questions. Only
`vibe-coding/mid#48` failed in all three, and that defect is real (QUIZ-1323). So a failed evidence review
needs a second one before a question changes.

## How the questions were picked

A script took two questions for each tier of each of the 12 branches of the AI-Assisted
Developer track, by a hash with a fixed seed. One goes to each part. No question of an
older fixture file is in the sample. Two were picked by hand, because rule QQ033 found
that their key and their evidence disagree (QUIZ-1285). They are in the tuning part. The
papers did hold the two numbers and the ledger did not, so that defect is gone from both
entries. Each entry keeps its other defect.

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

The author of the set proposed each verdict below, and the user accepted it. They are
the least certain labels, so look here first when a measurement surprises you.

| Question | Part | Readers | Verdict | Defects |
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

## The effort group

32 more examples, for the defects that the 106 questions do not have: long, shallow and unnatural questions. QUIZ-1341 made
the group on 2026-12-25 for the criteria 14.1 to 14.8 of [E106](e106-acceptance-criteria.md). It is a separate group, so it
changes no number of the 106 questions. [defect-examples.md](defect-examples.md) shows each example with its expected result.

**The user confirmed all 32 expected results on 2026-12-25**, with no change.

| File in `fixtures/` | Questions | Use |
|---|---|---|
| `effort-tuning-questions.ts` | 16 | Tuning is allowed |
| `effort-held-out-questions.ts` | 16 | Measurement only |

| `kind` | Criterion | Examples | Expected result |
|---|---|---|---|
| `verbose` | 14.1 | 4 | `reword`, for `brevity` |
| `disguised` | 14.2 | 4 | `reword`, for `comprehension` |
| `statistics` | 14.3 | 4 | `reword`, for `brevity` or `practical-relevance` |
| `unnatural` | 14.4 | 4 | `reword`, for `comprehension` |
| `ambiguous` | 14.5 | 2 | `reword`, for `one-defensible-answer` |
| `implausible` | 14.5 | 2 | `reword`, for `distractor-quality` |
| `concise` | 14.6 | 4 | `good` |
| `long` | 14.7 | 4 | `good`. `lengthReason` holds the written reason for the length |
| `term` | 14.8 | 4 | `good`. `terms` holds the technical terms that no rule can flag |

An entry names its main defect only. So a warning on another real defect counts as a warning with no known defect.

### Who can read the second file

- The user, and a script. A blind reviewer gets the blind form of its questions, with no verdict.
- Nobody who writes a question, a rule, a word list, a brief or a skill, and no agent that does so. Part 2 of `defect-examples.md` and the folders `example-run/<version>/part-2` hold the same examples, so the same limit applies to them.

The rules of [the held-out part](#no-rule-is-tuned-on-the-held-out-part) apply here too. **Limits:** the examples stay in the
banks, so an author can meet one there with no label. The agent that made the group read both files.

### How the examples were chosen and split

One agent looked for each kind with a search on the banks and picked by hand. It ran no rule. Real questions came first, and 31 of 32 are
copies of a bank question. `source` names the file and the position on 2026-12-25. The other one has `invented: true`, because each
bank question with the term "transitive dependency" asks for a study result. No example is in an older fixture file.

A method decides the half, and not a choice:

1. An example goes to the first file when E106 already names its phrase, because each author reads that page. `knownPhrase` holds the
   phrase. There are four: the two phrases that the user named, "an error text names a file" and "a transitive dependency".
2. The other examples of each kind are sorted by the SHA-256 hash of `QUIZ-1341:<source without domain/src/>`.
3. They fill the first file to half of the kind. The rest go to the second file.

The same hash gives the order in each file, so that a batch for a reviewer does not show the kinds.

The two files and their expected results are in a commit before the first run of a rule. The git history shows that order.

### How to measure it

`node domain/scripts/measure-rules.mjs --group effort` runs the rules on the group and compares the result with
`effort-rule-baseline.json`. `--save` saves a new baseline. The domain tests run the same comparison. Add `--group effort` after a change to a rule, because the
command with no group reads the 106 questions only.

`measure-reviews.mjs` reads the blind reviews in `example-run/<version of the brief>/<part>/<run>`. `part-1` is the tuning half. These
folders are not in `reviews/`, because `questions:review:blind` uses the newest review there with the same words, and a run on a copy then
changes the status of the bank question.

### What the present rules miss

The first run of the rules was on 2026-12-25, after the commit with the expected results. No rule changed.

| Kind | Examples | A rule names the known defect | No flag of any rule |
|---|---|---|---|
| `verbose` | 4 | 4 (QQ016) | 0 |
| `disguised` | 4 | 0. QQ016 flags the length of all 4 | 0 |
| `statistics` | 4 | 2 (QQ016), because the text is long. No rule names the numbers | 1 |
| `unnatural` | 4 | 0. QQ016 flags the length of all 4 | 0 |
| `ambiguous` | 2 | 0 | 1 |
| `implausible` | 2 | 0 | 1 |

The user deleted QQ015, QQ016 and QQ038 on 2026-12-26, so the rules find none of these defects now. The table shows the result before that.

So the rules name 6 of the 20 known defects, and all 6 come from the word count. QQ016 also flags the 4 good long examples, and the
written reason accepts each one. The word count cannot tell a story from necessary evidence.

Two rules flag good examples:

- QQ007 flags the semicolon of the key in 2 examples of the tuning half: `dev-questions/mid-level-developer.ts#23` and `#96`. The flags are correct. In all banks, 52 keys have a semicolon and no wrong answer has one, so the semicolon shows the key. The user kept the rule on 2026-12-25. The two examples stay `good`, their `reason` names this tell, and QUIZ-1353 rewords the 52 keys.
- QQ012 asks for a review of 1 long example, because its setup does not name the benchmark.

No rule flags a term of the 4 `term` examples. In the second half, QQ010 flagged one correct technical name as an unknown acronym.
QUIZ-1352 corrected that rule, so the flag is gone.

### What `reviewer-brief-8` misses in the effort group

One blind run on 2026-12-25, graded by a fresh agent for each part. The files are in `example-run/reviewer-brief-8/`.

| | Tuning | Held out |
|---|---|---|
| Known defects found as serious, of 10 | 2 | 4 |
| More defects found as minor | 3 | 0 |
| Defective questions with the verdict `keep`, of 10 | 8 | 6 |
| Good questions with `reword` or `replace`, of 6 | 3 | 4 |

The brief finds no defect of `comprehension` (0 of 8) or `brevity` (0 of 6) as serious. So it accepts unnatural words, a simple
question in complicated words, and a text with details that change nothing. It finds both questions with two defensible answers. QUIZ-1342 must do better
on both halves. One run is not a stable measure of a single question.

### What `reviewer-brief-9` finds in the effort group

One blind run on 2026-12-25 with the same questions and the same seed, graded by a fresh agent for each part. The files are in
`example-run/reviewer-brief-9/`. The number in parentheses is the result of version 8.

| | Tuning | Held out |
|---|---|---|
| Known defects found as serious, of 10 | 7 (2) | 6 (4) |
| More defects found as minor | 0 (3) | 0 (0) |
| Defective questions with the verdict `keep`, of 10 | 3 (8) | 3 (6) |
| Good questions with `reword` or `replace`, of 6 | 1 (3) | 3 (4) |
| Serious warnings that state no known defect | 5 (4) | 7 (11) |

It finds 4 of 8 defects of `comprehension` and 3 of 6 of `brevity`. On the held-out half it finds none of the 2 defects of `brevity`.
The author of the brief read the tuning half first, so the held-out half is the fair measure. It has 2 more defects found, from
one run. That is a small difference.
