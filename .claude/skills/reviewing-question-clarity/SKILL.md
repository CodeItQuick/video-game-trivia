---
name: reviewing-question-clarity
description: Use when a new or reworded multiple-choice question in domain/src/*-questions/*.ts needs a second opinion from a reader that cannot see the correct answer. Writes the blind form of each question, sends each one to a fresh agent that paraphrases it, picks an answer, defends all four and lists what is missing, checks each review against a schema, and only then reveals the key. A conflict or an ambiguity gets a second blind review. Then compares the objective that the reviewer inferred with the written intent of the question. Also use after a pass of sharpening-quiz-questions, when a player reports that a question is unclear or has two correct answers, or when a count of review results by bank, topic or defect category is necessary.
---

# Reviewing Question Clarity

## Overview

An author knows the key, so the author cannot read a question as a player does.
In a bank file the key is always the slot `c`, so a reader of the file knows the
answer from the field name. This skill gives each question to a reader that sees
only what a player sees, and it records what that reader understood.

The review does not prove that a key is correct or wrong. It finds a question
that a competent reader misreads, cannot answer, or can answer from its form. A clear puzzle
that a careful reader solves from its facts is a good question (E105).

## Place in the question workflow

`docs/question-quality/workflow.md` shows the whole route. This skill is step 6.

- **Owns:** the blind review of a question.
- **Input:** one bank file, and the positions of its new or changed questions.
- **Output:** one review for each question, as JSON, a `results.json` that joins the reviews to the key, a `second-results.json` for the questions with a second review, an `objective-results.json` for the questions with an intent, a `scope-results.json` for the questions with a claim, an `explanation-results.json`, and a `verdicts.json` with a score from 0 to 100 and a verdict for each question.
- **Next:** the revision loop of this skill for a `reword` or a `replace`, the user for an `escalate`, and the end for a `keep`.

**Not for:** the words of a question (`sharpening-quiz-questions`), the link from
a question to its evidence (`keying-a-bank-to-its-ledger`), or a survey bank,
which has no key. When two requirements conflict,
`docs/question-quality/precedence.md` decides.

## Why the reviewer must be a fresh agent

You probably wrote or read the question in this session, so you know the key and
the reason for each word. A review from this session repeats what the author
believes. A fresh agent has no history: it gets the reviewer brief and the
questions of its batch, and nothing else. Do not give it the bank file, the path of the bank,
the ledger, an earlier review, or a sentence about why the question exists.

One fresh agent reviews up to ten questions. Most of the cost of an agent is its start, so a batch is
much cheaper than one agent for each question. On ten held-out questions it found as many known
defects (QUIZ-1322, `docs/question-quality/regression-set.md`).

## Process

Work on **one bank file for each run**.

### 1. Choose the questions

Review each new or changed question one time or more. `git diff` on the bank file shows them. A
whole file is too many for one run: a file of 100 questions is 20 agents or more.

From the repository root, `npm run questions:review:blind -- domain/src/<area>-questions/<file>.ts --changed`
does the choice and step 2 together. It leaves out a question with an Error of the rules and a
question with a finished review of the present words. It names the folder of a review that started
and did not finish. **Continue in that folder first.** `--batch 10` is the largest number of questions of a
run. After a change of the brief, `--again` also takes the questions that an older version reviewed.
An edit of the words, the claim or the explanation ends an approval. `docs/question-quality/commands.md`
gives the rules.

Each of them needs an `intent` before step 2, because step 2 copies it to
`key.json`. If one has none, `sharpening-quiz-questions` writes it first.

### 2. Write the blind form

For questions that you name by hand, use the script below. Use the folder of `questions:review:blind`
in each later step if that command wrote the form.

```
cd domain
npm run blind-questions -- src/<area>-questions/<file>.ts --out ../docs/question-quality/reviews/<area>-questions/<batch> --only 12,13,14
```

`<batch>` is a neutral name, such as `batch-12`. The reviewer sees the path, and the name of the bank file is its tier.

The script writes two files to the folder. `blind.json` holds the setup, the
question and the four answers of each question, in a shuffled order under the
labels A to D. `key.json` holds the slot behind each label and the written intent. Each file records the
seed, and `--seed <text>` repeats an order.

**Do not open `key.json`.** Only the scripts of steps 5 to 7 read it.

### 3. Send the questions to fresh agents

```
node .claude/skills/reviewing-question-clarity/scripts/batch-prompts.mjs <folder> --kinds blind --out <a scratch folder>
```

The script writes one prompt file for each ten questions, and prints its path. Each prompt is
`references/reviewer-brief.md`, word for word, with a list of questions. It leaves out a question
that has a review, and it stops when the path shows the tier. A setup with a block, a table or a list comes a second time after the list, with its
line breaks, because JSON shows them as `\n`. For each prompt file, spawn one fresh agent of the type `question-reviewer`,
with only this text: "Read the file <path> and do exactly what it says. It is your complete task.
Open no other file than the ones it names." That agent type has two tools, so it starts with a
small context. If the type is not available, use a general agent.

The agent writes one file for each question, `<folder>/reviews/<position>.json`. If the path of the
folder tells something about the questions, such as "corrected", use a neutral path and copy the files.
Spawn all agents of a run in one message, so that they run in parallel. Do not change the brief for
one question. A change to the brief is a new `promptVersion`, and a result is comparable only with
results of the same version.

### 4. Check the reviews

```
node .claude/skills/reviewing-question-clarity/scripts/review-schema.mjs docs/question-quality/reviews/<area>-questions/<batch>
```

The script fails when a review is missing, is not JSON, or does not fit the
schema `REVIEW_SCHEMA` of that file. **Do not repair a review yourself.** You know
more than the reviewer, and an edit puts that knowledge into the review. Delete
the file, and do step 3 again: the script then writes a prompt for that question only. If the second review also
fails, report the question and the problem line.

### 5. Reveal the key

```
node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs docs/question-quality/reviews/<area>-questions/<batch>
```

The script runs the check of step 4 again, and it reads `key.json` only when each
review passes. So each review is on disk before the key is revealed. It writes
`results.json`, and it prints one line for each question and the counts.

Under a question that **fails**, the script prints the reason and the information
that resolves it. There are six reasons:

- `assumption-missing`: the answer needs a fact that the text does not give and that a person who knows the subject cannot know, and the answer changes without it.
- `comparison-undecided`: nothing states what decides "best", "most likely", "most effective" or "first", and another reasonable choice changes the answer.
- `second-answer`: a second answer is `defensible` under the given facts.
- `no-answer`: no answer is `defensible`.
- `study-result-hidden`: the answer needs a measured result, a size or a ranking that the text does not give, also when a decision at work depends on it. A question that gives the data and asks what the data supports does not fail.
- `answer-given-away`: the style of the answers, a set of implausible alternatives or a leaked key shows the answer that the reviewer chose.

A stated fact, prior knowledge, elimination on substance and an `edge-case` answer do not fail a question. The
schema check rejects a `keep` on a question that fails, a `keep` with a blocker or a
major finding, and a `keep` with another reading that the text does not remove.

The script also prints each other reading with the information that removes it, and
tells if that information is in the text. For each question it prints the solution method, the concept, the
decisive clues and the assumed knowledge. Last, it names
the questions that need a second review.

It keeps judgments and measurements apart, on the screen and in `results.json`:

- `judged`: what the reviewer judged. The difficulty, the reading effort, who finds the answer, the sentences to remove
  and the unclear phrases.
- `measured`: the words that the script counted, also the words of the sentences to remove.
- `intentFindings`: the script compares the difficulty with the tier of the file, and `outsiderFindsAnswer` with
  `needsSoftwareKnowledge` of the intent. A difference is a finding with a reason and a correction. The reviewer saw neither
  one, so do not ask it to explain the difference. The finding takes no points, and `verdicts.json` lists it as an improvement.

### 6. Run a second review on each conflict

One review does not decide the fate of a question. `reveal-reviews.mjs` asks for a
second review when the first answer is not the key, the question fails, the verdict is
`escalate`, a finding states a factual defect, or a blocker or major finding has the
category `one-defensible-answer` or `sufficient-information`. If it names no question, go to step 7.

For each named question, spawn one new fresh agent. Give it `references/reviewer-brief.md`, word for
word, the same question object from `blind.json`, and `<folder>/second-reviews/<position>.json` as the
output file. A second review has no batch. Tell the agent nothing about the first review or the reason. Then run:

```
node .claude/skills/reviewing-question-clarity/scripts/compare-reviews.mjs docs/question-quality/reviews/<area>-questions/<batch>
```

The script checks the second reviews by the same schema. It prints the answer, the
objective and the missing facts of both reviews, and it writes `second-results.json`.

| Status | Means |
|---|---|
| `agreed` | The two reviews agree with each other and with the key, and neither fails the question |
| `blocked` | Both reviews fail the question for the same answer, or the investigation found a defect. The question does not ship until the fix is in |
| `to-investigate` | Any other conflict. The script exits 1 until the investigation is on disk |
| `cleared` | The investigation found no defect |
| `for-the-user` | The investigation did not decide |

**Investigate each `to-investigate` question.** Read both reviews, the question and
the claim in the ledger. You know the key here, and that is correct: this step is not
blind. Write `<folder>/investigations/<position>.json`, and run the script again:

```json
{ "questionKey": "...", "cause": "fact-missing", "sameObjective": true, "explanation": "...", "fix": "..." }
```

`sameObjective` says if the two inferred objectives name one concept. A question that
two readers read as two concepts is not clear, also when both chose the key. The script
refuses `false` with a cause that clears the question. It prints both objectives for an
`agreed` question too: if they name two concepts, treat the question as `reword`.

| `cause` | Use it when | Status |
|---|---|---|
| `fact-missing` | The reviewers filled one gap with different assumptions | `blocked` |
| `two-defensible-answers` | The given facts support a second answer | `blocked` |
| `factual-defect` | The evidence does not support the key or a stated fact | `blocked` |
| `evidence-unknown-to-reviewer` | The claim supports the key, and the text and general knowledge do not lead to it. The key needs a hidden study result. The fix gives the data in the question, or asks for the principle | `blocked` |
| `answer-given-away` | The style, implausible alternatives or a leaked key shows the key | `blocked` |
| `odd-review` | One review misread a fact or the data that the text states. Quote the words | `cleared` |
| `open` | You cannot decide | `for-the-user` |

Four rules hold for each investigation:

- **A disagreement is not proof that the key is wrong.** It is the start of an investigation.
- **Agreement is not proof that the key is correct.** The reviewers cannot see the evidence. If the ledger does not support the key, the cause is `factual-defect`, also when both reviewers chose the key.
- **Do not reject a defensible answer because the author preferred another one.** The reason must be a fact of the text or of the ledger.
- **Do not decide by a third review.** A vote hides the cause. Use `open`, and give the user both reviews.

### 7. Compare the objectives

```
node .claude/skills/reviewing-question-clarity/scripts/compare-objectives.mjs --prepare docs/question-quality/reviews/<area>-questions/<batch>
```

The script writes `objectives.json`: the objective that the reviewer inferred, next
to the `intent` of the question. It refuses to run before step 5. It names each
question with no intent, and nothing compares those. If you add an intent now, run
step 2 again with the same `--only` and with `--seed` and the seed of `blind.json`.
A different seed changes the labels under the finished reviews.

Read `references/objective-brief.md`. Give the brief to one fresh agent, with the
three paths filled: `objectives.json`, the description of the assessment types and the
folder `comparisons/`. The agent also checks that the assessment type of the intent fits
the question. This step is not
blind, so one agent compares up to ten questions. It can share its agent with the evidence review and
the explanation review, as [one agent for the reviews that see the key](#one-agent-for-the-reviews-that-see-the-key)
shows. Then check the result:

```
node .claude/skills/reviewing-question-clarity/scripts/compare-objectives.mjs docs/question-quality/reviews/<area>-questions/<batch>
```

It writes `objective-results.json`, and prints each flag with an explanation and a
fix. Do not repair a comparison yourself. Send it to a new agent.

| Flag | Means |
|---|---|
| `different-concept` | The question tests something else than its written objective |
| `different-type` | The assessment type of the intent does not fit the question. Correct the type in the intent, or change the question |
| `vocabulary`, `reading` (rule QQ030) | The question tests a term or a hard sentence by accident |
| `research-trivia` (rule QQ030) | The answer needs a study result that the text does not give. This is a critical defect |
| `giveaway` | The style, implausible alternatives or a leaked key shows the answer. A sound deduction has no flag |

### 8. Review the evidence

Run the [evidence scope review](#evidence-scope-review), with new agents that see the key.
Without it, a question gets 85 points at most.

#### One agent for the reviews that see the key

The evidence review, the explanation review and the comparison of the objectives all see the key.
Prepare the inputs of all three first: `scope/scope.json` in the review folder, `explanations.json`
and `objectives.json`. Then one agent does all three for up to seven questions:

```
node .claude/skills/reviewing-question-clarity/scripts/batch-prompts.mjs <folder> --kinds scope,explanation,objective --size 7 --out <a scratch folder>
```

Spawn the agents as in step 3, and run the three check scripts. The script refuses `blind` together with
another kind, because a blind reviewer must not see a key.

**One failed evidence review is not a confirmed defect.** The reviewer varies: of 13 approved questions,
three batches failed 3, 1 and 2, and only one question failed in all three. Move the failed review files
out of `scope/scope-reviews/`, and run `--kinds scope` again for those questions. If a question fails
again, correct it. If it passes, keep the second review and say so in the report.

For a new draft, run `--kinds scope` alone
first, because a draft that fails the evidence needs no other review.

### 9. Give the verdict, and act on it

```
node .claude/skills/reviewing-question-clarity/scripts/verdict-reviews.mjs docs/question-quality/reviews/<area>-questions/<batch>
```

The script scores each question on `docs/question-quality/rubric.md`, and it writes
`verdicts.json` with one verdict and its reason for each question. Do not give a number or a
verdict yourself: two agents give two answers, and the script gives one. The verdict of the
script counts, and not the `verdict` field of one blind review.

| Verdict | When | What to do |
|---|---|---|
| `keep` | 90 points or more | Nothing |
| `keep`, "with small improvements" | 80 to 89 points | Read the list of improvements. A change is optional, and new words need a new review |
| `reword` | 70 to 79 points, a critical defect, or a serious finding of `comprehension` or `brevity` | Start the [revision loop](#revision-loop) |
| `replace` | Below 70 points, or a key that is wrong or that the evidence contradicts | Start the revision loop with a large revision. If the objective itself is weak, use the section "Revise a file" of `sharpening-quiz-questions` |
| `escalate` | An investigation stays open | Give the user both reviews and the investigation |
| None yet | A second review or an investigation is missing | Do step 6. The script exits 1 |

**A serious finding on the words or on extra text overrides the score.** One blind review is enough, because the fix is
a change of words. Without this rule such a question keeps 88 points.

**A confirmed critical defect overrides the score.** One blind review does not confirm it.
Two blind reviews, an investigation, a review that sees the evidence, or rule QQ002 does.
An investigation that
clears a conflict also gives back the points that the rejected claims took. `CRITICAL` in the
script lists the twelve defects, and `rubric.md` says what confirms each one.

**Each new or changed question gets a blind review.** A question inside its word budget, or
with no flag from a script, gets one too. The verdict script reads reviews only, so it gives no
verdict to a question that nobody reviewed.

A flag of step 7 other than `different-concept` and `research-trivia` does not change the verdict. Give it to
`sharpening-quiz-questions`. If the written objective is the weak part, change the intent, and
report the old one.

### 10. Review the explanation, and keep the results

Do this when the words of the question no longer change. Run the
[explanation review](#explanation-review), then run the script of step 9 again. Rule QQ031 of
`npm run check-questions -- --since main` fails until the explanation is approved.

To write `scores.json` with the points of each dimension, run `score-reviews.mjs` on the folder.
With `--compare <folder before> <folder after>`, it shows what a rewrite changed.

Commit the folder: `blind.json`, `key.json`, `reviews/`, `results.json`, `verdicts.json`,
`scores.json` if you wrote it, and the files of steps 6 to 8. The counts read each `results.json`:

```
node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs --count docs/question-quality/reviews
```

It prints one group of counts for each version of the brief, and a question counts one
time in a version. If a question has more than one result in a version, the newest `date` in
`results.json` counts, and a file with no date is the oldest. New words make a new `questionKey`, so a reworded question counts again. A group holds, by bank, by topic and by defect category: the questions reviewed, the
questions where the reviewer chose an answer that is not the key, and the
questions with a verdict that is not `keep`. A topic is a tag of the question. A
defect category is one of the nine requirements of
`docs/question-quality/precedence.md`.

## Revision loop

A question with a `reword` or a `replace` goes to an author agent, and each draft gets new
reviews. The loop stops after three failed drafts, and then the user gets the question with its
history. The bank file does not change before a draft is accepted.

`L` is a new folder, `docs/question-quality/reviews/<area>-questions/loop-<n>`.

1. If the question has no `intent`, write one from the present words first
   (`sharpening-quiz-questions/references/intent-and-identity.md`). The loop keeps it.
2. Start the loop. It writes `original.ts` and `findings-1.json`.

   ```
   node .claude/skills/reviewing-question-clarity/scripts/revision-loop.mjs --start <review folder> --position <n> --bank domain/src/<area>-questions/<file>.ts --out <L>
   ```

3. Spawn one fresh agent with `references/author-brief.md`. It writes `draft-<n>.ts` and
   `responses-<n>.json`, with one response for each finding.
4. Do steps 2 to 8 and the explanation review on `draft-<n>.ts`, in the folder `<L>/draft-<n>`. Each
   reviewer is a new agent, and its prompt names no finding, no draft and no earlier review.
   Use a neutral output path, because "draft-2" tells the reviewer about the loop.
5. Run `node .claude/skills/reviewing-question-clarity/scripts/revision-loop.mjs <L>`.

| Status | What to do |
|---|---|
| `accepted` | Copy the question to its index in the bank, without `source`. Then run the checks of step 5 of `workflow.md` |
| `try-again` | Do 3 to 5 again with the next number. The script wrote the new findings |
| `for-the-user` | Change nothing in the bank. Give the user the folder and the reason of each failure |

The script accepts a draft only when the verdict is `keep`, the score is not lower than the
score of the original, the intent is the same, no rule gives an Error, the evidence review
exists and the explanation is approved. `loop-results.json` holds both scores and the defects that
each draft resolved, kept and introduced. A missing review is an error, and not a failed
draft. Do not delete a failed draft to get one more try.

## The review

One review is one JSON object. `REVIEW_SCHEMA` in `scripts/review-schema.mjs` is
the schema: each field is required, and no other field is allowed.

| Field | Holds |
|---|---|
| `questionKey` | The key of the question, from `blind.json` |
| `promptVersion` | The version of the brief: `reviewer-brief-9` |
| `paraphrase` | The question in the words of the reviewer |
| `inferredObjective` | What the question appears to test |
| `givenInformation` | The facts that the text gives |
| `selectedAnswer`, `selectedReason`, `confidence` | The label that the reviewer chose, the reason, and a number from 0 to 1 |
| `inferredConcept` | The concept or principle behind the question, in words that fit a different situation |
| `solutionMethod` | `stated-facts`, `relevant-knowledge` or `elimination`, which are sound, or `study-result`, `giveaway` or `guess`. The schema check rejects a method that the other fields do not support |
| `decisiveClues` | The words of the text that decide the answer |
| `assumedKnowledge` | What a player must know, because the text does not say it |
| `developerFindsAnswer`, `outsiderFindsAnswer` | If a developer who works with the subject finds the answer, and if an intelligent reader with no software knowledge finds it. The schema check rejects a `keep` when no developer finds it |
| `difficulty` | `Beginner`, `Intermediate`, `Advanced` or `Expert`, by [the difficulty rubric](../../../docs/question-quality/difficulty.md) |
| `assumptions` | Each thing that the answer needs: `text`, `kind` (`stated`, `prior-knowledge`, `missing` or `study-result`), `changesAnswer`, `resolvedBy`. The only place for a missing fact |
| `otherReadings` | Each other reasonable reading: `reading`, the `answer` that it leads to, `removedByText`, `resolvedBy`. The schema check rejects a `keep` when the text does not remove a reading |
| `answerDefenses` | Each of the four answers one time: `answer`, `argument`, `assumptions`, `contradictsScenario`, `standing` (`defensible`, `edge-case` or `wrong`), `reason`, `resolvedBy` |
| `strongestCompetitor` | The label of the best answer after the selected one |
| `comparisons` | Each comparing word of the question: `word`, `decidedBy`, `isStated`, `changesAnswer`, `resolvedBy` |
| `removableSentences` | Each sentence or detail that changes no reasoning when it is gone: `quote`, `reason`. The schema check rejects a quote that the question does not have |
| `unclearPhrases` | Each phrase that needs a second read or that a developer does not say: `quote`, `developerSays` |
| `readingEffort` | `low`, `medium` or `high`. It never changes the difficulty |
| `answerShownByForm` | The label that the form alone shows, or `""`. This is the test of the form with the question covered. `guess-keys.mjs` does the same test on a whole bank |
| `giveaways` | Each other giveaway: `kind` (`implausible-alternatives` or `leaked-key`), `explanation`, `resolvedBy` |
| `findings` | For each defect: `part`, `category`, `severity`, `explanation`, `recommendation` |
| `verdict` | `keep`, `reword`, `replace` or `escalate` |

## When the brief changes

A change to `references/reviewer-brief.md` is a new `promptVersion`. Measure it
before you keep it:

1. Run steps 2 to 5 on the two files in `docs/question-quality/fixtures/`: `reviewed-questions.ts` holds ten defective questions, and `corrected-questions.ts` holds a corrected version of each one. Use a new output folder for each.
2. Give each review, and the `defects` of its fixture with `visibleBlind: true`, to a fresh grader. The grader says which defects the review names.
3. Compare the count with the version before. `reviewer-brief-1` named 9 of 11 on 2026-12-22, and a plain prompt named 8 of 11.
   A second grader compared version 1 with `reviewer-brief-2` on 2026-12-22: each named 10 of 11, and each had 8 in `findings`.
   A third grader compared version 2 with `reviewer-brief-4` on 2026-12-22: 9 and 10 of 11, with 8 and 9 in `findings`.
   A fourth grader compared version 4 with `reviewer-brief-6` on 2026-12-22: 10 and 9 of 11, with 9 and 8 in `findings`. The one difference, a scenario that adds nothing, is a borderline decision of the grader.
   A fifth grader read the reviews of `reviewer-brief-7` on 2026-12-22: 10 of 11, with 9 in `findings`.
4. Count the verdict `keep` in each set. See the table.

5. Measure it on the regression set, two runs or more for each version:

   - Pick the questions of `docs/question-quality/fixtures/held-out-questions.ts` by position, and use the same positions and the same `--seed` for each run and each version. Do steps 2 to 5 for each run, in the folder `docs/question-quality/reviews/regression-set/<version>/held-out-questions/run-<n>`.
   - Do not read the held-out questions. Let a script write each filled brief to a file, and tell each agent to read only that file.
   - Run `node .claude/skills/reviewing-question-clarity/scripts/measure-reviews.mjs --prepare <run folder>`. Give `references/grader-brief.md` to one fresh agent for each run. It reads `grading.json` and writes `grades.json`.
   - Run the same script on the folder of the version, or on the folders of the old and the new version. The last lines then show the change in known defects found, apart from the change in warnings that state no known defect. Keep a new brief only when the first number grows by more than the spread between the runs.

A change to `references/objective-brief.md` is a new `OBJECTIVE_PROMPT_VERSION`.
Swap the written objective of some questions in a copy of `objectives.json`, and
count how many swaps the new brief flags. `objective-brief-1` flagged 5 of 5, and
none of the 5 objectives that were not swapped. Version 2 adds the assessment type.
In two runs on the ten corrected questions, with five types swapped in each,
`objective-brief-2` flagged 10 of 10 swapped types. It also flagged 2 of 10 original
types, of questions 9 and 10, and those two flags look correct. `objective-brief-3` (QUIZ-1325)
replaces `no-knowledge` with `giveaway`, and it has no measurement yet.

**A new version does not touch an old review.** The scripts of steps 4 to 9 refuse the reviews of an
older brief, because such a review does not have the present fields. Do not edit or convert it. Its
`results.json` and `verdicts.json` stay readable: `--count` groups them by version, and
`node domain/scripts/review-questions.mjs --status` uses the stored verdict while the question stays the same. That status names the old
versions. A new claim, objective, explanation or wording ends the approval.

`reviewer-brief-8` (QUIZ-1325) replaces `answerableWithoutKnowledge` with the solution method, the clues, the assumed
knowledge and the concept. `docs/question-quality/regression-set.md` and `transfer-cases.md` hold its measurements.

`reviewer-brief-9` (QUIZ-1342) judges the reading effort and the technical depth apart. In one run
on the effort group it found 13 of 20 known defects, and version 8 found 6. It rejected 4 of 12 good questions, and version 8
rejected 7. `docs/question-quality/regression-set.md` and `transfer-cases.md` hold its measurements.

| Brief, on 2026-12-22 | `keep` on the defective ten | `keep` on the corrected ten |
|---|---|---|
| `reviewer-brief-2` | 0 | Not measured |
| `reviewer-brief-3` | 0 | 0, first draft (`corrected-questions-brief-3`) |
| `reviewer-brief-4` | 1 | 4, second draft (`corrected-questions-brief-4`) |
| `reviewer-brief-4`, after a third draft of the six others | Not measured again | 6: the 4, and 2 of the six (`corrected-questions-brief-4-third-draft`) |
| `reviewer-brief-4`, after a fourth draft of the last four | Not measured again | 7: the 6, and 1 of the four (`corrected-questions-brief-4-fourth-draft`) |
| `reviewer-brief-4`, after a fifth draft of the last three | Not measured again | 9: the 7, and 2 of the three (`corrected-questions-brief-4-fifth-draft`) |
| `reviewer-brief-4`, one new run of all ten on the fifth draft | Not measured again | 8 (`corrected-questions-brief-4-fifth-draft-again`) |
| `reviewer-brief-5`, dropped | 1 | 7, fifth draft (`corrected-questions-brief-5`) |
| `reviewer-brief-6` | 0 | 3, fifth draft (`corrected-questions-brief-6`) |
| `reviewer-brief-6`, after a redraft of four | Not measured again | 10: see below (`corrected-questions-brief-6-redraft`) |
| `reviewer-brief-7` | 0 | 6, one run of all ten on that redraft (`corrected-questions-brief-7`) |

The rows with "after" a draft are the work loop and not a measure of the brief, because the new drafts
answer the findings of the reviews. The target of QUIZ-1264 is eight, and the loop reached
it on the fifth draft. Expect more than one draft for most questions.

**Compare `reviewer-brief-6` with the row of 8, and not with the row of 9.** Both read the
same text one time. Version 6 asks for two credible wrong answers, as `distractor-rules.md`
does. Version 4 asked for one, and the fifth draft was written for that rule. Version 6
gave a `major` finding on `distractor-quality` to corrected questions 2, 3, 5 and 8, and
the same finding again in a second run of those four. QUIZ-1276 then
gave those four new wrong answers.

**Compare `reviewer-brief-7` with 7, and not with 10.** Version 6 gave `keep` to seven of the
same texts in its first run, and to ten after a second run. Version 7 rejects a `keep` when
the text does not remove another reading. In its run, no `keep` had such a reading.

**The row of 10 is the work loop too.** Each of the four redrafts got `keep` in two runs of
two, after one to five drafts. Questions 4, 9 and 10 got `reword` in the first run and
`keep` in the second, on the same text, so one run is not a stable verdict. Run a question
again before you change it for one `major` finding. Questions 1, 6 and 7 have one run.

**When a setup removes each wrong answer, new wrong answers do not help.** In questions 3
and 5, the reviewers rejected each new set until the question asked something else: which
fact settles the diagnosis, and which result informs a decision. In question 5, wrong
answers from the same test run then stayed credible.

**Version 5 was dropped because it missed the defect that it was written for.** It said
that a wrong answer "must be a weaker answer to the same problem", and reviewers then
excused weak answers. On defective question 2, whose wrong answers have no relation to the
question, it gave a `major` finding on `distractor-quality` in 2 of 5 runs. Versions 4 and
6 gave it in 5 of 5. Version 6 asks the reviewer to count the credible wrong answers.

**The old flag `answerableWithoutKnowledge` did not separate the sets.** Version 4 set it on
7 of the defective ten and on 7 of the corrected ten, because it put a sound deduction and a
giveaway in one group. Version 8 dropped it.

## Evidence scope review

This review asks if a question says more than its ledger row, or something else. A
reference that resolves (rule QQ029 of `npm run check-questions`) is not proof of
agreement. The agent of this review sees the key, so it is not part of the blind
review: never give it a blind question, and never give a blind reviewer a file of
this review.

1. Prepare the input. `--only` takes the positions of the new and changed questions.

   ```
   node .claude/skills/reviewing-question-clarity/scripts/evidence-scope.mjs --prepare domain/src/<area>-questions/<file>.ts --out docs/question-quality/reviews/<area>-questions/<batch>/scope --only 12,13
   ```

   The script writes `scope.json`: each question with its correct answer, and each
   claim with its grade and its boundary. The claims come from `evidenceClaimIds`. If
   that list is empty, they come from the ledger rows that name the question as `key`.
   The script names each question with no claim. Report those, because nothing reviews them.

2. Run `batch-prompts.mjs` with `--kinds scope`, as in step 3 of the process. It reads
   `scope/scope.json` of the review folder and sends the reviews to `scope/scope-reviews/`. The
   brief is `references/evidence-scope-brief.md`. Give the agent no explanation and no known defect.

3. Check the reviews. Do not repair one yourself. Send the question to a new agent.

   ```
   node .claude/skills/reviewing-question-clarity/scripts/evidence-scope.mjs <folder>
   ```

The script writes `scope-results.json`. It exits 1 when a question fails. A question
fails when one of the population, the conditions, the outcome, the direction, the limits
or the certainty is `wider` than the evidence or `different` from it. It fails also when
it overstates the finding materially in one of five ways (QUIZ-1227): it states an
association as a cause, a rate as certain for one person, a likelihood as a certainty, a
benchmark difference as the diagnosis of one failure, or a finding about one tool,
students or a consumer product as true of all tools, professionals or an enterprise
product. A `minor` overstatement is printed and does not fail. Each result names the
design of the research: `experimental`, `observational`, `benchmark`, `mixed` or
`unknown`. Read the ledger row, then give the fix to `sharpening-quiz-questions`. If the
row is the weak part, use `evidence-based-practice-questions`.

A change to the brief is a new `SCOPE_PROMPT_VERSION`. Run question 8 of
`reviewed-questions.ts` and `corrected-questions.ts` in `docs/question-quality/fixtures/`
two times, and questions 9 and 10 of both and the three of `overstated-questions.ts` one
time, before you keep it. Version 2 was measured on 2026-12-22, in
`docs/question-quality/reviews/fixtures/*-scope-2*`. The corrected questions passed in all
4 runs, and the defective and overstated ones failed in all 7. The cause fixture failed on
a material `cause`, and the individual fixture on a material `individual` and
`likelihood`. The diagnosis fixture failed on its population, its limits and its certainty,
and its `diagnosis` was `minor`, because the same answer is the most likely cause. Version 1
also failed the same 6 questions in 7 runs, with no design and no named overstatement.

## Explanation review

This review is part of step 10, when the words of the question no longer change. It
finds an explanation that contradicts the key, or that belongs to an earlier version
of the question. It also finds one that teaches nothing for the next problem. A good
explanation starts with the decisive fact and the principle, answers the closest wrong
answer, and gives a practical takeaway. The reviewer sees the key. So never give this
review to the agent of a blind review, and never give a blind reviewer `explanations.json`.

1. Write the input. The command refuses while the blind review of the folder is not recorded.

   ```
   cd domain
   npm run explanation-input -- src/<area>-questions/<file>.ts --out ../docs/question-quality/reviews/<area>-questions/<batch> --only 12,13,14
   ```

2. Run `batch-prompts.mjs` with `--kinds explanation`, as in step 3 of the process. The brief is
   `references/explanation-brief.md`, and the reviews go to `<folder>/explanation-reviews/`.
3. Check the reviews. Do not repair a review yourself. Send it to a new agent.

   ```
   node .claude/skills/reviewing-question-clarity/scripts/explanation-reviews.mjs docs/question-quality/reviews/<area>-questions/<batch>
   ```

| Status | Means | What to do |
|---|---|---|
| `approved` | Each of the eleven checks passes | Nothing |
| `revise` | The explanation is true, and it leaves out something that a player needs | Change the explanation, and review it again |
| `blocked` | The explanation contradicts the key, it is stale, it is the first place that gives a necessary fact, or it gives a cause that no claim supports. The script exits 1 | The question does not ship until the explanation is correct and reviewed again |

The script adds each status to `explanation-results.json`. Commit that file with
`explanations.json` and `explanation-reviews/`. The approval belongs to
`explanationKey`, a hash of the setup, the question, the answers, the explanation and the evidence claim ids.
So each rewrite removes the approval, also a cosmetic one that keeps the `id`. Rule
QQ031 of `npm run check-questions -- --since main` fails a new or changed question that
has no explanation or no approval.

The reviewer also writes a `transfer`: a materially different situation that the principle solves, and
the case where the principle stops. The check `transfers` fails when the reviewer finds only a paraphrase
of the question or a ranking from a paper. `transfer` stays in `explanation-results.json`. It shows the
principle of the question, so it never goes to a blind reviewer.

**Older approvals.** An approval of `explanation-brief-1` stays valid for the exact text that it read, so an
unchanged question needs no new review. After any change, only a review of the present brief gives an approval.
If `explanation-reviews/` holds a file of an older brief for that position, move it to
`explanation-reviews-brief-1/` first. `batch-prompts.mjs` skips a position that has a review, and the script
refuses the older version.

`docs/question-quality/fixtures/explanation-pair-questions.ts` shows one question with a good explanation and
two bad ones. `explanation-pair-reviews.json` beside it holds the expected review of each.

`explanation-brief-1` read four questions one time each on 2026-12-22. It blocked the
two whose explanation was changed to be contradictory or stale. Of the two that were not
changed, it approved one and gave `revise` to the other. No agent run measured
`explanation-brief-2` yet. The expected reviews of the fixture are the work of an author.

## The report

Give the user:

- the bank file, the positions and the seed,
- for each question: the verdict, the score with its lost points, and whether the reviewer chose the key,
- each conflict of step 6, with its cause and its status,
- each blocked question, with the change that resolves it,
- each question for the user, with both reviews,
- each flag of the comparison, and each question with no written objective,
- each question whose words are outside its evidence, and each question with no claim,
- the status of each explanation,
- each question that failed the schema two times,
- what you did not review.

## Common mistakes

- **You review the question yourself.** You know the key. Only a fresh agent is blind.
- **You paste the question from the bank file.** The slot `c` shows the key. Use `batch-prompts.mjs`, which reads `blind.json`.
- **You add a helpful sentence to the brief.** "This one is about the training cutoff" tells the reviewer the missing fact, and the review cannot find it.
- **You open `key.json` to see how the reviews are doing.** Then you read each later review with the key in mind. Wait for step 5.
- **You repair a review that fails the schema.** Send the question to a new agent.
- **You treat a disagreement as a wrong key.** Investigate it. Step 6 lists the causes.
- **You treat agreement as proof.** A reviewer that chose the key from its form also agrees. Read `answerShownByForm` and the `guess-resistance` findings.
