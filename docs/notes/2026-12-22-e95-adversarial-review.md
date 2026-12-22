# Adversarial review of E95

Date: 2026-12-22. Method: the `adversarial-pr-review` skill. Three fresh agents
hunted, one for each chunk. Three other fresh agents tried to refute the claims.

```
Scope: the commits 72c5b7c7 and 0799f9bd (QUIZ-1223, QUIZ-1224, QUIZ-1264, QUIZ-1270)
Checks: domain 1308, server 620, frontend 1682, e2e 63 and 1 skipped, build pass,
        lint pass (0 errors), skill tests 88 pass
Hunted: 3 chunks, 24 findings. After the merge of duplicates and the split of
        double claims: 25 claims, 21 stand in full or in part, 4 refuted.
```

Two steps differ from the skill. One refuter took all claims of a chunk, to limit the
cost. The author made the fixes, so no fresh agent read them.

## Fixed, with a test where the code changed

1. **[major]** `review-schema.mjs`: the check for a comparing word matched `first` in
   `the first round` and `first-token`, so it rejected a correct review. `first` now
   counts only at the end of a question.
2. The same check passed when the list held a different word. Each word now needs its
   own entry. Tests now cover all four words.
3. A `reword` or `replace` with no finding passed. It is a problem now.
4. `compare-reviews.mjs`: when both reviews failed a question, a disagreement started
   no investigation, and an open one did not go to the user.
5. An investigation of a question with no second review was dropped with no message.
   The script stops on it now.
6. `sameObjective: false` had no effect. It cannot go with a cause that clears now.
7. The comparison did not show a missing fact that does not change the answer. It does.
8. `reveal-reviews.mjs`: a blocker or major finding on the answers or the information
   asked for no second review. It does now. This also makes the status `agreed` possible.
9. `SKILL.md`: two opposite instructions for the no-knowledge flag, a wrong statement
   on the major findings, and a draft number that did not agree with a folder name.
10. `corrected-questions.ts`: one cause that the ledger does not hold (LiveBench), one
    finding given to the wrong year (Ambiguous tickets), the word `short` in the key of
    AI productivity, and a header that said the defects were gone.

Two facts in the setups were not in the ledger. A fresh agent read the papers, and both
are true: the subjects of LiveBench (arXiv 2406.19314), and the definition of a debugging
prompt in the Replit study (arXiv 2507.22614). The file names the source.

## Open

- A `keep` passes when a comparing word is not stated, or when another reading leads to
  a different answer and no finding says so. The brief is stricter than the schema. A fix
  changes the brief, so it needs a new measurement. **Filed** as QUIZ-1272.
- `--count` keeps the last result in folder order, and not the newest. No present data
  shows it. **Filed** as QUIZ-1273.
- Model stability and Privacy policies still show the key by form. **In** QUIZ-1264.

## Refuted

- `keep` with a missing fact that does not change the answer. QUIZ-1211 permits it.
- A missing fact that is only in the defense of an answer. Those entries are conditions.
- The `keep` of Replit debugging hides a missing fact. That fact is the tested answer.
- `--count` counts a reworded question again. New words make a new question (ADR 0006).

## Not reviewed

- The stored JSON reviews, except where a claim used one.
- The fixes of this note.
