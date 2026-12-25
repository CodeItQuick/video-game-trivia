# Adversarial review of E105

Reviewed on 2026-12-25: QUIZ-1324 to QUIZ-1334, on the branch `quiz-1333-senior`. The range is
`e309f0e0..360ff3b0`, 64 commits. Nineteen fresh agents looked for defects, each in one part. Eight
other fresh agents then tried to refute 35 claims.

The hunters reported 79 findings, and some of them name one defect two times. All major findings and
the most relevant minor ones went to a refuter. Three claims were refuted. 32 stand, B2 and F3 only
in part. There is no blocker, and three findings are major. "Open" means that QUIZ-1351 holds the finding.

The checks on that commit: domain tests 2222 of 2222, server 673 of 673, frontend 1692 of 1692, the
build passes and the linter gives 0 errors. `npm run e2e` did not run, because port 3000 was in use.

## Findings that stand

| Id | Severity | Place | Finding | Smallest correction | Result |
|---|---|---|---|---|---|
| D1 | major | `domain/src/transfer-metrics.ts:189` | The transfer report calls a different problem a `cosmetic-duplicate`. Each of the 100 scenario ids holds four different questions, one in each tier. For a player who answers all 400, the report leaves out 300 | Give `cosmetic-duplicate` only to other words of the same key | Corrected in `61c9b039` |
| H1 | major | `domain/scripts/question-findings.mjs:27` | The repair that QQ035 prints prepares the wrong questions. After an edit of devops `staff.ts` #60 it prepared #1 to #10 | Add `--changed --again` to the command | Corrected in `70dc425d` |
| G1 | major | `.claude/skills/sharpening-quiz-questions/scripts/short-form-stats.mjs:119` | Two answers with the same words in another order count as the same answer. The script exits 1 on the Vibe Coding bank, and 16 of its 17 flags are this case. The defect is older than E105 | Give a warning when only the order differs | Corrected in `1521ed79` |
| A1 | minor | `docs/question-quality/commands.md` | The row of QQ034 promises more than the code does: a change of the setup alone does not make a mapping old | Correct the row | Corrected in `101c6e16` |
| A2 | minor | `docs/question-quality/coverage.md` | "Changed after the mapping" leaves out a change of the setup alone, and the page does not say so | Correct the text | Corrected in `101c6e16` |
| B1 | minor | `domain/scripts/transfer-cases/compare.mjs:50` | A `keep` with a blocker finding counts as a correct pass | Refuse it in `reviewProblems` | Corrected in `97ed6f1e` |
| B2 | minor | `domain/scripts/transfer-cases/compare.mjs:52` | A known miss also excuses a `keep` with a wrong answer | Test for the key too | Corrected in `0f4b6221` |
| B3 | minor | `domain/tests/transfer-cases.test.mjs:197` | Four mutants of the exit code pass the tests | One test for each condition | Corrected in `17c10248` |
| C1 | minor | `docs/question-quality/vibe-coding-coverage-baseline.json` | The baseline holds the old bank, so the documented `--check` exits 1. `coverage.md` says that 399 questions have no mapping, and the number is 0 | Save it again, and correct the page | Corrected in `47fb57c9` |
| C2 | minor | `domain/scripts/question-coverage/coverage.mjs:58` | A run on one file lists scenarios that another file covers. The present data does not show it | Print the list for a whole bank only | Corrected in `8732d3e0` |
| C4 | minor | `domain/scripts/question-coverage/flags.mjs:19` | "Trial 1" and "free trial" count as a study. Three false flags in the bank | Add `trial` to the labels | Corrected in `a3e4015f` |
| D3 | minor | `domain/src/transfer-metrics.ts:272` | The shares of the wrong answers have no count | Add the count | Corrected in `28c1ec4f` |
| D4 | minor | `docs/question-quality/transfer-report.md` | The page says "displays" where the code counts exposures | Correct the word | Corrected in `28c1ec4f` |
| D5 | minor | `domain/src/transfer-metrics.ts:260` | The answers are not sorted by time, so an old wrong answer can hide the present one. No shipped key has two versions | Sort them | Corrected in `7ab9b864` |
| E1 | minor | `.claude/skills/converting-a-bank-to-categories/scripts/append-questions.mjs` | The script drops `intent` and `format`, and it fails for a question with no claim | Write both fields, and permit an empty claim list | Corrected in `3d0c2120` |
| E2 | minor | `.claude/skills/designing-learning-objectives/SKILL.md` | The skill asks for 10 to 15 objectives with two situations. `remediation.md` asks for 20 with five | Name both sizes in the skill | Corrected in `a34e1e0e` |
| E3 | minor | `docs/question-quality/workflow.md`, last rule | It permits a `limits` claim behind a key. The keying skill and the README of the objectives forbid it. Four pilot questions do it: `mid.ts` #56 and #71, `staff.ts` #56 and #71 | The user picks the rule | The user forbids it. Corrected in `215f45ef`. QUIZ-1347 and QUIZ-1349 own the four questions |
| E4 | minor | `docs/question-quality/vibe-coding-pilot.md:66` | The page misses `junior.ts` #57 as the sixth giveaway flag, and `mid.ts` #54 as the fourth wrong type. QUIZ-1335 misses `mid.ts` #54 too | Add them | Corrected in `df737ca2`. The ticket QUIZ-1335 still misses `mid.ts` #54 |
| E5 | minor | `docs/question-quality/rubric.md` | The Excellent example of clarity hides a measured result, which the same page blocks | Replace the example | Corrected in `21e72738` |
| F1 | minor | `domain/scripts/checks/explanation-check.ts:45` | A new question can pass with an approval of `explanation-brief-1`. No question does | Keep the version for a changed question | Corrected in `b3aa626d` |
| F2 | minor | `.claude/skills/reviewing-question-clarity/scripts/verdict-reviews.mjs` | An explanation with an invented cause is blocked, and `verdicts.json` still says `keep`. QQ031 stops the question | Add the check to the verdict | Corrected in `1843363b` |
| F3 | minor | `.claude/skills/reviewing-question-clarity/references/reviewer-brief.md:223` | The brief does not name the exact conditions of the schema for `guess` | Name them | Corrected in `21e72738` |
| F5 | minor | `domain/scripts/question-reviews/gate.mjs:35` | The repair for an approval of an older brief prepares nothing | Corrected by H1 | Corrected in `70dc425d` |
| F6 | minor | `domain/scripts/check-reviews.mjs:53` | A question that moves to another file of the bank fails with no edit | Compare the keys of the whole bank | Corrected in `6fa8e45d` |
| G2 | minor | `docs/question-quality/workflow.md`, `drafting-a-puzzle.md:139` | They say that the gates fail a question with no setup. 69 of the 400 questions pass both gates when the setup is removed | Correct the text | Corrected in `0928c1ca` |
| G3 | minor | `docs/question-quality/commands.md:182` | It says that five scripts flag most banks. None of them does now | Correct the sentence | Corrected in `101c6e16` |
| G4 | minor | `frontend/test/features/lessons/lesson-page.test.ts:759` | "Sends no result" checks one address only. The present code sends nothing | Check each POST | Corrected in `51f65db9` |
| H2 | minor | `domain/scripts/question-findings.mjs:31` | A broken mapping gives exit 1 with no rule id and no repair. QUIZ-1332 asks for both | Give these failures a rule | Corrected in `4ee4a3c3` |
| H3 | minor | `domain/tests/question-commands/questions-command.test.mjs:59` | The gate for changed questions can go away, and each test stays green | Test `check` with a ref | Corrected in `bbe8e259` |
| H4 | minor | `domain/scripts/question-reviews/gate.mjs` | A rejection by an old brief asks for a rewrite and not for a new review | Test the version before the status | Corrected in `4d704bcc` |
| H5 | minor | `domain/tests/question-commands/check-reviews-command.test.mjs` | No test covers a new objective or a new claim with the same words | Add both | Corrected in `4673f6f7` |
| H6 | minor | `domain/scripts/question-coverage/flags.mjs:66` | One question in each tier counts as a repeat, which is 100 of the 115 flags | Count inside one tier | Corrected in `c1267ae4` |

## Findings that were refuted

| Id | Finding | Reason |
|---|---|---|
| C3 | A mapped key with a wrong file name is left out of a list | `validate-objectives.mjs` reports the same entry |
| D2 | An answer after an incompatible revision counts as a repeat | `transfer-report.md` says so on purpose, and the incompatible answer itself is excluded |
| F4 | The objectives check accepts a stale version | QQ034 and the coverage report catch it, and QUIZ-1324 does not ask for this check |

## Minor findings that no refuter tested

One reviewer reported each of these. QUIZ-1351 looked at them on 2026-12-25. "Read" means that the code or the text shows
the finding, and that no run proved it.

| Place | Finding | Result |
|---|---|---|
| `validate-objectives.mjs` | It accepts a lesson whose claim is not evidence of the objective | Corrected in `0cf4e007` |
| `validate-objectives.mjs` | One unreadable file hides the problems of the others | Corrected in `0cf4e007` |
| `validate-objectives.mjs` | It holds a second copy of `asQuestion` | Corrected in `0cf4e007` |
| `validate-objectives.mjs` | Its tests run in no npm script and in no CI job, and few of them cover a missing field | Read. Open |
| `verdict-reviews.mjs` | An old comparison of the objectives still approves a question | Read. Open, because a correction can end approvals |
| `verdict-reviews.mjs` | A confirmed giveaway of the objective review leaves no trace | Read. Open, because six kept questions of the pilot have this flag |
| `verdict-reviews.mjs` | A serious `guess-resistance` finding alone gives `keep` | Read. Open, because it changes the rule of a verdict |
| `verdict-reviews.mjs` | One reason says "both reviews" when only one found the defect | Not reproduced. Open |
| `review-schema.mjs` | A style giveaway takes the fix of an unrelated finding | Read. Open. It takes the first serious `guess-resistance` finding |
| Objective brief | It excuses a hidden study result when the objective asks for it | Read. Open, because a new brief needs new reviews |
| Author brief | One rule shows an explanation that the explanation brief fails | Not reproduced. Open |
| `author-brief.md` | It permits an empty claim list for `evidence-interpretation`, which QQ029 fails | Dropped. QQ029 accepts it since `abce02b7` |
| `transfer-cases` | Two flags together are ignored with no message | Read. Open. `--stored --json` prints text |
| `transfer-cases` | The blind input shows that it is a test, and it names the file of the keys | Read. Open, because a new input needs a new stored run |
| `transfer-report.mjs` | A row that is in the history file two times counts as a repeat | Corrected in `c64a7bce` |
| `question-coverage.mjs` | Two questions that differ only in the setup get one key | Dropped. ADR 0006 keeps the setup out of the key on purpose |
| `question-coverage.mjs` | "In a 2026 test" does not count as a source | Reproduced. Open. The word `test` adds three flags, and nobody read them |
| Test gaps | The last of three meetings, and the refusal of two objectives | Corrected in `2ce7a93b` |
| Test gaps | The finding statuses of the coverage report, the version of the brief alone, a mapped question that passes, and a blocked recall question | Not reproduced. Open |
| `designing-learning-objectives` | Two statements in "Two examples to copy" do not agree with the catalogue | One was wrong, the number of situations. Corrected in `0cf4e007` |
| `evidence-based-practice-questions` | Step 6 keeps the old rule for the explanation | Dropped. `dd31cca2` replaced the rule |

## Limits

- The hunters and the refuters use the same model as the author.
- Several parts were larger than the 150 lines of the skill. The largest part of code had 429 lines, and the documents had 1,513.
- Not reviewed here: the 400 questions, which have their own reviews in `docs/question-quality/reviews`, the lessons, the ledgers, the backlog, the compiled output, the JSON of the catalogue, and the evals and the examples of `sharpening-quiz-questions`.
- Two claims of the epic stay unverified: the eval `catches-a-removed-fact` never ran, and `transfer-report.mjs --database` never ran.
