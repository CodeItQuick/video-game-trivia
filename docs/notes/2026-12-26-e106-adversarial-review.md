# Adversarial review of E106

Reviewed on 2026-12-26: QUIZ-1338 to QUIZ-1347, QUIZ-1350, QUIZ-1352 and QUIZ-1362. The range is
`8ffc2221..fa20bbca`, 119 commits without the merges. It also holds QUIZ-1337 and QUIZ-1351.
Twenty-one fresh agents looked for defects, each in one part. Eleven other fresh agents then tried to
refute the claims.

The hunters reported 80 findings. They merge into 71 claims, and each claim went to a refuter. Seven
claims were refuted. 64 stand, six of them only in part. There is no blocker, and three findings are
major. The three major findings are corrected, and nine tickets hold the other 61.

The checks on this code pass:

- Tests: domain 2509, server 676, frontend 1729, end-to-end 68 with 1 skipped
- The domain build, `questions:check` on all banks, and the linters of `domain`, `server` and `frontend`

## Result of each finding

The user decided on 2026-12-26: correct the three major findings, and file the others.

| Findings | Result |
|---|---|
| A1 | Corrected in `c86fbdd2` |
| J8 | Corrected in `2f68d721`, which closes QUIZ-1356 |
| F1 | Corrected in `9a8cd99e` |
| D1, D2, D3, D4, C6, K5, K6 | QUIZ-1378 |
| D5, D7, D9, D10, D11, M1, M3, M4, M5, F5, L3 | QUIZ-1379 |
| K1, K2, K3, K4 | QUIZ-1380 |
| C1, C2, C3, C4, C5 | QUIZ-1381 |
| F2, F3, F4, F6, L1, L2, L4, L5 | QUIZ-1382 |
| G1, G4, G5, G6, G7 | QUIZ-1383 |
| H1, H2, H3, H4, H5 | QUIZ-1384 |
| J1, J2, J3, J4, J5, J6, J7, J9, J10 | QUIZ-1385 |
| A4, A5, A6, B1, B2, B3, H6 | QUIZ-1386 |

## Major findings

| Id | Place | Finding | Smallest correction |
|---|---|---|---|
| A1 | `domain/src/questioners/player-questioner.ts:81` | The quiz repeats up to three old mistakes. It takes the first three wrong keys before it tests that the bank or the drafted topic holds them. E106 removed 200 of the 400 Vibe Coding questions, so three mistakes on removed questions can stop each repeat of a present mistake. With three removed keys and two present ones, the quiz repeats 0. The code is older than E106. The result depends on the order of the keys, which the database query does not fix | Filter the keys by bank and topic first, then take three |
| J8 | `domain/scripts/drafts-to-bank.ts:55` | The command never runs the check of the setup. A draft with a malformed code block, table or list passes with exit 0, and the domain build then fails. This occurred with `mid.ts` #31 and cost three more reviews. QUIZ-1356 is open for the blocks, and it does not name tables and lists | Run `setupProblems` on each draft, and add tables and lists to QUIZ-1356 |
| F1 | `domain/scripts/question-report/measure.mjs` | "Words of a quiz of 10 questions" uses the mean of all tiers, staff included. A quiz draws 2 junior, 5 mid and 3 senior questions. Vibe Coding shows 1011 words, and the mix gives 886. No bank changes its verdict | Weight the mean of each tier by `DIFFICULTY_MIX` |

## Minor findings with an effect today

| Id | Place | Finding | Smallest correction |
|---|---|---|---|
| G1 | `domain/scripts/question-rules/rules/readability.mjs:252` | QQ016 asks for a written reason when a question sentence is over 10 words. The criteria name no such limit. 47 questions get the warning for this reason only | Remove `pastLimit` there |
| D1 | `sharpening-quiz-questions/references/assessment-types.md:107` | The page still orders a definition of each supporting term. E106 removed that rule, and the author brief sends each author to this page | Refer to rule 8 of `language-rules.md` |
| D2 | The same page, line 175, and the row of `scenario-and-calibration-rules.md` in `SKILL.md` | Both order the study in the setup. The new rule sends it to the explanation | Delete the study, or add "only when the answer needs it" |
| D3 | `sharpening-quiz-questions/SKILL.md:77` and the eval `keeps-context-over-word-count` | Both offer a wider format as the remedy for a word count. All formats now have the same limits | Copy the sentence of `precedence.md` |
| L3 | `docs/question-quality/vibe-coding-coverage-baseline.json` | The baseline is older than the new junior and mid files, so the documented `--check` exits 1. 200 of the 400 saved keys are gone | Save it again |
| F2 | `domain/scripts/question-ranking/rank.mjs:76` | With no `--usage` file, the JSON gives 0 reports and 0 displays. The page says that 0 is a result and `null` is unknown | Write `null` in the JSON |
| F5 | `domain/scripts/rank-questions.mjs`, `commands.md:218` | "No open finding" is false for the keep list. 4 of the 168 questions have an open Review of a rule, and 34 have a removable sentence | Write "no finding that gives a level" |
| G7 | `domain/scripts/question-rules/rules/readability.json` | QQ010 still flags SSE, GGUF and GPT-4V. HL7, FHIR and EDI are a choice of the user | Add the names |
| H1 | `domain/scripts/guess-keys.mjs:28` | The strategy "most careful" counts for banks that have no measured choice. Two bank results and one topic then say "Not proven" in place of "Revise first". The action of no bank changes | Count only the strategies that read a question |
| H2 | `domain/scripts/guessing/strategies.mjs:32` | "Generic advice" matches "Code review time" and misses "Manually review every single line". No bank has the 30 choices that a conclusion needs | Permit an adverb, and refuse a topic |
| J2 | `domain/scripts/bank-drafts.mjs:82` | The command refuses a single draft for 49 of the 50 positions of `dev-questions/junior-developer.ts`, because of a stem in double quotes. QUIZ-1306 will meet this | Compare the stems only when the bank has a ledger |
| J1 | `domain/scripts/bank-drafts.mjs:108` | A ledger reference with a backtick in the wrong place stays on a replaced question. There is one, in the row `code_quality-40` | Remove the backticks before the comparison, and correct the row |
| D5 | `docs/question-quality/regression-set.md:239` | QQ010 was corrected for a held-out example, `agent-specs` `mid.ts` #54, and the example stayed in the held-out half | Move it, or write the exception on the page |
| D7 | `regression-set.md:236`, `defect-examples.md`, `effort-tuning-questions.ts` | Four places promise that QUIZ-1353 rewords 52 keys. That ticket is skipped | Say that it is skipped |
| D9 | `docs/question-quality/commands.md` | The example Warning prints `devops`, and the command prints `devops-questions` | Correct the example |
| D10 (in part) | `evidence-based-practice-questions/SKILL.md:398` | The list of the schema has no `id` and no `intent`, and a later step needs them. The gap is older | Add both |
| D11 | `docs/question-quality/fixtures/rule-exceptions.ts:119` | A stored flag quotes a message that no script prints now | Copy the new message |
| M1 | `docs/question-quality/workflow.md:122` | "69 of the 400 questions still pass Friction" is the number before E106. The present number is 152 | Correct the number |
| M3 (in part) | `mid-pilot-e106.md:115` and `:10`, `junior-e106.md:10` and `:108` | One page says that three files have the old style, and two have it. Both pages point to skipped tickets | Correct the text |
| M4 (in part) | `remediation.md:14`, `commands.md:187` | `claims-without-question` needs `vibe_coding`, and the pages also use `<area>` for `vibe-coding` | Add the example |
| M5 | `workflow.md:115`, `commands.md:237` | `sre.ts #7 disguised 104 words` is an invented example with a real path | Say so, or use an invented path |
| K6 | `reviewing-question-clarity/SKILL.md:291` and `:473` | One sentence says that one blind review is enough, and an older one asks for a second review | Add the exception to the older sentence |

## Minor findings with no case today

These show only with an input that no bank or stored review holds now.

| Id | Place | Finding | Smallest correction |
|---|---|---|---|
| K1 | `reviewing-question-clarity/scripts/verdict-reviews.mjs:119` | A serious finding on words or extra text is lost when it is in the review that does not decide. The verdict is then `keep`, and the rule asks for `reword`. The next conflict can cause it | Read such findings from both reviews |
| K2 | `reveal-reviews.mjs:42` | A draft of the revision loop never gets the comparison of its difficulty with the tier | Take the bank file from `loop.json` |
| K3 | `batch-prompts.mjs:80` | The guard on the tier accepts `senior-1` for `senior-developer.ts`, `senior_1`, `Senior-1`, and a tier in `--out` | Split the path into words, and refuse a tier word |
| K4 | `review-schema.mjs:203` | The quote `...` passes the check of a removable sentence | Refuse an empty quote |
| K5 | `reveal-reviews.mjs`, `author-brief.md:36` | A finding says "correct the intent", and the loop fails a draft that does it | One sentence in the author brief |
| C1 | `domain/scripts/checks/setup-check.ts:12` | The build accepts `await` outside an async function, `const total;` and a name that is declared two times. With the flag for an error on purpose, it rejects the same code | Read the semantic errors of a one-file program too |
| C2 | `setup-check.ts:9` | The build accepts a table with no outer pipes, `1)` steps and a `~~~` block, and the player sees raw characters | Widen the patterns |
| C3 | `setup-check.ts:13` | JSX in a `typescript` block fails the build | Try the block as `.tsx` too |
| C4 | `setup-check.ts:51` | A block or a list in the explanation passes, and prints as plain text | Read the explanation too |
| C5 | `setup-check.ts:55` | The flag for one error on purpose hides the errors of all blocks | Report when there is more than one |
| C6 | `sharpening-quiz-questions/references/structure-rules.md`, rule 8 | The rule does not limit that flag to JavaScript, TypeScript and JSON, and the build fails for another language | Add the limit |
| D4 | `scenario-and-calibration-rules.md`, rule 5 | The rule sends the year to the explanation, and QQ026 reports a year that is only there | Say when the year stays in the setup |
| F3 | `domain/scripts/question-ranking/record.mjs` | The ranking excuses recall in a senior question, and QQ037 fails it | Excuse it in the junior and mid tiers only |
| F4 | `rank.mjs:41` and `:58` | The ranking calls two findings advisory, and `commands.md` calls them blocking | Use one meaning, or write the difference |
| F6 | `server/scripts/transfer-report.mjs` | A second copy of an answer with another time counts as a repeat. Only a history file written by hand can hold one | Remove the time from the identity |
| G4 | `readability.mjs` and `word-budgets.mjs` | One tool counts inline code as words, and the other does not | Use one counter |
| G5 | `readability.mjs:37` | QQ016 counts one word too many for each code block or list step | `\s+` in place of `\s` |
| G6 | `readability.mjs:83` | "latency and SLO, two days before" counts as a definition of SLO | Refuse a unit of time after the number |
| H3 | `domain/scripts/guessing/careful.mjs:95` | Two sampled questions with the same four answers: the last choice replaces the first | Take one question for each set of answers |
| H4 | `careful-answers.mjs:50` | `collect` ignores each folder after the first | Refuse a second folder |
| H5 | `careful-answers.mjs:62` | `collect --store` needs a file that exists, and the usage text does not say so | Correct the text |
| J3, J10 | `domain/scripts/drafts-to-bank.ts:35` | A draft with a missing or wrong field stops with a raw JavaScript error | Test the fields in `shapeProblems` |
| J4 (in part) | `bank-drafts.mjs:113` | A ledger reference with no backticks is deleted when its row changes | The correction of J1 |
| J5 | `converting-a-bank-to-categories/scripts/append-questions.mjs:122` | An entry with a misspelled `claim` key is written with no reference, and the exit code is 0 | Refuse an unknown key, and a claim that is only in the intent |
| J6 | `designing-learning-objectives/scripts/validate-objectives.mjs:235` | A mapping that is no JSON hides the problems of its own catalogue. The defect is older | Catch the read error |
| J7 | `append-questions.mjs:48` | A line break in a question sentence moves the later references of the same batch | Refuse the line break |
| J9 | `domain/scripts/claims-without-question.ts:40` | With `--drafts`, a wrong file name or two drafts for one position give a false pass. The next command refuses both | Test the file and the positions |
| L1 | `domain/scripts/question-findings.mjs:35` | A message with a line break is cut, and its acceptance is lost. The defect is older | Print each message on one line |
| L2 | `question-findings.mjs:51` | A problem with no file name is dropped when another one has a name. The raw output still shows it | Add a finding for each such line |
| L4 | `domain/scripts/question-coverage/flags.mjs:19` | "In a trial 40 developers" gives no flag | Refuse the label after "a" |
| L5 | `domain/scripts/question-coverage.mjs:53` | A syntax error in another file of the folder stops a run on one file | Compare the file names only |

## Gaps in the tests

The code is correct in each case. The test passes also when the code is wrong.

| Id | Place | What no test shows | Smallest correction |
|---|---|---|---|
| A4 | `server/tests/session-codec.test.js` | That an old sitting continues on the mix. The test passes when it goes back to the climb | Use 0.99 as the random value, and expect `hard` |
| A5 | `domain/tests/tiered-questioner.test.ts:542` | That the draw ignores a stored tier. The guard has no effect on a player | Delete the guard, or test it directly |
| A6 | `server/tests/` | That a drafted topic gets the mix through the app. QUIZ-1350 asks for this test. Some server files and the end-to-end tests did not run with the changed code | One route test |
| B1 | `frontend/test/quizzes/ranked-game-over.test.ts:43` | The title limits of 19 of the 22 edited quizzes. "Staff Platform Engineer" also passes for "Platform Engineer" | One table of limits for all |
| B2 | `question-review.test.ts`, `boss-fight.test.ts` | That the review screen and the boss fight show a block | One block in each test |
| B3 | `domain/tests/question-intent.test.ts` | The order of the tiers in `TIER_FILES` for nine banks | Literal cases for the junior and staff files |
| H6 | `domain/tests/guessing/careful.test.mjs:45` | That the seed changes the sample | Compare the questions without the label order |

## Claims that were refuted

- **A2:** a page load breaks the mix of 2, 5 and 3. The page starts a new sitting on a load, so the case does not occur. Two comments in the code say that it does.
- **A3:** a deploy loses an open sitting whose question changed. The codec documents this, and the backlog accepts it in E11.
- **D6:** a count in `regression-set.md` is wrong. The table records the first run, and it is right for that run.
- **D8:** `transfer-report.md` is wrong on the source of the wrong answers. The sentence is true.
- **G2:** a length can fail a command. The flag is for a missing setup, and three pages and two tests hold it.
- **G3:** `stem-stats.mjs` holds its own numbers. The criterion is only for the scripts that read `word-budgets.json`.
- **M2:** `junior-e106.md` claims too much on the difficulty. The ticket asks for Beginner or Intermediate, and 64 of 100 are there.

## What this review did not do

- Seventeen of the 21 parts were longer than the 150 lines that the skill recommends. Reviewers miss more in a long part.
- One refuter took several claims of one subject. The skill asks for one refuter for each claim.
- No agent read these paths: `domain/src/*-questions` (the skill `keying-a-bank-to-its-ledger` owns the keys), the stored
  reviews, `docs/backlog`, `docs/research`, `server/src/domain/dist`, `server/public`, `domain/src/generated` and the lockfiles.
- No person judged the 200 new questions, and this review did not judge them either.
- Not confirmed: the token and agent counts of the two reports, and the 10 corrected explanations of the mid report.
