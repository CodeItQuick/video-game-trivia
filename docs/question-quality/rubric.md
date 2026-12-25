# The scoring rubric

Version: `rubric-3`. A reviewed question gets a score from 0 to 100 on this page.
QUIZ-1232 wrote version 1 on 2026-12-23. Version 2, of QUIZ-1325, takes no points for a sound
deduction, and it blocks a hidden study result and a giveaway. Version 3, of QUIZ-1342, counts a sentence to remove and an
unnatural phrase as a defect of clarity. The points stay the same. [rubric.json](rubric.json) holds the version, the
points and the part of the points that a defect keeps. If you change one of them, or
a definition below, give both files a new version.

## How a score is made

No agent gives a number. A script reads the blind review and the evidence scope
review, and it puts each finding in one dimension by its category.

| Level | When | Points kept |
|---|---|---|
| Excellent | The dimension has no finding | All |
| Acceptable | The worst finding is `minor` | 80% |
| Poor | The worst finding is `major` | 40% |
| Poor | The worst finding is a `blocker` | None |

The worst finding decides, so two findings about one defect take the points one time.
The score lists the reason of each finding.

- A reviewer that chose an answer that is not the key is a `blocker` for "Exactly one
  defensible answer".
- A missing assumption, a hidden study result, an undecided comparison, a second
  defensible answer and a giveaway are `major`, also when the reviewer wrote no finding
  for them.
- Reasoning from the stated facts, relevant knowledge and elimination on substance take no
  points. An easy question can have 100 points.
- The difficulty, the reading effort and a difference from the tier take no points. They are judgments
  that the author reads. Only a finding of the reviewer takes points.
- A question with no evidence scope review gets no points for "Evidence alignment",
  and the score says so. Its highest score is 85.

```
R=.claude/skills/reviewing-question-clarity/scripts
node $R/score-reviews.mjs docs/question-quality/reviews/<area>-questions/<batch>
node $R/score-reviews.mjs --compare <folder before> <folder after>
```

The first command writes `scores.json` to the review folder. The second compares two
of these files. It refuses when the version of the rubric or of the reviewer brief
differs. It leaves out a dimension that one side did not measure. It leaves out the evidence
when the two sides have two versions of the evidence scope brief, because version 1 does not
look for an overstatement. It names each question that only one side holds.

A `--scope` folder with no result for a question of the review folder is an error, and
`scores.json` stays as it is.

A score compares two questions. It does not decide a conflict between two rules.
[precedence.md](precedence.md) does that.

## From a score to a verdict

`verdict-reviews.mjs` gives each reviewed question one of four verdicts. The limits are
`bands` in `rubric.json`.

| Score | Verdict |
|---|---|
| 90 to 100 | `keep` |
| 80 to 89 | `keep`, with small improvements |
| 70 to 79, or a `blocker` or `major` finding on question clarity | `reword` |
| Below 70 | `replace`: a large revision or a new question |

A question with one `major` finding on its words or on extra text keeps 88 points, and it is still hard to
read. So such a finding gives `reword`, also at 88 points. The user decided this on 2026-12-25 (QUIZ-1342).
A verdict from before that date stays valid while the question stays the same.

A question with 92 points and two correct answers is not a good question. So a confirmed
critical defect overrides the score. The verdict is then `reword` or `replace`, also at 100
points.

| Critical defect | What confirms it |
|---|---|
| Two defensible answers | Two blind reviews, or an investigation |
| No defensible answer | Two blind reviews |
| A key that is factually wrong: `replace` | An investigation |
| Missing necessary context | Two blind reviews, or an investigation |
| A key that needs a study result that the question does not give | Two blind reviews, an investigation, or the comparison of the objectives |
| An answer that a giveaway shows: its style, implausible alternatives or a leaked key | Two blind reviews, or an investigation |
| Evidence that contradicts the key: `replace` | The evidence scope review: the direction is different |
| A material misstatement of the research | The evidence scope review: another aspect does not match, or a material overstatement |
| Numeric ranges that overlap | Rule QQ002 |
| An explanation that contradicts the key, or that belongs to other words | The explanation review |
| A premise that the question does not disclose | The explanation review: the explanation adds it, or it invents a cause |
| An objective that is not the written one | The comparison of the objectives |

A result that decides something at work is still a hidden result when the question does not give
it. A question that gives the data and asks what the data supports has no such defect.

A verdict belongs to the version of the brief and of the rubric that `verdicts.json` names. The
scripts refuse to give a present verdict to the reviews of an older brief. The old verdict stays
readable, and it counts only while the words, the claims, the objective and the explanation stay
the same.

An investigation that does not decide gives `escalate`. A question that needs a second review
or an investigation has no verdict until it is there.

## Question clarity: 20 points

A player understands the setup, the question and each answer on the first read. Each sentence
changes the reasoning, and each phrase is one that a developer says. An established technical term is not a
defect, and a long text is not one when each fact is necessary.

- **Poor:** "What happens to stability across rephrased questions?" Nothing says what
  is stable, so the player reads it twice.
- **Acceptable:** "Your prompt budget is fixed. What do you cut first?" The player
  understands it, but "budget" can be a number of tokens or a cost.
- **Excellent:** "You ask a model the same question in five wordings, and it gives three
  different answers. What does this show about one answer of the model?"

## Sufficient context: 15 points

The setup and the question give each fact that the answer needs. A fact that a person
who does this work knows does not have to be there. A measured result that only a reader of
the study knows has to be there.

- **Poor:** "Why does the model write calls to the old API?" The answer needs the
  training cutoff and the release date, and the text gives neither.
- **Acceptable:** "The API changed last month. Why does the model write the old
  calls?" The cutoff is missing, but each likely cutoff gives the same answer.
- **Excellent:** "The API changed in June. The training data of the model ends in
  March. Why does it write the old calls?"

## Exactly one defensible answer: 20 points

A person who knows the subject can defend the key, and no other answer.

- **Poor:** "What makes a review better?" with the answers "Smaller changes" and "More
  time for each change". Both are true.
- **Acceptable:** "What helps most when a review has 2,000 lines?" with the same two
  answers. The second one is correct only in a case that the setup does not suggest.
- **Excellent:** "Reviewers skim your changes of 2,000 lines, and the deadline does
  not move. What do you change?" Only "Smaller changes" fits the facts.

## Distractor quality: 10 points

Each wrong answer is a belief that a real person holds, and it answers the same
question as the key.

- **Poor:** The question asks why a test fails only in the full run. The wrong answers
  are "The font is too small", "Monday" and "A faster disk".
- **Acceptable:** Two wrong answers are real beliefs, "The test is too slow" and "The
  runner has a defect". The third is one that nobody picks.
- **Excellent:** The wrong answers are "The test is too slow", "The runner has a
  defect" and "An assertion is wrong". Each one is a common first guess.

## Practical relevance: 10 points

The question asks for a decision or a diagnosis that a person makes at work.

- **Poor:** "What percent of prompts did a 2026 study count as debugging?" No decision
  depends on the number.
- **Acceptable:** "You plan a project with an agent. What is the name for the time that
  goes to repair?" The setup has a decision, but the question asks for a term.
- **Excellent:** "You plan a project with an agent, and the plan has no time for
  repair. What do you change?"

## Evidence alignment: 15 points

The question and the key say what the evidence says: the same population, conditions,
outcome, direction, limits and certainty.

- **Poor:** The study measured students on one tool. The question says "Developers
  spend most of their prompts on repair".
- **Acceptable:** The question says "In a study of students, most prompts were
  repair", and the setup is about a professional team. The study is named, and a player
  can carry its result a little too far.
- **Excellent:** The setup is a course, the tool is named, and the key says "Most of
  the prompts", as the study does.

## Natural language: 5 points

The question reads as a colleague says it, and the four answers have one grammar and
one level of detail.

- **Poor:** The answers are "Caching", "You must first add an index to the table", "No"
  and "It depends, because of the locks".
- **Acceptable:** Three answers are percentages, and the fourth is "Nearly all".
- **Excellent:** The answers are "Add an index", "Add a cache", "Split the table" and
  "Shorten the transaction".

## Resistance to guesses: 5 points

The form of the answers does not show the key. Length, a qualifier, an absolute word
and a word of the setup are parts of the form. A text that states the key, and wrong answers
that nobody can believe, also show it. A player who reasons from the facts does not guess.

- **Poor:** Three answers start with "All", and the key says "They often keep data for
  training".
- **Acceptable:** The key repeats one word of the setup, and no wrong answer does.
- **Excellent:** The four answers have a similar length and the same grammar, and each
  one has the same number of qualifiers.
