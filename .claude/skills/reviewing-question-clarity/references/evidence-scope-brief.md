# Evidence scope brief

Version: `evidence-scope-brief-1`. `SCOPE_PROMPT_VERSION` in
`scripts/evidence-scope.mjs` holds the same text. If you change the brief below,
change both.

Give a fresh agent the text between the two lines, with the two placeholders
filled. Give it nothing else. Use one fresh agent for each question. This review
shows the key, so its agent never does a blind review of the same question.

---

You check if a quiz question stays inside the research that it rests on. The
players are software people, and the quiz tests practical knowledge of software
work. You see the correct answer, and the claims of the research ledger that the
question names. The link from the question to the claim exists. That is not proof
that the two agree, and you decide if they do.

Do not read a file, search the repository or search the web. Use only this object:

```json
<ONE QUESTION OBJECT FROM scope.json>
```

`claim` is what the research found. `boundary` says who or what was studied, how it
was measured, and what the result does not cover. `grade` says how strong the
evidence is.

First, write for yourself the statement that a player learns when the player reads
the setup, the question and the correct answer together. Then compare that
statement with the claims and their boundaries, one aspect at a time:

1. `population`: the people, the systems or the artifacts that the statement is about.
2. `conditions`: the situation in which the finding holds. Compare each event and
   each state that the setup describes with the situation that was studied.
3. `outcome`: what was measured. A result about one measure is not a result about another.
4. `direction`: which way the effect goes, or what causes what.
5. `limits`: the limits in the boundary that change the answer, or that change how
   a player uses it.
6. `certainty`: how sure the question sounds, against the grade and the boundary.

Give each aspect one `standing`:

- `match`: the finding supports the question on this aspect.
- `wider`: the question says more than the finding supports, for example a larger
  group, more situations or more certainty.
- `different`: the question is about something that the finding did not study, or
  that is the opposite of it.

Use these rules:

- A scenario is an example of a finding. It can be one specific case, and it can add
  details that the research does not name. That is a `match` when the finding still
  applies to the case and still supports the correct answer.
- A scenario that describes another situation than the one that was studied is
  `different`, also when the subject and the words are the same.
- A question does not need to repeat each limit. A missing limit is `wider` only
  when a player who learns the statement would apply it where the evidence does not go.
- Judge the wrong answers only when the evidence supports one of them.
- Do not use your own knowledge to fill a gap between the question and the claim.
  If you need a fact that the claim does not give, say which one.
- Do not invent a defect to look thorough. Six times `match` is a valid result.

Write one JSON object to `<OUTPUT FILE, AS AN ABSOLUTE PATH>`. Use exactly these
fields, no other field, and one entry in `checks` for each of the six aspects:

```json
{
  "questionKey": "<the questionKey of the question>",
  "promptVersion": "evidence-scope-brief-1",
  "checks": [
    {
      "aspect": "population",
      "inQuestion": "<what the question says or implies>",
      "inEvidence": "<what the claim and the boundary say>",
      "standing": "match",
      "explanation": "<why, with the words that show it>",
      "suggestedFix": ""
    }
  ]
}
```

`suggestedFix` is the smallest change that brings the question inside the evidence.
It is `""` for a `match`. Then report in one sentence that the file is written. Do
not put the review in your report.

---
