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
| `questions:guessability` | `domain/scripts/guess-keys.mjs` | A bank | Never. The report is work for a person |
| `questions:regression` | `domain/scripts/measure-rules.mjs` | A rule file or the folder of the rules | A rule lost a defect, or flags a good question that it did not flag before |
| `questions:check` | All of the above, and `check-questions.ts` | A bank | One of the checks exits 1 |

With `--changed`, `questions:validate-skills` reads only the changed skills, and
`questions:regression` runs only when a rule changed. The citations and the wiring are always checked whole.

## Exit codes

| Code | Meaning |
|---|---|
| 0 | The check ran, and nothing blocks |
| 1 | The check ran, and it found a defect of the table above |
| 2 | The check did not run: a wrong flag, a target that does not exist, or a ref that git does not know |

`questions:check` gives the highest code of its checks. For a check that fails, it prints
the output with no Warning line. `questions:lint` prints the Warnings.

## What `questions:check` does not run

`short-form-stats.mjs`, `question-friction.mjs`, `answer-length-stats.mjs`,
`option-parallelism.mjs` and `stem-stats.mjs` flag old questions in most banks, so a whole check
would always fail. An author runs them on one file, as [the workflow](workflow.md) says. The rules
QQ008, QQ015 and QQ016 measure the length of a key, the sentences and the word budgets in each run.

`npm run build` in `domain/` runs a smaller set on what changed: `domain/scripts/check-changes.mjs`.
It runs the rules on the changed questions, the skill check for a changed question skill, and the
tests and the measure of the rules for a changed rule. QUIZ-1240.
