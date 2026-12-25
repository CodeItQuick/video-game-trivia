# The coverage of a bank

`question-coverage.mjs` shows what the questions of a bank cover, and which questions look alike. It changes no
bank, and it is no gate. QUIZ-1329.

```powershell
node domain/scripts/question-coverage.mjs domain/src/vibe-coding-questions
```

A target is a bank file or a bank folder. With no target, the command reads all banks. `--json` prints JSON.

## The counts

Each table counts all questions of the target, and its heading gives that number. The last row counts the questions
with no known value.

| Table | Source | No known value |
|---|---|---|
| `objective` | `docs/learning-objectives/mappings/<area>.json` | The question has no entry in the mapping |
| `category` | The categories that the bank declares | No tag is a declared category, or the bank declares none |
| `tier` | The name of the bank file | Never |
| `assessmentType` | The `intent` of the question | The question has no intent |
| `scenarioPattern` | The situations in `docs/learning-objectives/<area>.json` | The question has no entry, or the area has no catalogue |

The catalogue and the mapping are optional. `docs/learning-objectives/README.md` gives their format, and `--objectives`
names a different folder. The command stops with exit code 2 when a file is broken, or when a mapping names an objective
or a scenario that the catalogue does not hold.

Below the tables, the command lists these questions and scenarios:

- The questions with no intent.
- The questions with no objective.
- The mapped questions whose question sentence or answers changed after the mapping. A change of the setup alone is not in this
  list, because a version does not hold the setup (ADR 0006).
- The mapped keys that the bank does not hold.
- The scenarios of the catalogue with no question, when the target is a whole bank. Another file can hold a scenario that
  one file does not use.

The text shows ten places of each list. The JSON holds each key, and `places` gives the place of a key.

## The warnings and the review findings

The two parts are separate, because they have different sources.

`WARNINGS` come from the words of the bank. The same words always give the same warnings. No warning proves a defect.

| Warning | It names |
|---|---|
| Repeated templates | Five or more questions, or setups, with the same first four words. In a bank of more than 400 questions, the limit is one percent |
| Repeated scenarios | Questions of one tier with the same `scenarioId`, or setups that share 40 percent of their words |
| Incidental figures | A setup that names a study and gives a figure that nothing uses, or numeric answers with no figure in the setup |

A number is not a defect. The command does not flag a figure that the question, an answer or `essentialContext`
uses. It does not flag a question that names no study. It reads only figures in digits, so it does not find
"one in four". If a flagged figure is necessary, name it in `essentialContext` of the intent.

`REVIEW FINDINGS` come from the stored reviews, through `review-questions.mjs --status`. The part lists each question that
a review sent to a revision, a replacement or a person. It also gives the number of questions with a review, and the number
that still wait for one. When no question has a finished review, it says so.

## The baseline of Vibe Coding

`vibe-coding-coverage-baseline.json` holds the counts, the missing data and the warnings of the 400 questions. It has no
date and no review findings, because these change when the bank does not. To compare it with a new run:

```powershell
node domain/scripts/question-coverage.mjs domain/src/vibe-coding-questions --check docs/question-quality/vibe-coding-coverage-baseline.json
```

The command exits 0 when the file equals the run. It exits 1 when the file differs, and it names each part that
differs.

QUIZ-1351 saved the baseline after E105 replaced the bank. Each of the 400 questions has a mapping, and each scenario has a question.
When the mapping, the catalogue or the bank changes, `--check` exits 1. First read the new report. Then save the
baseline again:

```powershell
node domain/scripts/question-coverage.mjs domain/src/vibe-coding-questions --save docs/question-quality/vibe-coding-coverage-baseline.json
```

## Exit codes

| Code | Meaning |
|---|---|
| 0 | The command ran. A warning or a review finding does not change this code |
| 1 | `--check` found a difference |
| 2 | The command cannot run |
