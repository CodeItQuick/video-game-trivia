---
name: reviewing-question-clarity
description: Use when a new or reworded multiple-choice question in domain/src/*-questions/*.ts needs a second opinion from a reader that cannot see the correct answer. Writes the blind form of each question, sends each one to a fresh agent that paraphrases it, picks an answer and lists what is missing, checks each review against a schema, and only then reveals the key. Also use after a pass of sharpening-quiz-questions, when a player reports that a question is unclear or has two correct answers, or when a count of review results by bank, topic or defect category is necessary.
---

# Reviewing Question Clarity

## Overview

An author knows the key, so the author cannot read a question as a player does.
In a bank file the key is always the slot `c`, so a reader of the file knows the
answer from the field name. This skill gives each question to a reader that sees
only what a player sees, and it records what that reader understood.

The review does not prove that a key is correct or wrong. It finds a question
that a competent reader misreads, cannot answer, or can answer from its form.

## Place in the question workflow

`docs/question-quality/workflow.md` shows the whole route. This skill is step 6.

- **Owns:** the blind review of a question.
- **Input:** one bank file, and the positions of its new or changed questions.
- **Output:** one review for each question, as JSON, and a `results.json` that joins the reviews to the key.
- **Next:** `sharpening-quiz-questions` for a `reword` or a `replace`, the user for an `escalate` or an open disagreement, and the end for a `keep` that agrees with the key.

**Not for:** the words of a question (`sharpening-quiz-questions`), the link from
a question to its evidence (`keying-a-bank-to-its-ledger`), or a survey bank,
which has no key. When two requirements conflict,
`docs/question-quality/precedence.md` decides.

## Why the reviewer must be a fresh agent

You probably wrote or read the question in this session, so you know the key and
the reason for each word. A review from this session repeats what the author
believes. A fresh agent has no history: it gets the reviewer brief and one
question, and nothing else. Do not give it the bank file, the path of the bank,
the ledger, a second question, an earlier review, or a sentence about why the
question exists.

Use one fresh agent for each question. A reviewer that reads ten questions of
one bank learns the habits of the author, and the last review is not blind.

## Process

Work on **one bank file for each run**.

### 1. Choose the questions

Review each new or changed question. `git diff` on the bank file shows them. A
whole file is too many for one run: a file of 100 questions is 100 agents.

### 2. Write the blind form

```
cd domain
npm run blind-questions -- src/<area>-questions/<file>.ts --out ../docs/question-quality/reviews/<area>-questions/<file> --only 12,13,14
```

The script writes two files to the folder. `blind.json` holds the setup, the
question and the four answers of each question, in a shuffled order under the
labels A to D. `key.json` holds the slot behind each label. Each file records the
seed, and `--seed <text>` repeats an order.

**Do not open `key.json`.** Only the script of step 5 reads it.

### 3. Send each question to a fresh agent

Read `references/reviewer-brief.md`. For each question of `blind.json`, spawn one
fresh agent. Its prompt is the brief, word for word, with two placeholders
filled:

- the one question object, copied from `blind.json`,
- the output file: `<folder>/reviews/<position>.json`, as an absolute path.

Spawn the agents of one batch in one message, so that they run in parallel. Keep
a batch to ten agents or fewer. Do not change the brief for one question. A
change to the brief is a new `promptVersion`, and a result is comparable only
with results of the same version.

### 4. Check the reviews

```
node .claude/skills/reviewing-question-clarity/scripts/review-schema.mjs docs/question-quality/reviews/<area>-questions/<file>
```

The script fails when a review is missing, is not JSON, or does not fit the
schema `REVIEW_SCHEMA` of that file. **Do not repair a review yourself.** You know
more than the reviewer, and an edit puts that knowledge into the review. Delete
the file, and send the question to a new fresh agent. If the second review also
fails, report the question and the problem line.

### 5. Reveal the key

```
node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs docs/question-quality/reviews/<area>-questions/<file>
```

The script runs the check of step 4 again, and it reads `key.json` only when each
review passes. So each review is on disk before the key is revealed. It writes
`results.json`, and it prints one line for each question and the counts.

### 6. Act on each result

| Result | What to do |
|---|---|
| The reviewer chose the key, and the verdict is `keep` | Nothing. |
| The reviewer chose the key, and the verdict is `reword` | Give the findings to `sharpening-quiz-questions`. Review the new words in a new run. |
| The verdict is `replace` | Give the findings to the Triage of `sharpening-quiz-questions`. |
| The verdict is `escalate` | Give the review to the user. |
| The reviewer chose a different answer | Read the review. See below. |

**A different answer is a finding to investigate. It is not proof that the key is
wrong.** Read `selectedReason`, `assumptions` and `missingContext`. Three causes
are usual:

1. A fact is missing, and the reviewer filled the gap with a different assumption. The question needs that fact (`sufficient-information`).
2. Two answers are defensible. The question needs a change that leaves one (`one-defensible-answer`).
3. The reviewer does not know the evidence. Check the claim in the ledger. If the evidence supports the key and a reader with general knowledge chooses differently, the question tests the evidence, and that is valid. Record that reason.

If you cannot tell which cause it is, give the user the question and the review.
One review does not decide the fate of a question. QUIZ-1223 and QUIZ-1224 add a
defense of each answer and a second review.

### 7. Keep the results

Commit the folder: `blind.json`, `key.json`, `reviews/` and `results.json`. The
counts read those files:

```
node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs --count docs/question-quality/reviews
```

It prints, by bank, by topic and by defect category: the questions reviewed, the
questions where the reviewer chose an answer that is not the key, and the
questions with a verdict that is not `keep`. A topic is a tag of the question. A
defect category is one of the nine requirements of
`docs/question-quality/precedence.md`.

## The review

One review is one JSON object. `REVIEW_SCHEMA` in `scripts/review-schema.mjs` is
the schema: each field is required, and no other field is allowed.

| Field | Holds |
|---|---|
| `questionKey` | The key of the question, from `blind.json` |
| `promptVersion` | The version of the brief: `reviewer-brief-1` |
| `paraphrase` | The question in the words of the reviewer |
| `inferredObjective` | What the question appears to test |
| `givenInformation`, `missingContext` | The facts that the text gives, and the facts that the answer needs and the text does not give |
| `selectedAnswer`, `selectedReason`, `confidence` | The label that the reviewer chose, the reason, and a number from 0 to 1 |
| `defensibleAnswers` | Each label that a person who knows the subject can defend |
| `assumptions` | What the reviewer assumed to choose the answer |
| `secondReadWords` | The words that need a second read |
| `answerShownByForm` | The label that the form alone shows, or `""` |
| `findings` | For each defect: `part`, `category`, `severity`, `explanation`, `recommendation` |
| `verdict` | `keep`, `reword`, `replace` or `escalate` |

## When the brief changes

A change to `references/reviewer-brief.md` is a new `promptVersion`. Measure it
before you keep it:

1. Run steps 2 to 5 on `docs/question-quality/fixtures/reviewed-questions.ts`, with a new output folder.
2. Give each review, and the `defects` of its fixture with `visibleBlind: true`, to a fresh grader. The grader says which defects the review names.
3. Compare the count with the version before. `reviewer-brief-1` named 9 of 11 on 2026-12-22, and a plain prompt named 8 of 11.

The fixtures hold defective questions only. QUIZ-1264 adds the good ones.

## The report

Give the user:

- the bank file, the positions and the seed,
- for each question: the verdict, and whether the reviewer chose the key,
- each disagreement with the key, with the cause that you found or "not decided",
- each question that failed the schema two times,
- what you did not review.

## Common mistakes

- **You review the question yourself.** You know the key. Only a fresh agent is blind.
- **You paste the question from the bank file.** The slot `c` shows the key. Copy the object from `blind.json`.
- **You add a helpful sentence to the brief.** "This one is about the training cutoff" tells the reviewer the missing fact, and the review cannot find it.
- **You open `key.json` to see how the reviews are doing.** Then you read each later review with the key in mind. Wait for step 5.
- **You repair a review that fails the schema.** Send the question to a new agent.
- **You treat a disagreement as a wrong key.** Investigate it. Step 6 lists the three usual causes.
- **You treat agreement as proof.** A reviewer that chose the key from its form also agrees. Read `answerShownByForm` and the `guess-resistance` findings.
