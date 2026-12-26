# The question workflow

This page shows the route from a research claim and a learning objective to a reviewed question. Each
step has one skill that owns it. QUIZ-1196 wrote it on 2026-12-22.

When two rules of these skills ask for opposite edits,
[precedence.md](precedence.md) says which rule wins.

## The route

```mermaid
flowchart TD
    A[Step 1: Research a claim] -->|bank with free tags| B[Step 2: Group the bank into categories]
    A -->|bank with categories| P[Step 2b: Plan the objectives]
    B --> P
    P --> C[Step 3: Link a question to its evidence]
    C --> D[Step 4: Write the words of the question]
    D --> E[Step 5: Run the checks]
    E --> F[Step 6: Review the question blind]
    F -->|reword or replace| D
    F -->|keep| G[The question is reviewed]
    F -->|escalate| H[The user decides]
```

Text form: research a claim, group the bank into categories if it has free tags,
plan the objectives, link a question to its evidence, write the words, run the checks, review the
question blind. A review that asks for new words or a new question sends the
question back to step 4. An escalated question goes to the user.

**A work-style item leaves this route after step 1.** It is a statement that a
person rates, so it has no answers, no key and no claim. Steps 2, 3 and 6 do not
apply. Of step 5, only the Build row applies, together with `validate-bank.mjs` of
`research-backed-questions`. On an
instruction to apply a verdict, step 4 changes the words of the item with the
language rules only, and those checks run again.

**A new question starts from an objective, and not from a study.** Step 2b picks the decision that a
developer makes, the misconception and two situations. Only then does an author choose the claims that
support or limit it. The author of step 4 drafts from the objective, the constraints and the
misconception, and reads the details of the study last. The `Questions` reference of step 3 names a
position in a bank file, so for a new question the author writes it after the draft.

**No key depends on a hidden study result.** The setup gives each result that the key needs. Sound
reasoning from the setup is enough to answer.

## The steps

| Step | Skill | Owns | Input | Output | Check | Next |
|---|---|---|---|---|---|---|
| 1 | `evidence-based-practice-questions` | The technical research claims | An area, and its ledger if one exists | A graded ledger in `docs/research/practice/<area>.md` | `validate-ledger.mjs` | Step 2 for a bank with free tags, or step 2b |
| 1 | `research-backed-questions` | The work-style items | One work-style factor | A cited note in `docs/research/work-style/<factor>.md`, and a verdict for each item | `validate-bank.mjs` | Step 4 for the words only, on an instruction to apply. Then the end |
| 2 | `converting-a-bank-to-categories` | The categories of a bank, and its topic picker | A bank with free tags, and its ledger | `<area>-categories.ts`, two tags a question, and the size of each authoring round | `bank-grid.mjs` | Step 2b |
| 2b | `designing-learning-objectives` | What a developer does with a claim | One claim, with its grade and its limits | One learning objective, in the reply. The author adds it to [the catalogue](../learning-objectives/README.md) | `domain/scripts/validate-objectives.mjs` for the catalogue | Step 3 |
| 3 | `keying-a-bank-to-its-ledger` | The link from a question to its evidence | A ledger at L2 or better, and a bank | A `Questions` reference for each keyed claim, and the area in `ENABLED_AREAS` | `validate-citation-wiring.mjs` | Step 4 |
| 4 | `sharpening-quiz-questions` | The words of a question and its answers | One bank file, the objective and the situation of each new question, and the claims behind it | The revised `RawQuestion` text of that file | The scripts of step 5 | Step 5 |
| 5 | No skill | The deterministic checks | One bank file or folder | A count of flags for each check | See the list below | Step 6 |
| 6 | `reviewing-question-clarity` | The blind review of a question | The blind form of a question, with no key | A review, a score and a verdict: keep, reword, replace or escalate | `verdict-reviews.mjs` | The revision loop for a reword or a replace, the user for an escalate, or the end for a keep |

`reviewing-question-clarity` gives each question to a fresh agent that does not
know the key. A question gets a second blind review when the first answer is not the
key, when the question fails, or when the first review escalates it or states a factual
defect. A conflict between the two reviews gets an investigation. Its result is a
blocked question, a cleared question, or a question for the user. Then another agent
compares the objective that the reviewer inferred with the `intent` of the question.
The reviewer judges the reading effort and the difficulty apart, and it never sees the tier. A script compares the
difficulty with the tier after the review.
The reviews are in `docs/question-quality/reviews/`. Last, one more agent, which sees the
key, reviews the explanation. Rule QQ031 of `check-questions --since` fails a new or changed
question until that review approves its present words and evidence claims. Rules QQ034, QQ035 and QQ036 of
`npm run questions:check -- --changed` fail it until it has an objective and each review passed.

Before the explanation review, the "Evidence scope review" of the same skill also sees the key. It
compares each question with the claim and the boundary of its ledger row.

[The rubric](rubric.md) turns the two reviews into a score from 0 to 100. `score-reviews.mjs` of
the same skill writes it, and compares a question with its earlier version. `verdict-reviews.mjs`
gives the verdict from the score and from the critical defects.

**The revision loop is steps 4 to 6 with a limit.** An author agent answers each finding, new agents
review the draft, and `revision-loop.mjs` compares it with the original. After three failed
drafts, the question goes to the user, and the bank keeps the original.

[The remediation of one bank file](remediation.md) is the order of the work for an old bank, with the cost
of the pilot.

`adding-a-quiz` is not on this route. It wires a bank into the app, and it does
not change a question.

## The checks of step 5

`npm run questions:check -- <bank>` runs the checks that can block, and [the question
commands](commands.md) lists each npm command with its exit codes. Run each command of the table from the
repository root. `S` is
`.claude/skills/sharpening-quiz-questions/scripts`.

| Check | Command | Measures |
|---|---|---|
| Skill files | `node $S/validate-question-skills.mjs`, or `npm run questions:validate-skills` | The question skills themselves |
| Friction | `node $S/question-friction.mjs <bank>` | The words that a player reads, against the targets and limits of E106. A length is a warning |
| Short form | `node $S/short-form-stats.mjs <bank>` | Short answers that mean the same thing |
| Answer length | `node $S/answer-length-stats.mjs <file>` | A key that is longer than the wrong answers |
| Answer shape | `node $S/option-parallelism.mjs <bank>` | A key that alone has a colon. A key with a different grammar is advice |
| Stem | `node $S/stem-stats.mjs <bank>` | A long question sentence, its commas and its clauses. Each result is advice |
| Rules | `node domain/scripts/question-rules.mjs [<bank> ...]`, or `npm run questions:lint` | Each rule with an id, such as QQ001 for two answers that are the same |
| Guesses | `node domain/scripts/guess-keys.mjs [<bank> ...]`, or `npm run questions:guessability` | Which banks, tiers, roles and topics let a person guess the key from the answers alone. For one bank, it names the questions. It never exits 1 |
| Types | `node domain/scripts/question-types.mjs [<bank> ...]` | How many questions of each assessment type a bank has, against the target of `domain/scripts/question-types/targets.json`. It never exits 1. Step 4 reads it before a new round |
| Report | `node domain/scripts/question-report.mjs [<bank> ...]`, or `npm run questions:report` | All of these numbers for each bank, and the changes since [the baseline](bank-baseline.json). It never exits 1 |
| Ranking | `node domain/scripts/rank-questions.mjs [<bank> ...]` | The bank files and the questions by how much they need a fix, the questions to keep, and one record for each question with `--json` |
| Rule quality | `node domain/scripts/measure-rules.mjs`, or `npm run questions:regression` | The rules themselves, on the 106 questions of [the regression set](regression-set.md). Run it after a change to a rule |
| Ledger | `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/<area>.md`, or `npm run questions:validate-evidence` | The ledger and its references |
| Citations | `npm run check:citations` | Each reference resolves to a question |
| Build | `cd domain && npm test -- --run && npm run build && npm run lint` | The `RawQuestion` shape |

**Which question comes first.** The ranking puts a wrong key first, and then a question that is hard to read and needs little technical
knowledge. Rewrite those first. For example, `sre.ts #7  disguised  104 words, depth low` takes 104 words to ask for a name. Do not change a question of the list `Keep`. A question that is
`unproven` needs a review or a stated depth, and not a rewrite. The ranking changes no question. [The question commands](commands.md) explain each level.

**What blocks.** A wrong fact, a wrong key, a second defensible answer and an Error of a rule are `blocking`. A length is `advisory`.
`npm run questions:check -- --changed` prints both, and only a blocking finding fails the pull request.

**No check of this table sees a necessary fact that is missing from a setup.** Friction fails a question of more than
10 words with no setup, and Short form does so for 8 words or fewer in the short form. Without their setup, 69 of the 400 Vibe
Coding questions still pass Friction. A setup that lost one fact passes too, because the sentences that stay are correct. The
author removes the decisive clue as a test (step 4), and the blind review of step 6 looks for the gap.

The rules command takes a file, a folder, one question such as `rookie.ts#3`, or
nothing for all banks. `--since main` checks only the changed questions, `--rule QQ001`
runs one rule, and `--json` prints JSON. It exits 1 on an Error, and 0 for a Warning or a
Review. [The guide of the rules](../../domain/scripts/question-rules/README.md) says how
to add a rule, change a severity or accept one question.

Each command of this list that takes a bank reads it with `domain/scripts/read-bank.mjs`.
A gate script exits 2 for a survey, or for a file that it cannot read.

## The rules that every step keeps

- A question has four answers: `a`, `b`, `c` and `e`. The key is `c`. A work-style
  item has none.
- A question is appended, or overwritten at its index. It is never inserted or
  deleted, because a ledger reference is a position (QUIZ-226).
- A skill works on one bank file for each run. `converting-a-bank-to-categories` is
  the exception: it gives all tier files of one bank their tags in one run.
- Only a `strong` or a `moderate` claim keys an answer, and it supports the key. A claim that only limits the
  principle never keys an answer, because a limit does not prove that an answer is correct. The user decided it on
  2026-12-25. The setup still lets a player reason to that key.
