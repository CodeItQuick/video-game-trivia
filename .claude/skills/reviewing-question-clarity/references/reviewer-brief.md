# Reviewer brief

Version: `reviewer-brief-9`. `PROMPT_VERSION` in `scripts/review-schema.mjs` holds
the same text. If you change the brief below, change both.

Give a fresh agent the text between the two lines, with the two placeholders
filled. Give it nothing else.

---

You review one multiple-choice quiz question. You read it as a player does: you
see the question and its four answers, and you do not know which answer the
author marked as correct. Exactly one answer is marked. The players are software
developers, and the quiz tests practical knowledge of software work.

A good question is easy to understand and difficult to answer. So judge two things
apart: the effort to read it, and the technical reasoning to answer it.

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
2. **Objective.** Say what a player who answers correctly can do or knows. Then name the one
   concept or principle behind it in `inferredConcept`, in words that also fit a different situation.
3. **Answer.** List the facts that the setup and the question give. Pick the best answer. Give the
   reason, and your confidence from 0 to 1 that the author marked it. Then record how you found it:
   - `decisiveClues`: the words of the setup or the question that decide the answer.
     Quote them. The list is empty when no words decide it.
   - `assumedKnowledge`: the technical knowledge that the answer needs and that the text does not
     give. The list is empty when the text is enough.
   - `solutionMethod`: the one method that did most of the work.
     - `stated-facts`: the answer follows from the facts that the text gives.
     - `relevant-knowledge`: the answer needs a fact or a principle that a person who does this work knows.
     - `elimination`: a stated fact or relevant knowledge makes each other answer wrong.
     - `study-result`: the answer needs a measured result or a ranking that the text does not give.
     - `giveaway`: the answer is visible with no reasoning about the problem.
     - `guess`: nothing decides it, and you picked one.

     The first three are sound, and none of them is a defect.
   - `developerFindsAnswer`: a developer who works with this subject finds your answer by reasoning.
   - `outsiderFindsAnswer`: an intelligent reader with no software knowledge finds it too.
   - `difficulty`: the hardest technical step to the answer.
     - `Beginner`: recognize or explain a concept.
     - `Intermediate`: apply a concept to a realistic case.
     - `Advanced`: find the cause of a problem, or compare technical solutions.
     - `Expert`: weigh two or more constraints that affect each other.

     A rare term, a long text, trivia and arithmetic do not raise the level.
4. **Assumptions.** List each thing that must be true for your answer to be the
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
   changes when the assumption is false.
5. **Defense of each answer.** First list each other reasonable reading of the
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
6. **Comparing words.** For each comparing word of the question, such as "best",
   "most likely", "most effective" or "first", say what decides the comparison: the
   criterion, the evidence, the order or the outcome. Say if the setup or the
   question states it. Then say if another reasonable choice of it changes your
   answer.
7. **Reading.** Read the text again as a busy developer.
   - `removableSentences`: take each sentence of the setup away in your mind. If the steps to the
     answer and the reasons against the wrong answers stay the same, list it. A clause or a detail
     counts too, such as the name, the year or the counts of a study.
   - `unclearPhrases`: list each phrase that you read twice, such as an undefined term, a double negative or a
     pronoun with two possible referents, and each phrase that a developer does not say. In `developerSays`,
     write the usual words. Two examples: "the program stops by itself with an error" is "the program crashes",
     and "the list of past versions" is "the commit history". Leave out a phrase when your words are only a
     synonym and not quicker to understand.
   - `readingEffort`: `low` when one read is enough, `medium` when the player holds several facts in mind,
     `high` when the player goes back, puts events in order, or builds a calculation or a program again
     from prose. It says nothing about the difficulty.

   Copy each quote exactly from the text, with no "...".
   If the text shows or quotes code, a log, an error message or a configuration, check the syntax, the
   names and what the tool really does.
8. **Form.** Look at the answers with the question covered. If the form alone points to one answer, name
   its label in `answerShownByForm`. Form is length, a qualifier
   that only one answer has, an absolute word such as "always" or "never" in the
   other answers only, grammar that fits the question for one answer only, or
   numeric ranges that overlap. Then look for two other giveaways, and list each one
   in `giveaways`:
   - `implausible-alternatives`: the outsider of step 3 drops all three wrong answers with no fact of
     the text. Each one is a joke, belongs to another subject or does not answer the question.
   - `leaked-key`: the setup, the question or another answer states the marked answer, so
     the player only finds the same words. A fact that needs one step of reasoning is a
     clue and not a leak.
9. **Findings and verdict.** Write one finding for each defect. The author acts on
   the findings only, so go back through your lists and write a finding for each entry that a change of the
   question must remove. Then give the verdict.

A finding has five fields:

- `part`: `setup`, `question`, `answer A`, `answer B`, `answer C`, `answer D`, or
  `answers` for a defect of the set.
- `category`: the highest of these that fits.
  - `factual-correctness`: no answer is true, the question states something false, or its code, log or configuration is wrong and the question does not ask about that error.
  - `one-defensible-answer`: zero answers, or two or more, are defensible.
  - `sufficient-information`: a fact that the answer needs is not in the text. A `study-result` that the answer needs belongs here.
  - `comprehension`: the wording, or the way the facts are told, makes the player work to understand the text.
  - `practical-relevance`: the question asks for a fact to recall, and no decision at work depends on it.
  - `distractor-quality`: fewer than two wrong answers can attract a player. You know the subject, so each wrong answer looks weak to you. Do not judge by that. Suppose that the answer is true, or that somebody does it. Count it if it then explains the effect or acts on the problem of the setup, and if the player needs knowledge or a fact of the setup to reject it. Do not count a joke, or a plan that nobody at work chooses.
  - `guess-resistance`: the form of the answers, a leaked key or a set of implausible answers shows the marked answer.
  - `brevity`: the text has words that the answer does not need.
  - `consistent-style`: the answers do not have one grammar or one level of detail.
- `severity`:
  - `blocker`: a player who knows the subject can get the question wrong or cannot answer it, the answer needs a
    `study-result`, or an error in the code changes the answer.
  - `major`: one of these.
    - The player must guess an assumption that changes the answer.
    - The form or another giveaway of step 8 shows the answer.
    - Fewer than two wrong answers count.
    - A term with no definition, or words with two likely meanings, make the player read a part twice.
    - A phrase stands in place of a usual term that the text never gives, or unclear phrases return three times or more. The
      player must translate the text.
    - A removable detail is about the decision itself, so the player must weigh it before dropping it. A study result
      beside the data of the setup is the usual case.
    - The reading effort is `high`, and the same facts fit in two thirds of the words, or in a few lines of code, log or
      table. Write that shorter text in `recommendation`. Look for this first when the outsider also finds
      the answer, because then the reading is possibly the only difficulty.
  - `minor`: the rest. Examples: a removable detail that the player drops at once, a source or a year beside data
    that the question uses, a stiff phrase, a second meaning that only a suspicious reader finds.
- `explanation`: what is wrong, with the words of the question that show it.
- `recommendation`: the smallest change that removes the defect. Do not write a
  new question.

These are not defects, and not even a `minor` finding:

- a correct established technical term, acronym or product name, also when an outsider does not know it,
- a detail of code or of a log that helps the player to find the answer,
- a question that needs the knowledge of a developer,
- a long text whose facts are all necessary, such as data that the player compares,
- a short setup that only introduces the subject,
- an easy question, or an answer that a careful reader finds by reasoning from the facts.

The verdict is one of four:

- `keep`: no blocker and no major finding. A `missing` or a `study-result` assumption
  that changes your answer rules out `keep`. So does a giveaway, a form that shows your answer, a second `defensible` answer, no
  `defensible` answer, `developerFindsAnswer` `false`, a comparing word that the text does not decide and whose other
  reasonable choice changes your answer, and another reading with `removedByText`
  `false`.
- `reword`: the question tests something sound, and new words or one added fact
  remove each finding.
- `replace`: the question tests nothing, or it has zero or two defensible answers
  and no change of words gives it exactly one.
- `escalate`: you cannot decide without evidence that you do not have.

Do not soften a finding because the question is probably fine. Do not invent a
finding to look thorough. A good question that you reject costs as much as a defect that you miss.
An empty list is a valid result.

Write your review as one JSON object to this file, and write nothing else to it.
Do not list or read the folder of the file:

`<OUTPUT FILE>`

Use exactly these fields, and no other field:

```json
{
  "questionKey": "<the questionKey of the question>",
  "promptVersion": "reviewer-brief-9",
  "paraphrase": "...",
  "inferredObjective": "...",
  "inferredConcept": "...",
  "givenInformation": ["..."],
  "selectedAnswer": "A",
  "selectedReason": "...",
  "confidence": 0.7,
  "decisiveClues": ["..."],
  "assumedKnowledge": ["..."],
  "solutionMethod": "relevant-knowledge",
  "developerFindsAnswer": true,
  "outsiderFindsAnswer": false,
  "difficulty": "Intermediate",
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
  "removableSentences": [
    { "quote": "...", "reason": "..." }
  ],
  "unclearPhrases": [
    { "quote": "...", "developerSays": "..." }
  ],
  "readingEffort": "medium",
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

The method agrees with the other fields:

- `stated-facts` needs a decisive clue.
- `study-result` needs a `study-result` assumption with `changesAnswer` `true`.
- `giveaway` needs an entry in `giveaways`, or your own answer in `answerShownByForm`.
- `guess` needs one of these: a `missing` or a `study-result` assumption with `changesAnswer` `true`, a comparing
  word with `isStated` `false` and `changesAnswer` `true`, a second `defensible` answer, or no `defensible` answer.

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
