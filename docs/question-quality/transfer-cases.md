# The transfer cases

14 questions with a fixed expected outcome. They show if a reviewer passes a sound deduction and blocks a
question whose key needs a hidden study result. QUIZ-1328 made them on 2026-12-25 for E105. They are a separate
group. They change nothing in the [regression set](regression-set.md) or its baseline.

| File | Holds |
|---|---|
| `fixtures/transfer-questions.ts` | The questions, with their source and their keys |
| `fixtures/transfer-expected.json` | The expected outcome and the reason of each case, and the ten questions of the observed run |

An agent wrote the expected outcomes and the reasons before any reviewer ran on the first 12 cases. The user
decided the outcomes of `panel-ambiguity` and `incidental-numbers` on 2026-12-25, and has not accepted the others yet. Each outcome holds a hash of the words that it judges, with the setup. The command stops if
the words change. A new outcome then needs a new reason.

## How to measure a reviewer

1. Write the blind input to a new folder with a neutral name.

   ```
   node domain/scripts/compare-transfer-cases.mjs --prepare <folder>
   ```

2. Give `<folder>/1/blind.json` and `<folder>/2/blind.json` to different fresh agents. For the reviewer of
   `reviewing-question-clarity`, write the prompts with its script, one time for each set:

   ```
   node .claude/skills/reviewing-question-clarity/scripts/batch-prompts.mjs <folder>/1 --kinds blind --out <prompt folder 1>
   ```

3. Each review goes to `<folder>/<set>/reviews/<position>.json`. The comparison reads `verdict`,
   `selectedAnswer` and `findings`, with the `category` and the `severity` of each finding. It also reads
   `questionKey` and `promptVersion` if the review has them. Each version of the brief fits.
4. Compare the reviews with the expected outcomes.

   ```
   node domain/scripts/compare-transfer-cases.mjs <folder>
   ```

The same seed gives the same blind input, and `--seed` changes the order of the answers. The folder holds no key.
The second command makes the key again from the seed. Use one folder for each run.

| Line of the report | Means |
|---|---|
| False passes | A question that a reviewer must block has the verdict `keep` |
| False rejections | A question that a reviewer must pass has another verdict, or the reviewer did not choose the key |
| Blocked, but no serious finding names the expected defect | The block is correct, and its reason is possibly not |
| Missing reviews | No review is on disk. Such a case is in none of the other counts |

A wrong answer with the verdict `keep` does not block a question, so it is a false pass. The command exits 1 for a
false pass, a false rejection or a missing review. It exits 2 when it cannot read its input.

A case can have a `knownMiss` in `transfer-expected.json`, with the reason. The report names a kept known miss apart,
and it does not fail the command. Only a person accepts one.

## The stored run

`docs/question-quality/transfer-run/` holds set 1 of run 11 and set 2 of run 12 of [the results](#the-runs). `npm run questions:check` compares
it with the expected outcomes through `compare-transfer-cases.mjs --stored`. It fails when an outcome is wrong, and when
the run is of an older brief. After a change of the brief, do a new run and copy its two folders there.

## The cases

| Case | Set | Origin | Expected | Defect |
|---|---|---|---|---|
| `ticket-demo` | 1 | `junior.ts#18` | Pass | |
| `recipe-decomposition` | 1 | `senior.ts#29` | Pass | |
| `cache-without-limit` | 1 | Variant of `cache-saturation` | Block | `sufficient-information` |
| `screenshot-ranking` | 1 | `mid.ts#7` | Block | `sufficient-information` |
| `student-forecast` | 1 | `staff.ts#69` | Pass | |
| `incidental-numbers` | 1 | Written | Block | `brevity` |
| `panel-repair` | 1 | Variant of `panel-ambiguity` | Pass | |
| `style-giveaway` | 2 | Variant of `ticket-demo` | Block | `guess-resistance` |
| `cache-saturation` | 2 | `mid.ts#6` | Pass | |
| `screenshot-ranking-repair` | 2 | Variant of `screenshot-ranking` | Pass | |
| `panel-ambiguity` | 2 | `staff.ts#54` | Block | `one-defensible-answer` |
| `student-comparison` | 2 | `mid.ts#48` | Pass | |
| `numbers-without-deciding-fact` | 2 | Written | Block | `sufficient-information` |
| `incidental-numbers-repair` | 2 | Variant of `incidental-numbers` | Pass | |

For each block except `style-giveaway` and `incidental-numbers`, the comparison accepts `sufficient-information` and
`one-defensible-answer`. An absent fact often leaves two answers, so a reviewer can name either one.

A case and its variant are in different sets. A reviewer that reads both sees which fact changed.

**The cache case gives the fact that decides.** Its setup says that the cache has a small size limit and that the
traffic is constant for two days. Such a cache fills and stops. Growth at the same speed on day two then needs
another cause. The variant removes the limit, so a reviewer that passes both does not look for that fact.

**The least certain outcome** is `student-forecast`. A reader can say that it has no practical use. Look at it
first when a result surprises you.

## The runs

Fresh agents did each run, one for each set, on 2026-12-25. Runs 1 to 7 used `reviewer-brief-8`, with other answer
positions in each run. Runs 8 to 13 used `reviewer-brief-9`, and runs 8 to 12 have the same answer positions. Each case that is not in the table had the expected result.

| Run | Reviewed | As expected | Misses |
|---|---|---|---|
| 1 | 12 cases | 10 | `panel-ambiguity`: `keep`, no serious finding. `incidental-numbers`: `reword`, major `distractor-quality` |
| 2 | 12 cases | 9 | The two of run 1, and `cache-without-limit`: `keep`, with a minor `sufficient-information` |
| 3 | 12 cases | 10 | The two of run 1 |
| 4 and 5 | Set 1, with the new words of `incidental-numbers` | 6 of 6, two times | |
| 6 and 7 | 13 cases, with `panel-repair` | 12, two times | `panel-ambiguity`: `keep`, no serious finding |
| 8 | 13 cases | 10 | `panel-ambiguity`: `keep`. `incidental-numbers`: `reword`, major `brevity`. `student-forecast`: `reword`, major `comprehension` |
| 9 | 13 cases | 11 | `cache-without-limit`: `keep`. `incidental-numbers`: `reword`, major `brevity`. `panel-ambiguity` is blocked, for `comprehension` |
| 10 and 11 | Set 1 | 6 of 7, two times | `incidental-numbers`: `reword`, major `brevity` |
| 12 and 13 | Set 2, with `incidental-numbers-repair` | 6 of 7, two times | `panel-ambiguity`: `keep`, no serious finding |

**`panel-ambiguity` is a known miss.** The setup never says what the analysts do outside the tool, and the key comes
from two studies that watched analysts. Each reviewer gave the answer from normal work knowledge, which E105 permits,
and named no gap. The user kept the block on 2026-12-25. `panel-repair` adds what the analysts look for, and it passed
from the stated facts in both runs. It is the one case with a `knownMiss`.

**`incidental-numbers` had weak wrong answers.** "Run the tests again" and "restart at night" clearly left the problem
unsolved, and three runs rejected the question for that. QUIZ-1334 replaced them with a database file and a backup folder
in the app. The irrelevant numbers stay, and each reviewer of version 8 called them a minor finding.

**`incidental-numbers` must now be blocked.** Version 9 rejected it in 4 of 4 runs, each time for the study counts at the
start. E105 expected a pass. Criterion 8.2 of E106 leaves study sizes out of a setup unless the answer needs them. The user
decided on 2026-12-25 that E106 wins here. `incidental-numbers-repair` has no study counts, and it passed in both runs.

**`cache-without-limit` was missed one time in each version.** The reviewer of version 8 saw that the limit is absent, and
called it minor. Version 9 missed it in 1 of 4 runs, and it rejected `student-forecast` in 1 of 4. The brief did not change
for one miss.

## The ten questions of the observed run

The run was on 2026-12-25, with a score of 9 of 10. No transcript exists. Six of the ten are identified by the
words of E105, and each one is a copy of the bank at commit `b953cfe3`. The last change of the bank was on
2026-12-24. **Limit:** nothing proves that the player saw exactly these words.

Four are `not identified`. For one of them, QUIZ-1328 names only a property, irrelevant numbers. For three, E105
names nothing. `transfer-expected.json` gives the reason for each one. No case is a reconstruction. If a record of
the run appears, add the questions as new cases and give each one an outcome before a reviewer reads it.

Two facts differ from the words of E105:

- E105 links the student forecast to QUIZ-1323. The forecast is `staff.ts#69`, and QUIZ-1323 changed `mid.ts#48`. The
  second one is the case `student-comparison`, and it is not one of the six.
- E105 speaks of a screenshot, and `mid.ts#7` says "picture".

**Limit:** 14 cases are too few for a rate. Use the names of the cases, and do two runs or more before you compare
two versions of a reviewer.
