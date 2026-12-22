# Adversarial review of E93, Improve Distractor Quality

Reviewed on 2026-12-22: QUIZ-1212 (`8b098071`) and QUIZ-1213 (`78563723`), on the branch
`2026-12-22`. Four fresh agents looked for defects, each in one part: the check code, the
tests, the rules and the evaluation case. Two other fresh agents then tried to refute
the findings.

The hunters reported 15 findings. The refuters disproved two. Thirteen stand, some only in
part. There is no blocker. The table shows the severity after the refutation. The hunters
called R2, E2 and E3 major, and the proof of the refuters supports only a minor effect.

## Findings that stand

| Id | Severity | Finding | Result |
|---|---|---|---|
| R1 | major | Rule 9 asks for a `:distractor` reference in the ledger and does not name `npm run generate:citations`, so the build fails. The Scope section also said that the skill does not touch the ledgers | Corrected |
| R2 | minor | The process step asked for a rationale only for a changed wrong answer. Rule QQ028 needs all three. Stands in part, because rule 9 asks for all three | Corrected |
| R3 | major | The header of `distractor-rules.md` gave the rules on form the rank of requirement 6. They are requirement 7 of `precedence.md` | Corrected |
| R4 | minor | The valid example of rule 9 held one entry of three, and the intent example had no `distractors` field | Corrected |
| R5 | minor | A comment in `option-parallelism.mjs` still described the category errors | Corrected |
| C1 | minor | A changed wrong answer that keeps its old rationale passes QQ028 | Rule 9 now asks for a new entry. The check is QUIZ-1275 |
| T1 | minor | No test had a rationale with no source field at all. A mutant survived | Test added, and the mutant fails it |
| T2 | minor | No test had a changed question with an intent and no `distractors` field. A mutant survived | Test added, and the mutant fails it |
| E1 | major | No grader checked that the setup and the question stay | Corrected |
| E2 | minor | Questions 1 and 3 of the case matched examples in the skill. No run copied those answers | New scenarios |
| E3 | minor | `case.yaml` and grader 08 disagreed on the documented belief. Stands in part | The two agree, and the prompt names the ledger beliefs |
| E5 | minor | A code comment passed the grader for the rationale | Corrected |
| E6 | minor | Four answers with different grammar passed the grader for detail | Corrected |

## Findings that were refuted

| Id | Finding | Reason |
|---|---|---|
| R6 | The last Common Mistake asks for clearly wrong answers, against rule 2 | The full sentence is about an answer that is also true. Rule 2 asks for the same |
| E4 | Grader 03 passes a software term from another subject | Grader 02 fails such an answer, and it did so in two runs |

## Limits

- The refuters and the hunters use the same model as the author.
- T1 and T2 did not go to a refuter. The author reproduced both with a mutant.
- No bank holds a rationale yet, so no real question tested QQ028.
