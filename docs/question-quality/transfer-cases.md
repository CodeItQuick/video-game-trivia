# The transfer cases

12 questions with a fixed expected outcome. They show if a reviewer passes a sound deduction and blocks a
question whose key needs a hidden study result. QUIZ-1328 made them on 2026-12-25 for E105. They are a separate
group. They change nothing in the [regression set](regression-set.md) or its baseline.

| File | Holds |
|---|---|
| `fixtures/transfer-questions.ts` | The questions, with their source and their keys |
| `fixtures/transfer-expected.json` | The expected outcome and the reason of each case, and the ten questions of the observed run |

An agent wrote the expected outcomes and the reasons before any reviewer ran on the cases. The user has not
accepted them yet. Each outcome holds a hash of the words that it judges, with the setup. The command stops if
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

## The cases

| Case | Set | Origin | Expected | Defect |
|---|---|---|---|---|
| `ticket-demo` | 1 | `junior.ts#18` | Pass | |
| `recipe-decomposition` | 1 | `senior.ts#29` | Pass | |
| `cache-without-limit` | 1 | Variant of `cache-saturation` | Block | `sufficient-information` |
| `screenshot-ranking` | 1 | `mid.ts#7` | Block | `sufficient-information` |
| `student-forecast` | 1 | `staff.ts#69` | Pass | |
| `incidental-numbers` | 1 | Written | Pass | |
| `style-giveaway` | 2 | Variant of `ticket-demo` | Block | `guess-resistance` |
| `cache-saturation` | 2 | `mid.ts#6` | Pass | |
| `screenshot-ranking-repair` | 2 | Variant of `screenshot-ranking` | Pass | |
| `panel-ambiguity` | 2 | `staff.ts#54` | Block | `one-defensible-answer` |
| `student-comparison` | 2 | `mid.ts#48` | Pass | |
| `numbers-without-deciding-fact` | 2 | Written | Block | `sufficient-information` |

For each block except `style-giveaway`, the comparison accepts `sufficient-information` and
`one-defensible-answer`. An absent fact often leaves two answers, so a reviewer can name either one.

A case and its variant are in different sets. A reviewer that reads both sees which fact changed.

**The cache case gives the fact that decides.** Its setup says that the cache has a small size limit and that the
traffic is constant for two days. Such a cache fills and stops. Growth at the same speed on day two then needs
another cause. The variant removes the limit, so a reviewer that passes both does not look for that fact.

**The least certain outcomes** are `panel-ambiguity` and `student-forecast`. A reader can say that an
experienced analyst knows the answer of the first one from work. A reader can say that the second one has no
practical use. Look at these two first when a result surprises you.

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

**Limit:** 12 cases are too few for a rate. Use the names of the cases, and do two runs or more before you compare
two versions of a reviewer.
