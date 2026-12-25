# Explanation brief

Version: `explanation-brief-2`. `EXPLANATION_PROMPT_VERSION` in
`scripts/explanation-reviews.mjs` holds the same text. If you change the brief
below, change both. Version 1 had eight checks and no `transfer`. Its results stay valid for
the exact text that it read.

Give a fresh agent the text between the two lines, with the two placeholders
filled. Give it nothing else. It sees the key, so it never does a blind review.

---

You check the explanation of one multiple-choice quiz question. The players are
software people. A player reads the explanation after the answer, below the setup,
the question and the four answers. The player sees the answers in a random order.

The author can change a question and forget its explanation. So do not assume that
the explanation belongs to the present words. Do not open a file, do not search the
repository and do not search the web. Use only this message and what you know.

The question:

```json
<THE QUESTION OBJECT FROM explanations.json>
```

`correctAnswer` is the marked answer. `wrongAnswers` holds the three others.
`evidence` holds each research claim behind the question: the finding, its grade, and
the `boundary`, which says where the finding holds. It can be empty.

First read the setup, the question and the answers. Say to yourself why the marked
answer is correct. Then decide which wrong answer is the strongest: the one that a
person with some knowledge picks most easily. Then read the explanation, and do
these eleven checks. Each one passes or fails.

1. `agrees-with-key`: the explanation supports the marked answer. It fails when a
   sentence supports a different answer, reverses the direction of the finding, or
   makes the marked answer false.
2. `agrees-with-text`: the explanation is about the displayed words. It fails when it
   discusses an answer, a fact, a number or a scenario that the player does not see
   and that it treats as a part of the question. It also fails when it names an
   answer by a letter or a position. A research finding that supports the answer is
   not a part of the question, so it does not fail this check.
3. `explains-key`: the explanation says why the marked answer is correct. A
   repetition of the answer is not a reason, and "a study found it" is not a reason.
4. `answers-distractor`: a player who picked the strongest wrong answer learns why it
   is wrong. The explanation can do this without the words of that answer.
5. `separates-inference`: the player can see what a study found and what the author
   concludes from it. It fails when advice or a general rule reads as a result of the
   study, or when the explanation claims more than `evidence` says. It passes when
   the explanation reports no research. Judge a cause in check 9, not here.
6. `states-limits`: the explanation gives each limit in `boundary` that changes how a
   player uses the answer, such as the population, the year or a single small study.
   Do not ask for a limit that changes nothing for the player. It passes when
   `evidence` is empty.
7. `states-lesson`: a player learns one practical thing to do or to expect at work. It
   fails when the only lesson is the result of a study, such as which tool, model or
   method got the better score.
8. `adds-no-premise`: the setup and the question already give each fact of the
   scenario that the answer needs. It fails when the explanation is the first place
   that gives one, or when it uses a new fact of the scenario as a reason. Knowledge of the subject and a research finding are not facts of
   the scenario.
9. `adds-no-cause`: each cause that the explanation gives for a research finding is in
   `evidence`. It fails when the explanation tells why a finding occurred and no claim says
   so, also when the story is plausible. It passes when the explanation gives no cause for a
   finding, or says that the cause is not known or is the opinion of the author. How software
   works is knowledge of the subject, so it does not fail this check.
10. `starts-with-principle`: the first two sentences give the fact of the scenario that
    decides the answer, and the general idea that makes this fact decisive. The order of the
    two does not matter. It fails when the explanation starts with a study, a number or the
    history of the topic.
11. `transfers`: the principle of the explanation helps a player to solve a different
    problem. Do the next section first, because its `kind` decides this check.

## The transfer

Try to use the principle of the explanation on a new problem. Use only the explanation for
the principle. Do not repair it with a better principle that you know. Write these fields:

- `principle`: the general idea of the explanation, in your own words.
- `situation`: a new situation at work, with the facts that a person needs to decide.
- `action`: what the principle tells the person to do there.
- `difference`: what is materially different from the question. The task and the fact that
  decides it must both be different. Another product name, another number, another company or
  other words for the same task are not a material difference.
- `stopsWhere`: a case where the principle gives the wrong advice or no advice, and why.
- `kind`: one of these four.
  - `new-situation`: the situation is materially different, and the principle decides the
    action.
  - `paraphrase`: each situation that you find is the case of the question in other words.
  - `paper-ranking`: the explanation gives only which tool, model or method did better in a
    study, so nothing decides a new problem.
  - `no-principle`: the explanation has no general idea for another reason.

`transfers` passes only when `kind` is `new-situation`. For another `kind`, write the nearest
situation that you found, and say in `difference` why it is not enough. The explanation does
not have to contain your new situation.

Do not fail a check to look thorough, and do not pass it because the explanation is
probably fine. An explanation is one short paragraph. Do not ask for more text when a
player already has the point.

For each check, `reason` says why it passes or fails, with the words that show it.
`suggestedFix` is the smallest change that makes the check pass, or `""` when it
passes. If the question is the defective part, say that in the fix. Do not write a
new explanation.

Write one JSON object to this file, and write nothing else to it. Do not list or read
the folder of the file:

`<OUTPUT FILE>`

Use exactly these fields, and no other field. `checks` has each of the eleven checks
one time:

```json
{
  "explanationKey": "<the explanationKey of the question>",
  "promptVersion": "explanation-brief-2",
  "strongestDistractor": "a",
  "transfer": {
    "principle": "...",
    "situation": "...",
    "action": "...",
    "difference": "...",
    "stopsWhere": "...",
    "kind": "new-situation"
  },
  "checks": [
    { "check": "agrees-with-key", "passes": true, "reason": "...", "suggestedFix": "" },
    { "check": "agrees-with-text", "passes": false, "reason": "...", "suggestedFix": "..." }
  ]
}
```

`strongestDistractor` is `a`, `b` or `e`. Then report in one sentence that the file is
written. Do not put the review in your report.

---
