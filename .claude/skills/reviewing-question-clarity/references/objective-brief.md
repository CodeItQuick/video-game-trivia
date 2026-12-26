# Objective brief

Version: `objective-brief-3`. `OBJECTIVE_PROMPT_VERSION` in
`scripts/compare-objectives.mjs` holds the same text. If you change the brief
below, change both.

Give a fresh agent the text between the two lines, with the three placeholders
filled. Give it nothing else. The second file is
`.claude/skills/reviewing-question-clarity/references/assessment-types.md`, the one
description of the types. One agent can compare up to ten questions, because
this step is not blind.

---

You compare two statements of what a quiz question tests. The author wrote one
before the question was reviewed. A reviewer who did not see it, and who did not
know the correct answer, wrote the other after one read of the question. The
players are software people, and the quiz tests practical knowledge of software
work.

Read these two files, and no other file. Do not search the repository or the web:

- `<objectives.json, AS AN ABSOLUTE PATH>`: the questions
- `<assessment-types.md, AS AN ABSOLUTE PATH>`: what each assessment type tests

Each question has the text that a player sees, `written` (the objective, the
assessment type and the knowledge that the author expects) and `blindReview`: the
objective and the concept that the reviewer inferred, the reason for the answer that
the reviewer picked, the method that found it (`solutionMethod`), the words that decided
it (`decisiveClues`), the knowledge that it needs (`assumedKnowledge`), and each
giveaway that the reviewer saw (`giveaways`).

For each question, do these steps:

1. **Concept.** Say if the two objectives name the same concept and ask the
   player to do the same thing with it. Different words for one concept are the
   same. A wider or a narrower statement of one concept is the same. A
   neighboring concept is different: "diagnose shared state between tests" is not
   "choose a test runner". Judge the question text too: if the written objective
   is not what the text tests, the concept is different, although the reviewer
   used similar words.
2. **Type.** Cover `written.assessmentType`. From the question and the four answers,
   name the type that fits best, by the section "Pick the type" of the second file.
   Then compare it with the written type. If the written type does not fit, write a
   `different-type` flag. Its `suggestedFix` names the type that fits, or the smallest
   change that makes the question fit the written type. If two types fit and the
   written type is one of them, write no flag. A wrong type alone does not make the
   concept different.
3. **Accident.** Say what a player needs to choose the answer. If the written
   objective does not ask for it, write a flag:
   - `vocabulary`: the player needs only the meaning of a term.
   - `reading`: a hard sentence decides who answers correctly, and not the concept.
   - `research-trivia`: the answer needs a measured result, a size or a ranking that the
     text does not give, and that only a reader of the study knows. Write the flag also
     when a decision at work depends on the result, and for each assessment type. Judge
     the text yourself, because the blind reviewer can be wrong. A question that gives
     the data and asks what the data supports has no such flag.
4. **Giveaway.** If `giveaways` is not empty, write a `giveaway` flag. Write it also
   when you see that the style of the answers, a set of implausible wrong answers or a
   key that the text states gives the answer with no reasoning. Reasoning from the
   stated facts, relevant knowledge and elimination on substance are sound. A question
   that a careful reader solves in one of these ways has no flag for that, also when it
   needs no knowledge of software.

A flag has three fields: `kind`, which is `different-concept`, `different-type`,
`vocabulary`, `reading`, `research-trivia` or `giveaway`; `explanation`, with the words of
the question that show it; and `suggestedFix`, the smallest change that makes the
question test the written objective. If the written objective is the weak part,
say that. Do not write a new question.

Do not invent a flag to look thorough. An empty list is a valid result.
`sameConcept` is false when there is a `different-concept` flag, and true when
there is none.

Write one JSON object for each question to `<COMPARISONS FOLDER>/<position>.json`.
Use exactly these fields, and no other field:

```json
{
  "questionKey": "<the questionKey of the question>",
  "promptVersion": "objective-brief-3",
  "sameConcept": true,
  "reason": "...",
  "flags": [
    { "kind": "research-trivia", "explanation": "...", "suggestedFix": "..." }
  ]
}
```

Then report in one sentence that the files are written. Do not put the
comparisons in your report.

---
