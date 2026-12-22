# Adversarial review of the last tickets of E89, E90, E93, E94 and E95

Reviewed on 2026-12-22: QUIZ-1255 to QUIZ-1261, QUIZ-1263, QUIZ-1272, QUIZ-1273, QUIZ-1275,
QUIZ-1278 and QUIZ-1279. The range is `bc43e134..8715f5f6` on the branch `2026-12-22-3-34-pm`.
Six fresh agents looked for defects, each in one part. Six other fresh agents then tried to
refute the findings.

The hunters reported 37 findings. The refuters disproved four. 33 stand, and there is no blocker.
The table shows the severity after the refutation: one is major. No present question, skill or
recorded exception had a wrong result, except the two questions in Q2 and Q7. The corrections are in
`3df23fcc`. "Open" means that QUIZ-1283 holds the finding.

## Findings that stand

| Id | Severity | Finding | Result |
|---|---|---|---|
| Q1 | major | QQ032 was silent on "Option b" when the question held "adoption be". It missed two real cases before QUIZ-1278 corrected their text | Corrected |
| Q2 | minor | "Can only", "can never" and "can not" counted as qualifiers. One true warning of QQ005 was gone | Corrected |
| Q3 | minor | ", a page wakes you, and" still counted as a definition of an acronym | Corrected |
| Q4 | minor | "In JavaScript, a benchmark" still counted as the name of the benchmark | Corrected |
| Q5 | minor | QQ032 misses "The correct answer is c" and five similar forms | Open |
| Q6 | minor | QQ032 flagged a list with "(a)" and "(b)" | Corrected |
| Q7 | minor | "Within an hour" and "no more than an hour" were not read as one hour, and "a point of contact" was read as one point | Corrected |
| B1 | minor | An exception for `junior.ts` excused the same question in each bank | Corrected. The entry must name its bank folder |
| B2 | minor | A question or an answer with no text passed the gates | Corrected |
| B3 | minor | A setup of spaces hid the flag of QUIZ-1260 | Corrected |
| B4 | minor | A second budget file with no `maxWithNoSetup` turns the check off | Open |
| B5 | minor | An exception did not match when the command ran inside the bank folder | Corrected |
| B6, D3 | minor | An error for an unreadable question did not name its position in two cases | Corrected |
| B7 | minor | No test covered an exception with no file or no question | Tests added |
| R1 | minor | A second reveal of old reviews gave them the date of today, so an old verdict counted as the newest | Corrected |
| R2 | minor | The last paragraph of the reviewer brief and the schema differ on `resolvedBy` | Open |
| R3 | minor | The output did not tell if the text removes another reading | Corrected |
| D1 | minor | One good list hid a second list that the reader could not read | Corrected |
| D2 | minor | An import below another statement is an error, and nothing said so | Comment added |
| D4 | minor | A setup with `exported.total = 1` was rejected with a false reason | Corrected |
| D5, D6, D7 | minor | Five sentences in the documents and comments did not agree with the code | Corrected |
| S1 | minor | A damaged list in the frontmatter took seconds to read | Corrected |
| S2 | minor | A missing skill with two words passed after "Skill" and "skills" | Corrected |
| S3 | minor | The slots `d` and `f` passed after a key such as `question`, an escaped quote or a backtick | Corrected |
| S4 | minor | A missing file directly under a skill name passed | Corrected |
| S5 | minor | Six forms of valid YAML give a false problem | Open |
| S6 | minor | A value that is only `-` or `?` passed | Corrected |
| S8 | minor | Seven mutants of the skill check pass its tests | Open |
| C2 | minor | `--since main` does not see a rationale that the same branch wrote and then left behind | The document asks for a second run with `--since HEAD` |
| C4 | minor | One added space made an old rationale count as new | Corrected |

## Findings that were refuted

| Id | Finding | Reason |
|---|---|---|
| S7 | `./gradlew` gives a false problem | QUIZ-1256 asks for a problem for each missing file under `./` |
| C1 | A question that already has an `id` can keep an old rationale after a rewrite | A kept `id` declares a cosmetic edit. ADR 0006 names this risk and gives it to the review |
| C3 | An inserted question moves the comparison | The project does not permit an insert |
| C5 | A typing correction beside a change of the setup has no correct way to pass | The author writes the rationale again |

## Limits

- The hunters and the refuters use the same model as the author.
- The author made the corrections, and no fresh agent reviewed them.
- The questions of QUIZ-1277 and the explanations of QUIZ-1278 were outside this review. Each has
  its own reviews in `docs/question-quality/reviews/`.
- The mutation tool did not run.
