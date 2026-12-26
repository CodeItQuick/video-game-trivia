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
| `questions:validate-skills` | `validate-question-skills.mjs` of `sharpening-quiz-questions` | A skill folder | A question skill has a problem, or the target is not a question skill |
| `questions:validate-evidence` | `validate-ledger.mjs`, `generate-citations.mjs --check` and `validate-citation-wiring.mjs` | A bank, or a ledger | A ledger fails, a citation is stale, or an area is not enabled |
| `questions:review:blind` | `domain/scripts/review-questions.mjs`, which runs `blind-questions.ts` | A bank | Never. It prepares work for agents |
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
| `questions` | A wrong `id` or `intent`, a block, a table or a list in a setup that no screen can read, a block that does not parse, and QQ027, QQ028, QQ029, QQ031 and QQ037 |
| `changed questions` | QQ034, QQ035 and QQ036. It runs only with `--changed` or `--base` |
| `objectives` | A learning objective catalogue or a mapping with a problem |
| `reviewer cases` | The stored run of [the transfer cases](transfer-cases.md) has a new miss, or is of an older brief |
| `skills`, `regression`, `ledger`, `citations`, `citation wiring` | As the commands above |

After the output of the checks that fail, **"The questions to revise"** names each question one time, with its key.
Each line below it has the rule and a repair. With `--json`, the list is in `findings`. A failure of an `id` or
an `intent` has no number, so its rule is `question-schema`.

A question that is new, or that has other words, another objective or other claims, must pass these rules:

| Rule | Fails when | Repair |
|---|---|---|
| QQ034 | The area has a catalogue in `docs/learning-objectives/`, and its mapping has no entry for the question, or an entry of an older question sentence or older answers. A change of the setup alone does not make an entry old | Add the entry, or correct its version |
| QQ035 | No finished review approves the present words, objective, claims and explanation with the present brief and rubric | Finish the review |
| QQ036 | The review asks for a revision, a replacement or a person | Revise the question and review it again, or ask the user |

**A question that the branch did not change is never a finding.** An old question with no review also needs
none when only its objective or its claims change. An area with no catalogue needs no mapping.

The job `check-questions` of `.github/workflows/checks.yml` runs `questions:check -- --changed` on each pull request.
It reads the reviews in the repository. It starts no agent and does no research.

With `--changed`, `questions:validate-skills` reads only the changed skills, and
`questions:regression` runs only when a rule changed. The citations, the wiring and the schema of
the intents (`check-questions.ts`) are always checked whole. `questions:validate-evidence` also prints the
warnings of a ledger that passes, and it exits 2 for a target that no ledger names.

### Blocking and advisory findings

Each finding has a `severity`. A `blocking` finding gives exit code 1. An `advisory` finding fails nothing.

| Severity | What gives it |
|---|---|
| `blocking` | An Error of a rule, a failure of the schema, and QQ027, QQ028, QQ029, QQ031 and QQ034 to QQ037. A wrong fact, a wrong key and a second defensible answer block through the review, in QQ036 |
| `advisory` | A Warning or a Review of a rule. The length (QQ016) and the long sentences (QQ015) are here. The reading grade is only in the report and in the ranking |

The advisory findings are in the output only with `--changed` or `--base`, under "Advice on the changed questions". An old bank has too many of them.
A problem of a catalogue or a mapping has no question, so its rule is `objective-schema` and it names the file.

```text
Advice on the changed questions, which fails nothing:
devops-questions/sre.ts #101  key 9zW4HoIaVRaa
  QQ016: setup is 61w (limit 60): cut what changes no reasoning and keep each necessary fact, or write the reason in word-budgets.json
    Repair: Revise the question, or keep it when the advice does not fit

The questions to revise:
devops-questions/sre.ts #101  key 9zW4HoIaVRaa
  QQ035: no finished review approves the present question: no blind review of it is finished
    Repair: Run `npm run questions:review:blind -- <bank file> --changed --again`, and finish the review with reviewing-question-clarity
```

## The blind review and its approvals

`questions:review:blind` prepares the next batch of blind reviews, and an agent for each question does
the review. `--batch <number>` is the largest number of questions of a run, and 10 is the default. The
reviews that an earlier run started count in that number. The command names their folder and their
position there. The name of a folder does not hold the name of the bank file, because the reviewer sees the path and must not
see the tier. The command also names each reviewed question that still needs another review.

The command gives no review to these questions:

- A question with an Error that nobody accepted. The rules run first.
- A question with a finished review of its present words. After a change of the brief, `--again` takes it
  again. Name a file or a folder to choose the questions.

An approval has no store of its own. Each folder of `docs/question-quality/reviews/` holds the key of the
question, the version of the brief, the words, the objective and the claims. The command compares them with
the bank. `node domain/scripts/review-questions.mjs --status` lists each pending question with its reason, and
the count of each status. With `--json` it gives the status of each question:

| Status | Meaning |
|---|---|
| `approved` | Each review of the present content ran, the verdict is keep, and `verdicts.json` holds it |
| `revision` | The verdict is reword, or the explanation review failed |
| `replacement` | The verdict is replace |
| `person` | The verdict is escalate |
| `pending` | A review did not run, did not finish, or read other words, another claim, another objective or another explanation |

A low score with no evidence scope review gives `pending`, because the score takes the
points of the evidence away until that review runs.

`questions:check -- --changed` fails on each changed question that is not `approved` by the present brief and
rubric. With no `--changed`, the command only lists the new and changed questions that are pending.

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

`questions:report` joins the results of the rules, the guesses and the reviews to one page for all banks.
It gives the review status of the questions, the mean score of each dimension, the defects by rule, the
assessment types, the guesses, the words, the evidence, and one line for each bank. It changes no bank file.

The table "Reading effort" compares the words with the targets of E106, and with the baseline when each target is a whole
bank. It counts the prose, and it counts code, logs and tables apart. The reading grade reads the setup and the question with
no technical term, because a developer knows those terms. The words of a quiz follow the planned mix of two junior, five mid and three senior
questions. A target that does not fill those three tiers, such as one file, uses its mean. No value of the table fails a command. A long question needs a written
reason in `word-budgets.json`.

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
reviews, and it changes no bank file. It exits 0 for each ranking.

| Level | Meaning |
|---|---|
| `factual` | A review confirmed that the key is wrong, or that the evidence contradicts it |
| `critical` | A review confirmed another critical defect, such as two defensible answers, or a rule finds an Error of that kind |
| `defect` | A rule gives a Warning, a review did not keep the question, or a player reported it |
| `cosmetic` | Only the brevity or the style is wrong |

Inside a level, the order is: the player reports, the first role test, the displays, then the number of
defects. The first role test is the easy tier of the track that `/` opens. A Review severity asks a reader and
breaks no rule, so it gives no level.

### The reading effort and the technical depth

QUIZ-1346 added the reading effort and the depth to the ranking. The table below has four more levels. The order is
`factual`, `critical`, `disguised`, `defect`, `shallow`, `cosmetic`, `unproven` and `keep`.

| Level | Meaning |
|---|---|
| `disguised` | The reading effort is high, and the technical depth is low. It comes before each other defect that is not factual or critical. A wrong key teaches something false, and a long text only takes time |
| `shallow` | The depth is low, and the text is not hard to read. The shares of the bank decide if it must change |
| `unproven` | No check found a defect. The depth is unknown, or no review approved the present question |
| `keep` | No finding is open, no word limit is passed with no written reason, the depth is known and not low, and a review approved the present question. Do not change it |

- **The reading effort is high** when the setup, the total or an answer passes its `limit` in `word-budgets.json` with no written reason, or
  when the reviewer judged it high. A value past a target only is not high. A high effort with no low depth is `cosmetic`.
- **The depth is low** when the reviewer says that a reader with no software knowledge finds the answer, or judged a difficulty below the tier. It is
  also low when the `intent` says that the question needs no software knowledge or only recall. A `depthException` excuses each of these, but not a
  difficulty below the tier.
- **The depth is unknown** when no review of `reviewer-brief-9` or later read the present words and the `intent` does not state both fields. An
  unknown depth is never low. The command counts these questions apart, and it names the longest ones first.

Two questions of one level with the same number of findings are in the order of their words, with the longest first. With one file, the command lists
each question to fix. With more files, it lists the first ten. This is an example:

```text
Reading effort  depth low  depth enough  depth unknown
high                    1             0              3
not high                0            12             84

The questions to fix first, 1 of 1
1. domain/src/devops-questions/sre.ts #7  disguised  104 words, depth low
     advisory  the reading effort is high: 104 words, and past the word limit of: setup, total. And the technical depth is low: the intent asks only for recall
```

With `--json`, `questions` holds one record for each question, in the order of the ranking. **`null` is unknown, because nobody measured, stated or judged
the value. A 0 or an empty list is a result.**

| Part of the record | What it holds |
|---|---|
| `questionKey`, `place`, `lessons` | The question, and the ids of the lessons that teach the claim behind its key or that show it as an example. An empty list says that no lesson has it |
| `measured` | Numbers that a script counts: the words of the setup, the total and the mean answer, the reading grade, and the limits that are passed |
| `stated` | What the author wrote: the level of the tier, the objective, the knowledge, the reasoning, the exception, and the number of wrong answers with a reason |
| `judged` | What a blind reviewer said: the correct answers, if the wrong answers are plausible, the difficulty, the reading effort, the knowledge, the leaks of the answer, and the sentences to remove |
| `findings` | Each finding with its level, and `blocking` or `advisory` |
| `effort`, `depth`, `level`, `review` | The decision of the ranking with its reasons, and the status of the review |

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

## What `questions:check` does not run

These five scripts do not run: `short-form-stats.mjs`, `question-friction.mjs`, `answer-length-stats.mjs`,
`option-parallelism.mjs` and `stem-stats.mjs`. On 2026-12-25 `short-form-stats.mjs` fails six banks and
`option-parallelism.mjs` fails one, so a whole check fails on questions that nobody changed. The other three fail no
bank. An author runs all five on one file, as [the workflow](workflow.md) says. The rules
QQ008, QQ015 and QQ016 measure the length of a key, the sentences and the word budgets in each run.

`npm run build` in `domain/` runs a smaller set on what changed: `domain/scripts/check-changes.mjs`.
It runs the rules on the changed questions, the skill check for a changed question skill, and the
tests and the measure of the rules for a changed rule. QUIZ-1240.

The build prints each new or changed question with no learning objective, no rationale or no approved
explanation (QQ027, QQ028 and QQ031), and it does not fail on them. `questions:check -- --changed` does fail, and
the pull request runs it.
