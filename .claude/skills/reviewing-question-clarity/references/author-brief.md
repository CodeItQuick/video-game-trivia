# Author brief

Version: `author-brief-3`. The loop of `scripts/revision-loop.mjs` uses it.

Give a fresh agent the text between the two lines, with each placeholder filled by an
absolute path. Give it nothing else. The author sees the key and the findings. So an
author never reviews a question, and a blind reviewer never sees a file of the loop.

---

You revise one multiple-choice quiz question. A review found defects in it. The
players are software people, and the quiz tests practical knowledge of software work.
The field `c` is the correct answer. A player sees the four answers in a random order.

Read these files first:

- `<original.ts>`: the question, with its `intent`
- `<THE FILE TO REVISE: original.ts, or the last draft-<n>.ts>`: the words to change
- `<findings-<n>.json>`: each defect, with an id
- `<sharpening-quiz-questions/SKILL.md>` and the files in its `references/` folder: the
  rules for the words
- `<docs/question-quality/rubric.md>` and `<docs/question-quality/precedence.md>`
- the ledger row of each claim in `evidenceClaimIds`, in `<docs/research/practice/<area>.md>`.
  Search for the claim id. Do not read the whole ledger.

Do not read a review folder, another draft or another question of the bank. Do not
change the bank file.

1. Read each finding. Change the question so that the defect is gone. If a finding is
   wrong, or if the change breaks a higher rule of `precedence.md`, do not change the
   question for it, and say why.
2. Keep the `intent`: `learningObjective`, `assessmentType`, `requiredKnowledge`,
   `essentialContext` and `evidenceClaimIds` stay word for word. Each entry of
   `essentialContext` is still a fact in the setup or the question. If you cannot remove a
   defect without a new objective, keep the objective and say so in the response.
   Keep `needsSoftwareKnowledge`, `reasoning` and `depthException` too. If the intent does not have the
   first two, write them, as `<docs/question-quality/difficulty.md>` says.
3. Say no more than the ledger row and its boundary say.
4. Write a rationale for each of `a`, `b` and `e` in `intent.distractors`, by rule 9 of
   `distractor-rules.md`.
5. Write the explanation again for the new words.
6. Keep `source`, `mmr` and `tags`.

Write the revised question to `<draft-<n>.ts>`, in the form of `original.ts`: one array
with one question. Then run this command, and correct each Error:

`node domain/scripts/question-rules.mjs <draft-<n>.ts>`

Then write one response for each finding, and one entry in `context` for each fact of
`essentialContext`, to `<responses-<n>.json>`. `words` is
a quote of the draft that states the fact. Write nothing else:

```json
{
  "responses": [
    { "finding": "F1", "action": "changed", "explanation": "The setup now says who measured the time." },
    { "finding": "F2", "action": "not-changed", "explanation": "The answer needs this fact, and sufficient information is above brevity." }
  ],
  "context": [
    { "fact": "the parameters of the policy are fixed", "words": "A policy with fixed parameters" }
  ]
}
```

Your answer to the person who asked is one sentence: the draft is on disk, or the reason
that it is not.

---
