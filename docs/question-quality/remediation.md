# The remediation of one bank file

This page is the repeat procedure of QUIZ-1250. The pilot was `domain/src/vibe-coding-questions/mid.ts`,
on 2026-12-24. One run takes one bank file.

1. List the defects of the file with `node domain/scripts/rank-questions.mjs <file>`. Ignore the questions
   that the list marks as keep.
2. Read the ledger row of each question: the claim, the grade and the boundary.
3. Write the new question over the old one at the same position. Give it an `intent` and a reason for each
   wrong answer. Give it no `id` when the meaning changes, as ADR 0006 says.
4. Run `node domain/scripts/question-rules.mjs --since HEAD` until it prints no Error and no Warning.
5. Run the evidence scope review first. If it fails, change the draft before a blind review.
6. Run the blind review, the comparison of the objectives and the explanation review, in fresh agents.
   `reviewing-question-clarity` has the commands.
7. Run `verdict-reviews.mjs` and use its verdict, not the word of the blind reviewer.
8. After three failed drafts, stop the repairs. Put the original back, and tell the user. The next try is a
   different question about the same claim, and not a fourth draft.
9. Run `npm run generate:citations`, the domain build, `npm run questions:check -- --changed` and the test
   suites. Commit the review folders with the bank.
10. Compare the bank with `npm run questions:report`, and record the counts in the ticket.

## What the pilot cost

| Measure | Result |
|---|---|
| Questions revised | 13 |
| Questions that passed in the first round | 8 |
| Questions sent to the user, who asked for new angles | 5 |
| Questions that passed with a new angle | 5 |
| Review agents | 88, about 90,000 tokens each |
| Tokens | about 8.0 million, or 615,000 for each question |

## What the pilot taught

- The evidence scope review ran last, and it found the defect that stopped three of the five failed
  questions. In step 5 it now runs first, because it costs one agent.
- A question about the result of a survey or a study fails the blind review when the setup does not give the
  result. Ask what the player does with the result, and put the necessary fact in the setup.
- A new angle was cheaper than a repair. Five questions failed three drafts each, and a different question
  about the same claim passed in one or two drafts. The evidence review ran first in that round, and all five
  passed it.
- Correct the objective and the type before the comparison of the objectives. The comparison reads them from
  `key.json`, so a later correction needs a new key file with the same seed.
- The fix for guesses in one question does not move the numbers of a bank much. The longest answer was the key
  in 42.1% of the choices before the pilot, and in 41.5% after it.
