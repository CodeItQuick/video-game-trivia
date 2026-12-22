# Adversarial review of E94, Automated Question Quality Analysis

Reviewed on 2026-12-22: QUIZ-1214 to QUIZ-1220 of E94, and QUIZ-1225, QUIZ-1226 and
QUIZ-1235, which were built at the same time. The range is `1ac1b51f..9416e5ff` on the
branch `2026-12-22`. Ten fresh agents looked for defects, each in one part. Five other
fresh agents then tried to refute the findings.

The hunters reported 49 findings. The refuters disproved three. 46 stand, and there is no
blocker. The table shows the severity after the refutation: three are major. "Open" means
that QUIZ-1279 holds the finding.

## Findings that stand

| Id | Severity | Finding | Result |
|---|---|---|---|
| N7 | major | "A few hours" or "Dozens" beside numbers got no review from QQ004 | Corrected (`ce383fa4`) |
| V1 | major | A wrong answer that shared only a common word, such as "team", silenced QQ009. This hid 174 questions, and 18 of 20 read were true | Corrected (`978f153a`) |
| S1 | major | The authoring skill called the explanation optional, and rule QQ031 fails a new question without one | Corrected (`eb3aa66b`) |
| N1, N2 | minor | "$5 to 10 million" and "900,000 to 1 million" got a wrong scale, which gave false Errors | Corrected (`ce383fa4`) |
| N4 | minor | "50 percent at most" and "or greater" were not read as limits | Corrected (`ce383fa4`) |
| N5 | minor | One ratio turned off the check of ranges that have a unit | Corrected (`ce383fa4`) |
| N9 | minor | No test read the LiveBench fixture | Test added (`ef696bc4`) |
| N10 | minor | The word "range" in a question turned off QQ002. One true overlap was hidden | Corrected (`ce383fa4`) |
| N11 | minor | Each digit in the setup counted as the number for chance | Corrected (`ce383fa4`) |
| N3 | minor | "An hour" is not read as a number | Open |
| N6 | minor | Mixed units are missed when words stand beside the number | Open |
| N8 | minor | 13 to 15 mutants of the numeric rules survived | Tests added in part. The rest is open |
| L1 | minor | "SLO report" counts as a definition of the acronym | Open |
| L2 | minor | No test failed when one of 12 patterns of the readability rules was removed | Tests added (`6be9d881`) |
| L3 | minor | One negative in each of two clauses counts as a double negative in 4 of 27 issues | Open |
| L4 | minor | "Never fails to" and "not unimportant" were missed | Corrected (`6be9d881`) |
| L5 | minor | ", a page wakes" counts as a definition | Open |
| L6 | minor | A block of code joins the sentences before and after it | Open |
| L7 | minor | The title of QQ017 said "it is not a clause", and the rule does not test that | Title corrected. QUIZ-1219 records the narrower rule |
| L8, L9, L10 | minor | The budget report counted an exception, `O(n)` counted as a parenthesis, and QQ016 chose the format without the code | Corrected (`6be9d881`) |
| V2 | minor | "Can" after a noun is not read as a qualifier. About 40 real cases | Open |
| V4 | minor | No test read the fixtures "Model stability" and "Privacy policies" | Test added (`ef696bc4`) |
| C1 | minor | An everyday word in the setup, such as "code review", silenced QQ011 and QQ020 | Corrected (`f34d09f3`) |
| C2 | minor | "2026 studies" got no QQ011 | Corrected (`f34d09f3`) |
| C3 | minor | Each word with a capital counts as the name of a benchmark in QQ012 | Open |
| C5 | minor | A comment gave a search that finds 1 question of 221 | Corrected (`f34d09f3`) |
| E1 | minor | `--since` ignored a change of only the explanation or the format | Corrected (`53cb6ff4`) |
| E2 | minor | Two targets that hold one question counted it two times | Corrected (`53cb6ff4`) |
| E3 | minor | QQ025 missed "See above", "A, B and C" and similar answers | Corrected (`ef696bc4`) |
| E4 | minor | No test had a value at the 25% limit of QQ008, or an accepted question in the command | The first test is added. The second is open |
| B2, B4 | minor | The reader uses only the first of two lists in a file, and it changes import lines inside a template literal. No bank has either | Open |
| B3 | minor | `answer-length-stats` on a folder printed no file name | Corrected (`a478b754`) |
| S2 | minor | One wrong answer of a worked example denied a fact of its setup | Corrected (`eb3aa66b`) |
| S3 | minor | A comment said that a new assessment type goes in one place only | Corrected (`eb3aa66b`). Five tests still hold the number 18 |
| S4 | minor | The steps of the review skill did not name the evidence review and the explanation review | Corrected (`eb3aa66b`) |
| S5 | minor | The README of the rules did not list QQ030 | Corrected (`53cb6ff4`) |
| S6 | minor | `--only` with no positions selected the whole bank | Corrected (`a478b754`) |
| K1 | minor | QQ029 accepted a folklore claim that has a source. 358 rows have one | Corrected (`15af2b56`) |
| K2 | minor | `explanation-input` accepted the results of an earlier blind review, and then showed the key | Corrected (`9408e704`) |
| K3 | minor | The approval of an explanation stays when the evidence claims change | Open |
| K4 | minor | A damaged `explanation-results.json` stopped each build and did not name the file | Corrected (`9408e704`) |
| K5 | minor | `explanation-input.ts` had no test | Test added (`9408e704`) |

## Findings that were refuted

| Id | Finding | Reason |
|---|---|---|
| B1 | A bank in which each question lost its key passes as a survey | The TypeScript build fails, and the command reports the file |
| V3 | QQ009 finds a different term only in the key and only at the end | QUIZ-1218 records this limit. An odd wrong answer does not show the key, and most of the 390 cases are false |
| C4 | QQ022 nominates questions that take their options from the setup | The severity is Review, and QUIZ-1220 records 20 of 30 true |

## Limits

- The hunters and the refuters use the same model as the author.
- The author made the corrections, and no fresh agent reviewed them.
- The mutation tool did not run after the corrections.
- The corrections of QQ011 and QQ020 add 113 nominations. The refuter read a sample of
  the cases before the correction, and nobody read the final list.
