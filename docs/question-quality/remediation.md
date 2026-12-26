# The remediation of one bank

This page is the repeat procedure for QUIZ-1294 to QUIZ-1321. It starts from objectives (E105). The model is
[the Vibe Coding pilot](vibe-coding-pilot.md). One run takes one bank file, and one pull request holds one file.

## Before the first file

1. Give the bank a blind review of about 20 questions. If most of them get `keep`, replace only the questions that
   fail. Each question also costs the players their history.
2. Write the catalogue. `designing-learning-objectives` turns a claim into one objective, and the author adds the situations. For 100 questions in a tier, it needs 20 objectives with
   five situations each. Each tier uses each situation one time.
3. Print the claims that the lessons of the area cite. Each one must stay in at least one question, or the domain build
   fails with "unknown claim". Each lesson needs five questions with a key claim. Give each claim to a position now.
   `npm run claims-without-question -- <area>` in `domain/` lists the claims and the lessons that miss a question.

## One file

1. Give one author agent two objectives, ten positions and [the author brief](author-brief.md). It writes one file for each draft. Do not
   start a review before the author reports. Then run
   `npm run claims-without-question -- <area> --drafts <bank file> <draft files>` in `domain/`, and correct what it names.
2. Write the drafts into the bank with `npm run drafts-to-bank -- <bank file> <draft files>` in `domain/`. Read the plan, and
   run it again with `--apply`. It writes each question at its position, with its ledger references and its entry in the mapping.
   Never insert or delete a question, because a ledger reference is `file#index`.
3. Run `node domain/scripts/question-rules.mjs --since HEAD` until it prints no Error and no Warning.
4. Run the blind review and the evidence review at the same time, ten questions for each agent. `batch-prompts.mjs` of
   `reviewing-question-clarity` writes the prompts, and the agent type is `question-reviewer`.
5. Correct the questions that failed, and send only those to new agents. After two failed drafts, write another question.
   After three, give the position another claim or no claim.
6. When the words of a question do not change any more, run the explanation review with the comparison of the objectives.
   Run `explanation-reviews.mjs` and `compare-objectives.mjs` for each folder, or `questions:check` fails.
7. Use the verdict of `verdict-reviews.mjs`, and not the word of the blind reviewer.
8. Run `npm run generate:citations`, the domain build, `npm run questions:check -- <file> --changed` and the test suites.
   Commit the review folders with the file.
9. Measure the file with `guess-keys.mjs` and `npm run questions:report`. Play one sitting. Record both in the ticket.

## What to expect

| Measure | Pilot of E105 |
|---|---|
| Tokens for each question, with drafts, reviews and corrections | about 55,000 |
| Agents for one file of 100 questions | about 64 |
| Time for one file, with the agents in parallel | about one hour |
| Drafts that pass the first blind and evidence reviews | 78 to 95 of 100 |

The sizes in QUIZ-1294 to QUIZ-1321 use the cost of an older pilot, and they are too high.

## What the pilots taught

- **Put the fact of the study in the setup, and ask what the player does with it.** A question about a hidden result fails.
- **A question without a claim is better than a question with a claim that only comes near.** The evidence review fails the second.
- **Do not state the answer in the setup.** A last sentence with the result of a study often names the key in general words.
  Put that sentence in the explanation.
- **A new question is cheaper than a third repair.**
- **When one agent starts many others, the main session stays small.** Give it a list of the prompt files, and no question.
- **A test that points at a bank position breaks.** Link a fixture to a claim id, or copy the words.
- **Do not run the server suite beside the domain suite or the frontend suite.** Four tests passed their time limit under load, and
  passed alone.
- **If a lesson claim has its only question in one tier, that tier merges first.**
