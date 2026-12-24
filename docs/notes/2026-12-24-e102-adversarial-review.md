# Adversarial review of E102 and QUIZ-1248

Reviewed on 2026-12-24: QUIZ-1239 to QUIZ-1242, and QUIZ-1248 of E103. The range is
`e7ac3d48..18a278a7` on the branch `question-pipeline-tickets`. Seven fresh agents looked for defects,
each in one part. Four of the parts had more than 150 lines. Five other fresh agents then tried to refute the
findings, one agent for each group of files and not one for each finding.

31 different findings went to the refuters. They disproved two, and a part of E3. 29 stand, and there is no
blocker. The corrections are in `2cfda9af`.

Disproved: a survey bank gives exit code 2 (`workflow.md` documents it), and a ledger edit does not
start the measure of the rules in the build (the domain tests run that measure).

| Id | Severity | Finding | Result |
|---|---|---|---|
| A1 | major | An empty `--base` passed the evidence check with no ledger checked | Corrected |
| A2 | major | The evidence check passed for a target with no ledger, such as `rookie.ts#3` | Corrected |
| A4 | minor | `--changed` with a named skill checked a skill that did not change | Corrected |
| A5 | minor | The document did not say that `check-questions.ts` always reads all banks | Corrected |
| A6 | minor | The evidence command hid the warnings of a ledger | Corrected |
| A7 | minor | A test read the names of the npm commands and not their values | Corrected |
| B1 | major | An approval stayed when the claim left the ledger or lost its sources | Corrected |
| B2 | major | An approval stayed when the objective or the type changed | Corrected |
| B3 | major | A new version of the brief ends an approval that has no stored verdict | Corrected. An approval needs `verdicts.json` |
| B4 | minor | A corrected explanation or claim kept the status `revision` | Corrected |
| B5 | minor | A prepared question got the reason "its words changed" | Corrected |
| C1 | major | A question with an accepted Error got no review | Corrected, with no test of its own |
| C2 | major | The command named the wrong position after an earlier question went away | Corrected |
| C3 | minor | The default output did not name the questions that need a second review | Corrected |
| C4 | minor | The command continued a folder of an older brief | Corrected |
| C5 | minor | A stop between two writes left a folder with no key | Corrected |
| C6 | minor | The document was wrong about the output of `--status` | Corrected |
| D1 | major | The report did not name a removed bank | Corrected. A temporary edit of the baseline proved it |
| D2 | minor | The strongest guess was not the one of `guess-keys.mjs` in 6 banks | Corrected |
| D3 | minor | The report hid the error of a script that crashed | Corrected, with no test of its own |
| D4 | minor | One file target stopped the comparison of a whole bank | Corrected |
| D5 | minor | One function was in two scripts | Corrected |
| D6 | major | `measure-rules.mjs` with a target did not report a removed rule | Corrected. A temporary edit of the baseline proved it |
| D7 | minor | `--save` with a target replaced the baseline of all rules | Corrected |
| D8 | minor | The guess report printed `NaN%` when no question changed | Corrected |
| D9 | minor | `measure-rules.mjs` ran a script that is no rule | Corrected |
| D10 | minor | The skill check refused a relative `SKILL.md` | Corrected |
| E1 | major | The build did not show the problems of QQ027, QQ028 and QQ031 | The build prints them, and does not fail. The user decides if it must fail |
| E3 | minor | A renamed bank folder made each old defect new | Corrected |
