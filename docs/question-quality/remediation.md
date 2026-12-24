# The remediation of one bank file

This page is the repeat procedure of QUIZ-1250. The pilot was `domain/src/vibe-coding-questions/mid.ts`,
on 2026-12-24. One run takes one bank file.

1. List the defects of the file with `node domain/scripts/rank-questions.mjs <file>`. Ignore the questions
   that the list marks as keep.
2. Read the ledger row of each question: the claim, the grade and the boundary.
3. Write the new question over the old one at the same position. Give it an `intent` and a reason for each
   wrong answer. Give it no `id` when the meaning changes, as ADR 0006 says.
4. Run `node domain/scripts/question-rules.mjs --since HEAD` until it prints no Error and no Warning.
5. Run the evidence scope review first, for ten drafts in one agent. If a draft fails two times, change it
   before a blind review.
6. Run the blind review for ten questions in one agent. Then run the comparison of the objectives and the
   explanation review together in a second agent. `batch-prompts.mjs` of `reviewing-question-clarity` writes
   the prompts, and the agent type is `question-reviewer`.
7. Run `verdict-reviews.mjs` and use its verdict, not the word of the blind reviewer.
8. After one failed repair, write a different question about the same claim. After three failed drafts in
   total, stop. Put the original back, and tell the user.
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

The pilot used one general agent for each review. The batches of QUIZ-1322 cost much less:

| Reviews of one question | Tokens for each question |
|---|---|
| One blind review in one general agent | about 92,000 |
| One blind review in one `question-reviewer` agent | about 43,000 |
| Ten blind reviews in one `question-reviewer` agent | about 6,300 |
| The three reviews that see the key, for six or seven questions in one agent | about 12,500 |

So one full round of a question costs about 19,000 tokens. The estimates in QUIZ-1294 to QUIZ-1321 use the
cost of the pilot, and they are too high now. The first file after the pilot gives the new estimate, because
the drafts and the second rounds also cost tokens. Do not correct one question alone. Question 48 used 14
agents and about 603,000 tokens in four drafts (QUIZ-1323), as much as a question of the pilot. Collect about
ten questions first. [The regression set](regression-set.md) has the quality.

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
