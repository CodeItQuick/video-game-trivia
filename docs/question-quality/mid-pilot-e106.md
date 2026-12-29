# The pilot of E106 on `vibe-coding-questions/mid.ts`

QUIZ-1347 rewrote all 100 questions of this file on 2026-12-25. The aim was less text to read and more technical knowledge to
apply. This page compares both versions. The old version is the one that E105 wrote in [the first pilot](vibe-coding-pilot.md).

## The recommendation: revise the brief, let developers judge, then expand

The new version is better on each aim of the epic, so do not stop. Do these three things before another file:

1. **Let developers judge this file first (QUIZ-1348).** Only agents read it until now.
2. **Decide how difficult the tier `mid` must be.** Blind reviewers now put 57 of 100 questions above Intermediate. The old version
   had 40. This is the main cost of the added depth.
3. **Start with the new test in the author brief** (deleted on 2026-12-29). The first drafts were short, and 53 of 100 still needed no software
   knowledge. A second draft corrected that. The rule of the second draft was then in the brief.

## What changed

| Measure | Old | New | Target |
|---|---|---|---|
| Mean words of the setup, the question and the answers | 124.2 | 72.4 | 81 or fewer |
| Mean words of the setup | 67 | 33.2 | 25 to 40 |
| Mean words of an answer | 11 | 7.3 | 5 to 10 |
| Questions over 100 words | 96 | 0 | A reason for each |
| Setups over 60 words | 65 | 0 | A reason for each |
| Words of code, logs and tables | 0 | 848 | None |
| Reading grade, with no technical terms | 3.9 | 5.0 | 8 to 10 |
| Questions with a claim | 35 | 31 | None |

The count of words leaves out the code. The reading grade is still below its target.

## What blind reviewers said

Each version had one fresh reviewer for each question, with the same brief (`reviewer-brief-9`). A reviewer did not see the key.

| Measure | Old | New |
|---|---|---|
| The reviewer chose the key | 100 | 100 |
| Verdict `keep` | 94 | 100 |
| Low reading effort | 38 | 64 |
| A reader with no software knowledge finds the answer | 97 | 22 |
| Difficulty: Beginner, Intermediate, Advanced, Expert | 2, 58, 36, 4 | 2, 41, 51, 6 |

**The limit of this table.** The old version got one review and no correction. The new questions got corrections until they passed.
On the first drafts, 97 of 100 got `keep`, and a reader with no software knowledge found 53 answers.

## The blind comparison of each pair

Five fresh agents read 20 pairs each. The order in a pair was random, and nobody told them that one version was new.

| Question to the reviewer | New | Same | Old |
|---|---|---|---|
| Which one needs deeper technical reasoning? | 90 | 10 | 0 |
| Which one does a player understand faster? | 81 | 0 | 19 |
| Which one has the more exact task and answer? | 73 | 21 | 6 |
| Which one has the more tempting wrong answers? | 89 | 10 | 1 |

- The ten pairs with the same depth are 8, 19, 22, 45, 64, 70, 78, 80, 88 and 99.
- The old question was clearer in 26, 31, 33, 37, 38 and 72. Read these six first when developers judge the file.
- The versions look different, because only the new one has code. So a reviewer can guess that they come from two authors.
- One agent judged each pair, so one result for one pair proves little.
- Question 71 changed after this comparison. A sixth agent compared the new pair, and its row in `part-6.json` replaces the older one.

## Software knowledge

- 86 questions state that they need software knowledge. The target is 70 or more.
- 14 do not, and each one has a written reason in `depthException`. For those 14, the blind reviewer and the pair reviewer both said that
  an outsider finds the answer.
- The two reviewers do not agree on 13 more. Only the first one names 31, 36, 55, 58, 74, 78, 90 and 95. Only the second one names 25, 45,
  57, 93 and 97.
  These questions keep the statement of their author.

## Guesses

| Strategy | Old | New |
|---|---|---|
| Always the shortest answer | 28.3% | 33.3% |
| Always the longest answer | Not the strongest | 12.1% |

Chance is 25%. The shortest answer is the key more often than before. With 99 choices, this result is not proven
(the interval is 21.3% to 48.0%). For the whole bank, the strongest strategy reaches 28.5%.

## What it cost

| Work | Agents | Tokens |
|---|---|---|
| Authors of the drafts, two rounds | 16 | 2.8 million |
| Blind reviews, old and new | 33 | 2.1 million |
| Explanation and objective reviews | 19 | 1.3 million |
| Evidence reviews | 13 | 0.7 million |
| Comparison of the pairs | 7 | 0.4 million |
| **Total** | **88** | **7.4 million** |

That is about 74,000 tokens for each question, against 55,000 in the first pilot. The second drafts cost 0.9 million, and their reviews
add to that. The review of the old version cost 0.7 million. The work of the main session is not in this count.

## What failed on the way

- 50 of the 100 first drafts got a second draft, and seven questions got a third one. Question 20 failed three times and became another
  question. Question 43 lost its claim, because the claim did not help to choose an answer.
- The evidence review failed 7 of 30 first drafts, because the setup said more than the study.
- Two questions tested the same fact as a neighbor, 11 with 67 and 10 with 61. Different authors wrote them. 61 and 67 are now other questions.
- **The new questions dropped research that two lessons use.** Each lesson ends with five questions on its claims, and two lessons then had
  four. Each review passed, and only the domain tests found it, at the end. The correction gave 17 the claim
  `vibe_coding-65` with the same words, and made 71 a new question on `vibe_coding-13`. The evidence review rejected two versions of 71 first. Before the next file, give the author the
  claims that a lesson needs.
- **My first correction of that defect broke a decision of the user.** It put the claims 14 and 63 behind the keys of 56 and 71, and both only
  limit their objectives (E3). Each review passed, because no reviewer and no script reads the role of a claim (QUIZ-1357). I took it back.
- One code block named a language that the app does not know. No check said so before the last step (QUIZ-1356).
- 10 of 100 explanations needed a correction. Two did not agree with their question.

## What is not known

- No player answered a new question. Nobody knows if a player learns more from the new version.
- An agent wrote and an agent reviewed each question. No person who knows the subject read the 100.
- The other three files of the bank have the old style, so a player who moves between tiers meets both.

## Three pairs

| Position | Old question | New question |
|---|---|---|
| 1 | A music school loses a booking although each person sees a green confirmation. | A `fetch` handler shows a toast without a look at `response.ok` |
| 33 | "It stops with 'no database answers'. Ten seconds later, the database reports that it is ready." The setup says the answer | A Compose file with the short form of `depends_on`. The player must know that it does not wait for readiness |
| 49 | Two trials with a drawn trail map, and a count of minutes | Four fixes for a slow endpoint. The player must know that an async replica returns old data |
