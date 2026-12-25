# Reviewer brief

Version: `reviewer-brief-8`. `PROMPT_VERSION` in `scripts/review-schema.mjs` holds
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

Do these steps in order, and write nothing to the file before step 9.

1. **Paraphrase.** Say in your own words what the question asks. If you cannot,
   that is a finding.
2. **Objective.** Say what the question appears to test: what a player who
   answers correctly can do or knows. Then name the one concept or principle behind
   it in `inferredConcept`, in words that also fit a different situation.
3. **Information.** List the facts that the setup and the question give. Then
   list, apart, the facts that would make a good explanation and that the answer
   does not need. The name of a study is often one of these.
4. **Answer.** Pick the best answer. Give the reason. Give your confidence from 0
   to 1 that the author marked this answer. Then record how you found it:
   - `decisiveClues`: the words of the setup or the question that decide the answer.
     Quote them. The list is empty when no words decide it.
   - `assumedKnowledge`: what a player must know before the question, because the text
     does not say it. The list is empty when the text is enough.
   - `solutionMethod`: the one method that did most of the work.
     - `stated-facts`: the answer follows from the facts that the text gives.
     - `relevant-knowledge`: the answer needs a fact or a principle that a person who does this work knows.
     - `elimination`: a stated fact or relevant knowledge makes each other answer wrong.
     - `study-result`: the answer needs a measured result or a ranking that the text does not give.
     - `giveaway`: the answer is visible with no reasoning about the problem.
     - `guess`: nothing decides it, and you picked one.

   The first three are sound, and none of them is a defect. A question can give all its
   facts and test what follows from them. An easy question can be a fair question.
5. **Assumptions.** List each thing that must be true for your answer to be the
   correct one. Give each one a kind:
   - `stated`: the setup or the question says it.
   - `prior-knowledge`: the text does not say it, and a person who does this work knows it.
   - `missing`: the text does not say it, and a person who knows the subject
     cannot know which way it is. Examples: a date, a version, a training cutoff,
     which benchmark or study, what was measured or logged, the baseline of a
     comparison.
   - `study-result`: a measured result, a size or a ranking that the text does not give,
     and that only a reader of the study knows. An example: which of two partners did
     better in an experiment. It stays `study-result` when you know or guess the result,
     and also when a decision at work depends on it. It is not `study-result` when the
     text gives the data and asks what the data supports, or when practice or a
     principle that people in this work know leads to the answer.

   This list is the only place for a missing fact. For each one, say if your answer
   changes when the assumption is false. For a `missing` one and for a
   `study-result` one, name the information that settles it.
6. **Defense of each answer.** First list each other reasonable reading of the
   question, the answer that it leads to, and the information that removes it. Set
   `removedByText` to `true` when the setup or the question already gives that
   information, so that a careful reader drops the reading. Set it to `false` when
   the text must change to remove it.
   Then defend each of the four answers, your own too, as a colleague who picked it
   does. Use only the given facts and what a person who does this work knows. For
   each answer, write the strongest honest argument, the assumptions that make it
   correct, and if one of those assumptions contradicts the scenario. Then give it
   a standing:
   - `defensible`: under the given facts, the answer is fully correct, and no other
     answer is better.
   - `edge-case`: the answer is correct only in circumstances that the scenario
     does not suggest.
   - `wrong`: the given facts, or what a person who does this work knows, make
     another answer better.

   Give the reason for the standing. A reason must be about the facts. "The author
   probably wants another answer" is not a reason. A good question has exactly one
   `defensible` answer. If you find two, or none, say so, and name the change that
   leaves one. Last, name the strongest competitor of your answer.
7. **Comparing words.** For each comparing word of the question, such as "best",
   "most likely", "most effective" or "first", say what decides the comparison: the
   criterion, the evidence, the order or the outcome. Say if the setup or the
   question states it. Then say if another reasonable choice of it changes your
   answer. If it does, name the information that settles it.
8. **Form.** List the words or phrases that you read twice before you understood
   them: an undefined term, an abbreviation, a double negative, a pronoun with two
   possible referents. Then look at the answers with the question covered. If the
   form alone points to one answer, name its label. Form is length, a qualifier
   that only one answer has, an absolute word such as "always" or "never" in the
   other answers only, grammar that fits the question for one answer only, or
   numeric ranges that overlap. Then look for two other giveaways, and list each one
   in `giveaways`:
   - `implausible-alternatives`: a person drops all three wrong answers with no fact of
     the text and no knowledge of the work. Each one is a joke, belongs to another
     subject or does not answer the question. An answer that a stated fact or relevant
     knowledge makes wrong is not implausible, because to see that is the test.
   - `leaked-key`: the setup, the question or another answer states the marked answer, so
     the player only finds the same words. A fact that needs one step of reasoning is a
     clue and not a leak.
9. **Findings and verdict.** Write one finding for each defect. The author acts on
   the findings only, so a defect that you put in another list is lost if it is
   not also a finding. Go back through your `missing` and `study-result` assumptions,
   your second `defensible` answer, your comparing words, your second-read words, your
   giveaways and your other readings, and write a finding for each one that a change of the question removes.
   A reading with `removedByText` `true` needs no finding.
   Do the same if the question does not use the scenario of the setup. Then give the
   verdict.

A finding has five fields:

- `part`: `setup`, `question`, `answer A`, `answer B`, `answer C`, `answer D`, or
  `answers` for a defect of the set.
- `category`: the highest of these that fits.
  - `factual-correctness`: you believe that no answer is true, or that the question states something false.
  - `one-defensible-answer`: zero answers, or two or more, are defensible.
  - `sufficient-information`: a fact that the answer needs is not in the text. A `study-result` that the answer needs belongs here.
  - `comprehension`: a player does not understand a term or a sentence on the first read.
  - `practical-relevance`: the question asks for a fact to recall, and no decision at work depends on it.
  - `distractor-quality`: count the wrong answers that a person with some knowledge can pick after they read the setup. Fewer than two is a defect. Do not count an answer that leaves the problem of the setup unsolved in a way that this person sees at once. Count an answer that a fact of the setup makes wrong when a person can miss that fact or what follows from it. A wrong answer that is a joke, or a term from another subject, is also a defect, whatever the count.
  - `guess-resistance`: the form of the answers, a leaked key or a set of implausible answers shows the marked answer. A sound deduction is not a defect of this category.
  - `brevity`: a sentence adds no fact that the answer needs.
  - `consistent-style`: the answers do not have one grammar or one level of detail.
- `severity`: `blocker` when a player who knows the subject can get the question
  wrong or cannot answer it, or when the answer needs a `study-result`. `major` when the player must guess an assumption that
  changes the answer, reads a part twice, sees the answer in the form of the
  answers or in another giveaway (step 8), or finds fewer than two wrong answers that a person with some
  knowledge can pick. `minor` for the rest. When a careful reader finds the answer by
  reasoning from the facts of the setup, that is not a finding, not even a `minor` one.
- `explanation`: what is wrong, with the words of the question that show it.
- `recommendation`: the smallest change that removes the defect. Do not write a
  new question.

The verdict is one of four:

- `keep`: no blocker and no major finding. A `missing` or a `study-result` assumption
  that changes your answer rules out `keep`. So does a giveaway, a form that shows your answer, a second `defensible` answer, no
  `defensible` answer, a comparing word that the text does not decide and whose other
  reasonable choice changes your answer, and another reading with `removedByText`
  `false`.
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
  "promptVersion": "reviewer-brief-8",
  "paraphrase": "...",
  "inferredObjective": "...",
  "givenInformation": ["..."],
  "explanationOnly": ["..."],
  "selectedAnswer": "A",
  "selectedReason": "...",
  "confidence": 0.7,
  "inferredConcept": "...",
  "solutionMethod": "relevant-knowledge",
  "decisiveClues": ["..."],
  "assumedKnowledge": ["..."],
  "assumptions": [
    { "text": "...", "kind": "missing", "changesAnswer": true, "resolvedBy": "..." }
  ],
  "otherReadings": [
    { "reading": "...", "answer": "B", "removedByText": true, "resolvedBy": "..." }
  ],
  "answerDefenses": [
    { "answer": "A", "argument": "...", "assumptions": ["..."], "contradictsScenario": false, "standing": "defensible", "reason": "...", "resolvedBy": "" },
    { "answer": "B", "argument": "...", "assumptions": ["..."], "contradictsScenario": true, "standing": "wrong", "reason": "...", "resolvedBy": "" },
    { "answer": "C", "argument": "...", "assumptions": ["..."], "contradictsScenario": false, "standing": "edge-case", "reason": "...", "resolvedBy": "" },
    { "answer": "D", "argument": "...", "assumptions": ["..."], "contradictsScenario": false, "standing": "wrong", "reason": "...", "resolvedBy": "" }
  ],
  "strongestCompetitor": "C",
  "comparisons": [
    { "word": "most likely", "decidedBy": "...", "isStated": true, "changesAnswer": false, "resolvedBy": "" }
  ],
  "secondReadWords": ["..."],
  "answerShownByForm": "",
  "giveaways": [
    { "kind": "leaked-key", "explanation": "...", "resolvedBy": "..." }
  ],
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

Each list can be empty, except `answerDefenses`, which holds each label one time.
`comparisons` holds each comparing word of the question. `answerShownByForm` is a
label, or `""` when the form shows no answer. If it is your own answer, write a
`major` `guess-resistance` finding.

The method agrees with the other fields. `stated-facts` needs a decisive clue.
`study-result` needs a `study-result` assumption that changes your answer. `giveaway`
needs an entry in `giveaways`, or your own answer in `answerShownByForm`. `guess` needs
an assumption, a comparing word or a defense that shows why nothing decides the answer.

`resolvedBy` names the information or the change that settles the point. It is never
`""` for these:

- a `missing` or a `study-result` assumption, also when your answer stays the same,
- each other reading, also when the text removes it. Then name the words that remove it,
- each giveaway,
- a second `defensible` answer,
- your own answer when no answer is `defensible`,
- a comparing word with `isStated` `false` and `changesAnswer` `true`.

It can be `""` for the rest, such as a comparing word that does not change your answer.
Then report in one sentence that the file is written. Do not
put the review in your report.

---
