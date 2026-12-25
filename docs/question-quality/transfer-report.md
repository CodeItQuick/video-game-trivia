# The transfer report

A better score on a repeated question can come from memory of the answer. This report shows if a player
can use the same idea on a different problem. QUIZ-1330.

```powershell
node server/scripts/transfer-report.mjs --mapping docs/learning-objectives/mappings/vibe_coding.json --history history.json
```

The command prints JSON. It needs no database for a local history. To see it work on synthetic data, give it
`mapping.json` and `history.json` of `server/tests/fixtures/transfer/`.

To read the real history, replace `--history` with `--database` and set `DATABASE_URL`. The command
only reads the database.

## The inputs

The mapping has the format of `docs/learning-objectives/README.md`. One key can have two versions, with one
entry for each, but both entries must name the same objective and the same scenario.

The history is one JSON object:

| List | Fields | If the list is not there |
|---|---|---|
| `answers` | The fields of `AnswerEvent` in `domain/src/answer-history.ts` that the report reads, and `playerId` | The command stops |
| `displays` | `playerId`, `sessionId`, `questionKey` | `abandonRate` is `unavailable` |
| `reports` | `questionKey`, `reason` | `confusionPer100` is `unavailable` |

An answer needs `playerId`, `sessionId`, `questionKey`, `questionText`, `chosenAnswer`, `correctAnswer`,
`isCorrect`, `source` and `answeredAt`. The fields `answerOrder` and `activeMs` are optional.

## The measures

`all` holds each measure for all objectives, and `objectives` holds them for one objective each.

| Measure | Counts | `elapsed` starts at |
|---|---|---|
| `firstAttempts` | The first answer of a player to a question | The last answer on the objective, if there is one |
| `transferAfterMiss` | A first attempt after a wrong answer to a different question of the objective | The last miss |
| `sameQuestionRepeats` | An answer to a question key that the player met before | The last answer to that key |
| `delayedOnNewQuestion` | A first attempt, one day or more after the last answer on the objective | The last answer on the objective |
| `delayedOnSameQuestion` | A repeat, one day or more after the last answer on the objective | The last answer on the objective |

One answer can be in more than one measure. For example, each answer of `transferAfterMiss` is also in
`firstAttempts`. Do not add the counts of two measures.

The constant `DELAYED_AFTER_MS` in `domain/src/transfer-metrics.ts` sets the one day. It is the first interval of the
review schedule.

`accuracy` holds the share of right answers, its count in `sample`, and `isEnough`. A sample below 30 has
`isEnough: false`, as in `question-metrics.ts`. Make no decision from such a number.

## The exclusions

Each measure names why it left out an answer. The `sample` of its accuracy and its exclusions together
give the number of answers.

| Reason | Meaning |
|---|---|
| `unmapped` | The mapping does not hold the question key |
| `no-answer` | The row holds no chosen answer, such as a row with the source `earlier` |
| `version-unknown` | The row holds no `answerOrder`, and its key is not a mapped version |
| `incompatible-revision` | The words of the answer fit no mapped version |
| `cosmetic-duplicate` | The player met the same key before, in other words |
| `repeat` | The player met the same question before |
| `not-a-repeat` | The player did not meet the question key before |
| `no-earlier-miss` | The report has no usable earlier miss on the objective |
| `no-earlier-answer` | The player has no earlier answer on the objective |
| `too-soon` | The last answer on the objective is less than one day old |

The history stores no version. The report calculates it from the question and the four answers that
the player saw. An answer that the report cannot use still counts as a meeting with the
question, so a later answer is no first attempt.

The four questions of one `scenarioId` each have other facts and another key, one in each tier. So a second question of a
scenario counts as new. Give a near-copy of a question the key of that question, or the report counts it as new too.

## Each question

`questions` has one row for each mapped key: the median active time, the reports of confusion for each 100 exposures, the share
of displays with no answer, and the share of each wrong answer with its `sample`. An exposure is a sitting with a display or an
answer of the question. The time and the wrong answers come from the mapped versions
only. A display and a report store no version, so the other two numbers cover all versions of the key.

## A measure with no value

- `unavailable`: nobody recorded the data. `voluntaryReplay` is always `unavailable`, because no store says why a
  player played a question again.
- `unknown`: the data can exist, but this history has none. It is never 0.

## Privacy

The output holds no player, no sitting, no comment and no text of a player. A message about a bad history
names the field and not its value. The history file does hold player ids, so do not commit a real one.

## Limits

- The report compares groups of answers. It does not prove that a question caused the learning.
- A change of the setup alone changes no version, as ADR 0006 says. The report cannot see that edit.
- A player can learn outside the quiz, and no measure shows it.
- An answer to an unmapped question does not count as practice of an objective.
