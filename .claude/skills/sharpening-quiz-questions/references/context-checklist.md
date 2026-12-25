# Context checklist

Check each new or reworded question against this list before you gate the file.
QUIZ-1210 wrote it, and QUIZ-1339 changed it for E106.

A setup holds each fact that the answer needs, and nothing else. An author knows the facts
behind a question, so the author does not see when the question omits one. Sections 1 to 7 hold the
facts that questions most often omit. Sections 8 and 9 hold the details that questions most often do not need.

These lines are requirement 3, sufficient information, of
`docs/question-quality/precedence.md`. A word count never removes a necessary
fact. If the question is then past a limit, write the reason in `word-budgets.json`.

## How to use it

1. Write the key. Then list each fact that makes the key correct and each other
   answer wrong. Mark the decisive clue, the fact without which two answers are defensible
   (`drafting-a-puzzle.md`, section 2).
2. For each fact, find the sentence of the setup or the question that states it.
3. If a fact is only in your head, in the ledger or in the explanation, write it
   into the setup.
4. If developers of the tier know a fact, name it in `intent.requiredKnowledge` and leave it
   out of the setup. A measured result is never common knowledge.
5. Take each sentence, name, number and date that no fact of step 1 uses, and delete it.

## Contents

1. Time order: the dates
2. What a model knows: the training cutoff
3. API behavior: the version. System behavior: the conditions
4. An observation: what was recorded
5. A comparison: the baseline. Performance: the measure. Optimization: the objective
6. Answerable alone
7. No necessary fact first in the explanation
8. The study, only when the answer needs it
9. Details that stay out

## 1. Time order: the dates

A question on what came first, or on what was possible at a time, states the
dates that matter.

- Valid: `setup: 'A library released version 3 in March 2025. Your code was written in January 2025.'`
- Invalid: `setup: 'A library released a new version recently. Your code is older.'`

## 2. What a model knows: the training cutoff

A question on what a language model knows, or does not know, states the training
cutoff of the model and the date of the thing.

- Valid: `setup: 'A model has a training cutoff of June 2024. An API changed its sign-in call in October 2024. The model writes the old call.'`
- Invalid: `setup: 'A model writes an old sign-in call for a recently released API.'`

In the invalid setup, the player cannot tell if the model was trained before or
after the change. The key "The change is after the training cutoff" is then a
guess.

## 3. API behavior: the version. System behavior: the conditions

A question on what an API does states the version. A question on what a system
does states the conditions: the load, the configuration, the size of the data,
or the failure that is present.

- Valid: `setup: 'A service runs three replicas behind a load balancer. One replica stops.'`
- Invalid: `setup: 'A service has a failure.'`
- Valid: `setup: 'In version 2 of the API, a list call returns at most 100 items for each page.'`
- Invalid: `setup: 'A list call does not return every item.'`

## 4. An observation: what was recorded

A question on what a team can conclude from an observation states what was
recorded: the log, the metric, the sample, and what was not recorded.

- Valid: `setup: 'A guardrail blocked 40 requests in one week. The log holds each blocked request and no allowed request.'`
- Invalid: `setup: 'A guardrail blocked some requests last week.'`

With the valid setup, the player can see that the log cannot show a harmful
request that the guardrail allowed.

## 5. A comparison: the baseline. Performance: the measure. Optimization: the objective

- A comparison states what the result is compared with.
  - Valid: `'Developers with the assistant finished the task 20% faster than developers without it.'`
  - Invalid: `'Developers with the assistant were 20% faster.'`
- A performance question states the measure.
  - Valid: `'The 95th percentile latency increased from 200 ms to 900 ms.'`
  - Invalid: `'Performance became worse.'`
- An optimization question states the objective.
  - Valid: `setup: 'The service can respond more slowly.'` then `question: 'Which change most reduces the cost of each request?'`
  - Invalid: `'Which change optimizes the service?'`

A benchmark is a baseline too. Name the benchmark and say what it measures.

- Valid: `'LiveBench measures the accuracy of a model on reasoning, math and coding questions. It adds new questions regularly, to limit the questions that a model saw in training.'`
- Invalid: `'On a well-known benchmark, the model scored 70%.'`

## 6. Answerable alone

A role test draws a question with no earlier question and no lesson. A question
must not point at another question, at "the example above" or at a lesson.

- Valid: `setup: 'A team splits one large change into five small changes.'`
- Invalid: `setup: 'The team from the last question now splits its change.'`

## 7. No necessary fact first in the explanation

The explanation says why the key is correct. It can add detail. It must not be
the first place that states a fact that the answer needs. Read the explanation,
and ask for each fact in it: "Did the player need this to choose the key?" If
yes, the fact goes into the setup.

- Valid: the setup says `'The study measured students, not professional developers.'` The explanation says why that limit matters.
- Invalid: the setup says `'A study found a 55% gain.'` The explanation then says `'The gain was for students on one small task, so it does not apply to your team.'`

## 8. The study, only when the answer needs it

The name, the year, the sample size and the benchmark of a study go to the explanation. The claim id
stays in `intent.evidenceClaimIds`, also when the setup says nothing about research. Turn the finding
into a situation at work, and ask what the developer does or expects.

If the key needs the measured result, the setup gives the result, because no player has to know what a study
found. It gives only the part that the answer needs. A question that tests how to read a result or a source
shows it in the setup, and its `learningObjective` says that the player interprets research.

- Valid: `setup: 'A paper reports: "We surveyed 120 developers at one company." A blog post cites it as proof for all developers.'` with `question: 'What does the paper support?'`
- Invalid: `question: 'What did the 2023 survey of developers find?'` The player must remember a result.
- Invalid: `setup: 'In a 2026 test of eight models, most apps compiled. Your generated app compiles too.'` with `question: 'What do you test next?'` The study changes no answer.

Do not widen the finding. The explanation keeps three things apart: what a study measured, what is an established
technical fact, and what is advice that follows from them.

## 9. Details that stay out

Delete each of these when the reasoning stays the same without it:

- A business, a place or a name. "A generated app" is sufficient when nobody uses the fact that it is for a choir.
- A second person. One colleague is sufficient for most questions.
- A date, a quantity or a price that no answer uses.
- An order of events that the player must remember. Give the state now.
- A second problem, or knowledge of another field such as tax or medicine.
- Arithmetic, when the calculation is not the objective.

- Valid: `setup: 'Two users edit the same record at the same time, and the second save wins.'`
- Invalid: `setup: 'Ada and Ben work at a pottery studio in Porto. On Tuesday at 9:10, Ada edits the price of a vase, and at 9:12 Ben edits it too.'`
