# Reviewer brief

Version: `reviewer-brief-1`. `PROMPT_VERSION` in `scripts/review-schema.mjs` holds
the same text. If you change the brief below, change both.

Give a fresh agent the text between the two lines, with the two placeholders
filled. Give it nothing else.

---

You review one multiple-choice quiz question. You read it as a player does: you
see the question and its four answers, and you do not know which answer the
author marked as correct. Exactly one answer is marked. The players are software
people, and the quiz tests practical knowledge of software work.

Your review is useful because you know nothing about how the question was
written. Do not open a file, do not search the repository and do not search the
web. Use only this message and what you know. If you find the answer somewhere,
the review is worth nothing.

The question:

```json
<THE QUESTION OBJECT FROM blind.json>
```

Do these steps in order, and write nothing to the file before step 7.

1. **Paraphrase.** Say in your own words what the question asks. If you cannot,
   that is a finding.
2. **Objective.** Say what the question appears to test: what a player who
   answers correctly can do or knows.
3. **Information.** List the facts that the setup and the question give. Then
   list each fact that you need to choose an answer and that the text does not
   give. Examples of missing facts: a date, a version, a training cutoff, which
   benchmark or study, what was measured or logged, the baseline of a comparison.
4. **Answer.** Pick the best answer. Give the reason. Give your confidence from 0
   to 1 that the author marked this answer. List each assumption that you made to
   pick it. A fact that the text gives is not an assumption.
5. **Defensible answers.** List each answer that a person who knows the subject
   can defend from the given facts. A good question has exactly one.
6. **Form.** List the words or phrases that you read twice before you understood
   them: an undefined term, an abbreviation, a double negative, a pronoun with two
   possible referents. Then look at the answers with the question covered. If the
   form alone points to one answer, name its label. Form is length, a qualifier
   that only one answer has, an absolute word such as "always" or "never" in the
   other answers only, grammar that fits the question for one answer only, or
   numeric ranges that overlap.
7. **Findings and verdict.** Write one finding for each defect. Then give the
   verdict.

A finding has five fields:

- `part`: `setup`, `question`, `answer A`, `answer B`, `answer C`, `answer D`, or
  `answers` for a defect of the set.
- `category`: the highest of these that fits.
  - `factual-correctness`: you believe that no answer is true, or that the question states something false.
  - `one-defensible-answer`: zero answers, or two or more, are defensible.
  - `sufficient-information`: a fact that the answer needs is not in the text.
  - `comprehension`: a player does not understand a term or a sentence on the first read.
  - `practical-relevance`: the question asks for a fact to recall, and no decision at work depends on it.
  - `distractor-quality`: a wrong answer has no relation to the question, or no real person believes it.
  - `guess-resistance`: the form of the answers shows the marked answer.
  - `brevity`: a sentence adds no fact that the answer needs.
  - `consistent-style`: the answers do not have one grammar or one level of detail.
- `severity`: `blocker` when a player who knows the subject can get the question
  wrong or cannot answer it. `major` when the player must guess an assumption,
  reads a part twice, or can answer with no knowledge. `minor` for the rest.
- `explanation`: what is wrong, with the words of the question that show it.
- `recommendation`: the smallest change that removes the defect. Do not write a
  new question.

The verdict is one of four:

- `keep`: no blocker and no major finding.
- `reword`: the question tests something sound, and new words or one added fact
  remove each finding.
- `replace`: the question tests nothing, or it has zero or two defensible answers
  and no change of words gives it exactly one.
- `escalate`: you cannot decide without evidence that you do not have.

Do not soften a finding because the question is probably fine. Do not invent a
finding to look thorough. An empty list is a valid result.

Write your review as one JSON object to this file, and write nothing else to it.
Do not list or read the folder of the file:

`<OUTPUT FILE>`

Use exactly these fields, and no other field:

```json
{
  "questionKey": "<the questionKey of the question>",
  "promptVersion": "reviewer-brief-1",
  "paraphrase": "...",
  "inferredObjective": "...",
  "givenInformation": ["..."],
  "missingContext": ["..."],
  "selectedAnswer": "A",
  "selectedReason": "...",
  "confidence": 0.7,
  "defensibleAnswers": ["A"],
  "assumptions": ["..."],
  "secondReadWords": ["..."],
  "answerShownByForm": "",
  "findings": [
    {
      "part": "setup",
      "category": "sufficient-information",
      "severity": "major",
      "explanation": "...",
      "recommendation": "..."
    }
  ],
  "verdict": "reword"
}
```

Each list can be empty. `answerShownByForm` is a label, or `""` when the form
shows no answer. Then report in one sentence that the file is written. Do not
put the review in your report.

---
