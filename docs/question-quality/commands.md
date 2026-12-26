# The question commands

Each question check has an npm command. Run it from the repository root. QUIZ-1239.

```powershell
npm run questions:check -- domain/src/devops-questions --changed
```

Put `--` before the targets and the flags, because npm keeps the flags that come before it.

## Targets and flags

| Given | Meaning |
|---|---|
| A bank file or a bank folder | The command reads only that file or folder. With no target, it reads each bank |
| `--changed` | Only what is new or changed since the branch left `origin/main`, or `main` if git knows no `origin/main`. Files that are not committed count |
| `--base <git ref>` | As `--changed`, against another ref |
| `--json` | JSON and no text. Use `npm run -s`, so that npm prints no line of its own |

`QUESTIONS_BASE` in the environment names the ref when `--base` does not.

## The commands

| Command | Script | Target | Exit 1 |
|---|---|---|---|
| `questions:lint` | `domain/scripts/question-rules.mjs` | A bank, or one question such as `rookie.ts#3` | A question has an Error that nobody accepted. A Warning and a Review exit 0 |
| `questions:validate-evidence` | `validate-ledger.mjs`, `generate-citations.mjs --check` and `validate-citation-wiring.mjs` | A bank, or a ledger | A ledger fails, a citation is stale, or an area is not enabled |
| `questions:guessability` | `domain/scripts/guess-keys.mjs` | A bank | Never. The report is work for a person |
| `questions:regression` | `domain/scripts/measure-rules.mjs` | A rule file or the folder of the rules | A rule lost a defect, or flags a good question that it did not flag before |
| `questions:report` | `domain/scripts/question-report.mjs` | A bank | Never. The report is no gate |
| `questions:coverage` | `domain/scripts/question-coverage.mjs` | A bank | Never. It counts a whole bank, so it refuses `--changed`. [The coverage page](coverage.md) explains the output |
| `questions:check` | The checks [below](#what-questionscheck-runs) | A bank | One of the checks exits 1 |

## What `questions:check` runs

Four checks run at a time. The last lines give the time of each check and of the whole run.

| Check | Fails on |
|---|---|
| `rules` | An Error of the question rules |
| `guesses` | Never |
| `questions` | A wrong `id` or `intent`, a block, a table or a list in a setup that no screen can read, a block that does not parse, and QQ027, QQ028, QQ029 and QQ037 |
| `objectives` | A learning objective catalogue or a mapping with a problem |
| `regression`, `ledger`, `citations`, `citation wiring` | As the commands above |

After the output of the checks that fail, **"The questions to revise"** names each question one time, with its key.
Each line below it has the rule and a repair. With `--json`, the list is in `findings`. A failure of an `id` or
an `intent` has no number, so its rule is `question-schema`.

The job `check-questions` of `.github/workflows/checks.yml` runs `questions:check -- --changed` on each pull request.
It starts no agent and does no research. No check asks for a review of a question.

With `--changed`, `questions:regression` runs only when a rule changed. The citations, the wiring and the schema of
the intents (`check-questions.ts`) are always checked whole. `questions:validate-evidence` also prints the
warnings of a ledger that passes, and it exits 2 for a target that no ledger names.

### Blocking and advisory findings

Each finding has a `severity`. A `blocking` finding gives exit code 1. An `advisory` finding fails nothing.

| Severity | What gives it |
|---|---|
| `blocking` | An Error of a rule, a failure of the schema, and QQ027, QQ028, QQ029 and QQ037. No check finds a wrong fact or a wrong key |
| `advisory` | A Warning or a Review of a rule. The length of the key (QQ008) is here |

The advisory findings are in the output only with `--changed` or `--base`, under "Advice on the changed questions". An old bank has too many of them.
A problem of a catalogue or a mapping has no question, so its rule is `objective-schema` and it names the file.

```text
Advice on the changed questions, which fails nothing:
devops-questions/sre.ts #101  key 9zW4HoIaVRaa
  QQ008: the key has 14 words and the wrong answers have 9.0 on average, 56% more (limit 35%)
    Repair: Revise the question, or keep it when the advice does not fit

The questions to revise:
devops-questions/sre.ts #101  key 9zW4HoIaVRaa
  QQ027: a new or changed question has no learning objective
    Repair: Write the learningObjective of the intent
```

## The guesses

`questions:guessability` plays fifteen strategies on the answers alone. A script decides fourteen of them. The column
`decided by` names which kind each one is.

| Strategy | Decided by | Chooses |
|---|---|---|
| `generic advice` | A script | An answer that advises a test, a check, a review or an expert. `strategies.json` holds the words |
| `most careful` | A fresh agent | The most careful or complete answer. No word list can decide it, because care is in the meaning |

The report gives one table with each bank for these two strategies. With one bank as the target, it names the questions behind a
result that is better than chance. "Not measured" means that no agent read a question of the bank. A bank with a sample shows the
number of questions that an agent read.

To measure `most careful` on a bank:

1. Write the prompts to a new folder:
   `node domain/scripts/guessing/careful-answers.mjs prepare domain/src/<area>-questions --sample 100 --seed careful-1 --out <folder>`
2. Start one fresh `question-reviewer` agent for each `prompt-<n>.md`. Say only: "Read `<prompt file>` and do exactly what it says."
3. Store the choices: `node domain/scripts/guessing/careful-answers.mjs collect <folder>`

The same seed takes the same questions, in the order of a hash of the seed and the words. An item holds the four answers in a
shuffled order with the labels A to D. No file of the folder holds the setup, the question, the key or a slot. `collect` checks each
reply, and it stores nothing when one is missing or wrong. The choices are in `domain/scripts/guessing/careful-choices.json`.
Commit that file, so that the report gives the same result again. After an edit of an answer, the question is not measured.

## The report and the baseline

`questions:report` joins the results of the rules and the guesses to one page for all banks.
It gives the defects by rule, the assessment types, the guesses, the evidence, and one line for each bank. It changes no bank file.

The table "Technical depth" gives the three shares of [the difficulty rubric](difficulty.md). It counts a written exception apart, and it gives
the number of questions that do not state their depth. Those are in no share.

The last table gives each bank its own line, with the three shares and the number of questions in them. A bank that misses a share gets a
Warning, such as `Warning  devops: 55% that needs software knowledge, and the target is 70 or more. 100 question(s) state their depth`.
The exit code stays 0. A bank with no stated depth has no share and no Warning.

[bank-baseline.json](bank-baseline.json) holds the counts of each bank on 2026-12-25, after E105 replaced the Vibe Coding
questions and before E106 changes any question. The report lists each count that is different now. It compares whole banks only, so a file or
`--changed` gives no comparison. With no target, it also names a bank that does not exist now. `node domain/scripts/question-report.mjs --save` writes a new baseline.
Save one only when a round of changes ends, because the old numbers are then only in git.

## The drafts of a bank file

Both commands run in `domain/`. The path of a file starts from there. In a draft file, the comment
`// position 12 <situation id>` stands before each question.

| Command | Does | Exit 1 |
|---|---|---|
| `npm run drafts-to-bank -- <bank file> <draft files>` | Prints the plan. With `--apply` it writes the bank, the `Questions` column of the ledger and the mapping. Each other question, reference and entry keeps its bytes. A draft with no situation id keeps the situation of the question that it replaces | A draft has a problem. Then it writes no file |
| `npm run claims-without-question -- <area>` | Lists the claims of the lessons that no question uses, and the lessons with fewer than five keyed questions. `--drafts <bank file> <draft files>` counts drafts that are not in the bank | A claim has no question, so the domain build fails with "unknown claim" |

After `--apply`, run `npm run generate:citations` in the root folder.

## The ranking

`node domain/scripts/rank-questions.mjs` ranks the bank files by how much they need a fix. One file is one
unit of work, so name a file to get each of its questions with the reasons. It joins the rules and the
intents, and it changes no bank file. It exits 0 for each ranking.

| Level | Meaning |
|---|---|
| `critical` | A rule finds an Error that gives the question no single correct answer |
| `defect` | A rule gives another Error or a Warning, or a player reported the question |
| `shallow` | The technical depth is low. The shares of the bank decide if it must change |
| `cosmetic` | Only the brevity or the style is wrong |
| `unproven` | No check found a defect, and the `intent` does not state the depth |
| `keep` | No finding is open, and the depth is known and not low |

Inside a level, the order is: the player reports, the first role test, the displays, then the number of
defects. The first role test is the easy tier of the track that `/` opens. A Review severity asks a reader and
breaks no rule, so it gives no level.

### The technical depth

The depth is low when the `intent` says that the question needs no software knowledge, or asks only for recall. A
`depthException` excuses both. The depth is unknown when the `intent` does not state both fields. An unknown depth is never low.

With one file, the command lists each question to fix. With more files, it lists the first ten.

With `--json`, `questions` holds one record for each question, in the order of the ranking. **`null` is unknown, because nobody stated
the value. A 0 or an empty list is a result.**

| Part of the record | What it holds |
|---|---|
| `questionKey`, `place`, `lessons` | The question, and the ids of the lessons that teach the claim behind its key or that show it as an example. An empty list says that no lesson has it |
| `stated` | What the author wrote: the level of the tier, the objective, the knowledge, the reasoning, the exception, and the number of wrong answers with a reason |
| `findings` | Each finding with its level, and `blocking` or `advisory` |
| `depth`, `level` | The decision of the ranking, with the reasons of a low depth |

The reports and the displays are in the database. To count them, write them to a file first:

```powershell
npm run -s question:usage --prefix server > usage.json
```

```powershell
node domain/scripts/rank-questions.mjs --usage usage.json
```

The file holds the keys of the questions and two counts, and no player.

## The metrics of a question

`question:metrics` prints as JSON how each question works for the players. It reads each answer, display and
report, and it changes nothing. The output names no player.

```powershell
npm run -s question:metrics --prefix server > metrics.json
```

Each version of a question has its own entry. A version is a `questionKey`, so a cosmetic edit that keeps
the `id` stays in one entry (ADR 0006). Each metric has a `value`, the `sample` behind it, and `isEnough`.
**`isEnough` is false below 30 answers. Do not act on such a number.** A metric with no `value` had nothing
to measure.

| Metric | Meaning |
|---|---|
| `firstTryAccuracy`, `repeatAccuracy` | The share of correct answers on the first answer of a player, and on each later one |
| `medianActiveMs`, `slowActiveMs` | The median and the 90th percentile of the active time |
| `abandonRate` | The share of the displays with no answer in the same sitting. A question that is on a screen now counts too |
| `confusionPer100`, `feedbackPer100` | The reports of confusion, and all reports, for each 100 exposures. A player has one report for each question, and the last one counts |
| `discrimination` | From -1 to 1: the correlation of the answer with the score of the rest of the quiz sitting. A number below 0 means that strong players miss it more |
| `distractors` | The share of the answers for each wrong answer. `isRare` is below 5% of 30 answers or more |

## Exit codes

| Code | Meaning |
|---|---|
| 0 | The check ran, and nothing blocks |
| 1 | The check ran, and it found a defect of the table above |
| 2 | The check did not run: a wrong flag, a target that does not exist, or a ref that git does not know |

`questions:check` gives the highest code of its checks. For a check that fails, it prints
the output with no Warning line. `questions:lint` prints the Warnings.

## What the domain build runs

`npm run build` in `domain/` runs a smaller set on what changed: `domain/scripts/check-changes.mjs`.
It runs the rules on the changed questions, and the
tests and the measure of the rules for a changed rule. QUIZ-1240.

The build prints each new or changed question with no learning objective, no rationale or no stated
depth (QQ027, QQ028 and QQ037), and it does not fail on them. `questions:check -- --changed` does fail, and
the pull request runs it.
