# The junior file of E106, `vibe-coding-questions/junior.ts`

QUIZ-1362 rewrote all 100 questions of this file on 2026-12-25, with the method of [the pilot](mid-pilot-e106.md). The aim was less
text to read, more software knowledge to apply, and a difficulty that fits the first tier. This page compares both versions.

## The result

The new version meets each aim of the ticket. Two limits stay:

1. **No developer read it.** Agents wrote and reviewed each question. QUIZ-1348 lets developers judge.
2. **36 of 100 questions are above Intermediate for the blind reviewers.** The old version had 29. Most of the 36 ask for the cause of
   a problem, and the brief calls that Advanced also when the player needs only one basic fact.

## What changed

| Measure | Old | New | Target |
|---|---|---|---|
| Mean words of the setup, the question and the answers | 105.7 | 65.7 | 60 to 85 |
| Mean words of the setup | 52.5 | 29.2 | 25 to 40 |
| Mean words of an answer | 10.2 | 6.5 | 5 to 10 |
| Questions over 100 words | 72 | 0 | A reason for each |
| Setups over 60 words | 6 | 0 | A reason for each |
| Words of code, logs and tables | 0 | 678 | None |
| Reading grade, with no technical terms | 3.6 | 4.3 | 8 to 10 |
| Questions with a claim | 34 | 29 | None |

The count of words leaves out the code. The reading grade stays below its target.

## What blind reviewers said

Each version had one fresh review of each question, with the same brief (`reviewer-brief-9`). A reviewer did not see the key.

| Measure | Old | New |
|---|---|---|
| The reviewer chose the key | 100 | 100 |
| Verdict `keep` | 85 | 100 |
| Low reading effort | 68 | 91 |
| A reader with no software knowledge finds the answer | 96 | 14 |
| Difficulty: Beginner, Intermediate, Advanced, Expert | 12, 59, 25, 4 | 4, 60, 34, 2 |

**The limit of this table.** The old version got one review and no correction. The new questions got corrections until they passed.
In their first review, 95 of 100 got `keep`, and a reader with no software knowledge found 13 answers.

## The blind comparison of each pair

Five fresh agents read 20 pairs each. The order in a pair was random, and nobody told them that one version was new.

| Question to the reviewer | New | Same | Old |
|---|---|---|---|
| Which one needs deeper technical reasoning? | 95 | 4 | 1 |
| Which one does a player understand faster? | 82 | 5 | 13 |
| Which one has the more exact task and answer? | 81 | 10 | 9 |
| Which one has the more tempting wrong answers? | 80 | 4 | 16 |

- The old question was clearer in 14, 34, 39, 46, 49, 50, 57, 60 and 72. Read these nine first when developers judge the file.
- The versions look different, because only the new one has code. So a reviewer can guess that they come from two authors.
- One agent judged each pair, so one result for one pair proves little.

## Software knowledge

- 97 questions state that they need software knowledge. The target is 70 or more. The other three are 71, 85 and 90, and each one has
  a written reason in `depthException`. Their studies measure an amount and no technical fact.
- The blind reviewer says that an outsider finds the answer in 14 questions, and the pair reviewer in 12. Both name 1, 4, 68, 71, 83, 85,
  90 and 96.

## Guesses

| Strategy | Old | New |
|---|---|---|
| Always the longest answer | 16.3% | 18.2% |
| Always the shortest answer | 28.6% | 23.2% |
| Always the answer with the most technical terms | 26.6% | 33.0% |

Chance is 25%. The last row is not proven: its interval is 20.4% to 48.5%.

## What it cost

| Work | Runs | Tokens |
|---|---|---|
| Authors, first and later drafts | 23 | 4.4 million |
| Blind reviews, old and new | 21 | 1.4 million |
| Explanation and objective reviews | 18 | 1.2 million |
| Evidence reviews | 7 | 0.4 million |
| Comparison of the pairs | 5 | 0.3 million |
| **Total** | **74** | **7.7 million** |

That is about 77,000 tokens for each question, against 74,000 in the pilot. The app counts the whole context of an author again each
time the author continues, so the first row is too high. The ten authors held 2.0 million tokens at the end. The work of the main
session is not in this count.

## What failed on the way

- **The evidence review failed 12 of 31 first drafts.** A software fact decided the key, and the study did not. The rule for depth caused
  this: it asks for a hidden software fact, and a claim is about people. Two questions lost their claim, 16 and 63. The others now ask what
  the study shows, and the software fact is mostly in the wrong answers.
- **Eight first drafts repeated the software fact of another question.** The authors worked at the same time and did not see the other
  drafts. They wrote new ones before the first review.
- 13 of 100 questions got a second draft after a review. 50 and 68 got a third one.
- Two times, a lesson lost its fifth question: first because the list for the authors left out `vibe_coding-40`, and then because question 50
  dropped its claim. `claims-without-question` found both before the tests. In the pilot, only the tests found this defect.
- The rules for the authors named code languages that the app does not know, such as `js`. All drafts are corrected (QUIZ-1356).
- 11 of 100 explanations needed a correction. Most of them gave the general rule before the fact of the scene. Two said more than their
  study.

## What is not known

- No player answered a new question.
- `senior.ts` and `staff.ts` have the old style. QUIZ-1349 decides on them.

## Three pairs

| Position | Old question | New question |
|---|---|---|
| 45 | Ten phone calls in an evening, and a choice of how many members get the page | A feature flag. The player must know what `user.id % 100 === 0` selects |
| 66 | An AI proposes a sales chart for a start page in a bakery | A function that reads `parts[1][0]`. The player must find the name that has no second part |
| 82 | A calendar that reacts only to mouse clicks. The setup says the answer | A listener for `mousedown`. The player must know that `click` also comes from the keyboard |
