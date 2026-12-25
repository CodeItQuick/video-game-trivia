# Scenario and calibration rules

Read this file before you write a setup that describes a situation at work, or a
question on what a study measured. QUIZ-1237 wrote it.

A scenario is in a question because the answer depends on it. A measured number is in a
question because a decision depends on it. A player never has to remember a measured result: the setup
supplies it, or no score depends on it (QUIZ-1326). Two old questions show the opposite. One put a
team and its AI tool in the setup, and then asked what share of student prompts were
debugging. The other asked for the best score on a benchmark that it did not name.

## Contents

- Rules 1 to 4: a workplace scenario
- Rules 5 to 8: a calibration question, with its data supplied

## Rules for a workplace scenario

These rules are for each question that puts the player in a situation at work, whatever its
assessment type.

### 1. The role knows the situation, and it holds a real problem

Take a situation that the `intendedAudience` meets in its own work. Give the problem and the
constraints that limit the choice.

- Valid, for a junior tester: `setup: 'A test fails in about one of 20 runs. The release is tomorrow, and the test covers the payment page.'`
- Invalid, for a junior tester: `setup: 'You set the testing budget of a company with 40 teams.'` This person does not set a budget.
- Invalid: `setup: 'You are a tester in a modern team that cares about quality.'` It has no problem and no constraint.

### 2. It asks for a decision, a diagnosis, a prediction or an interpretation

The player uses the situation to produce the answer. A question that asks the player to
remember something does not use it.

- Valid: `question: 'What do you do before the release?'`
- Invalid: `question: 'What is a test like this called?'`

The player reaches the key by thought. Sound reasoning from the setup is enough, also for a
player with no other knowledge of the subject. The setup supplies the clue, and it does not
say the answer. A calculation is good when it corrects a mistake that people make in their
work, such as the pass rate of 100 slightly flaky tests.

- Valid: `setup: 'The page makes a new copy of the prices every ten minutes, and the last copy is from 9:00. You change a price at 9:02.'` with `question: 'Who is the first customer to see the new price?'` The player works it out.
- Invalid: `setup: 'Customers see a new price only after ten minutes.'` with the key `'After ten minutes'`. The player matches words.
- Invalid: `question: 'Which partner gave better instructions in the study?'` with no result in the setup. No thought leads to the key.

### 3. The answer changes without the scenario

Hide the setup and answer the question again. If you pick the same answer for the same reason,
the scenario is decoration. Then do one of two things: ask about the situation, or delete the
situation and keep the facts. Do not add a "you" or a "this team" to connect the two parts,
because the answer still does not depend on the setup.

- Valid: `setup: 'A student team has 100 prompts to build a web app with an AI model. The plan keeps 10 prompts for debugging.'` with `question: 'What is the largest risk in this plan?'` The answer is about the 10 prompts.
- Invalid: `setup: 'Your team builds a web app with an AI model.'` with `question: 'What share of student prompts were debugging?'` The answer is the same for each team.

This defect is rule QQ022. `node domain/scripts/question-rules.mjs --rule QQ022 <file>` finds
it only when the question asks for a measured result and does not point back to the setup.
So do the test by hand for each scenario. Write `QQ022` beside a question that fails it in your report,
also when the command is silent.

### 4. A practical question does not ask for a date, a name or an exact statistic

A person at work can look these up. The question asks what the person does with the finding.
The setup can give the year or the number as a fact.

- Valid: `setup: 'A 2013 study found that a risk model finds about 35% of the defect-causing changes with 20% of the effort.'` with `question: 'Which plan for the other checks fits this result?'`
- Invalid: `question: 'Which year was the study of risk models published?'`
- Invalid: `question: 'Who measured the risk models?'`
- Invalid: `question: 'Exactly what percentage of the changes did the model find?'`

## Rules for a calibration question

These rules are for the type `research-calibration`. Its section in `assessment-types.md`
says when to use it. **A scored calibration question gives the measured result in the setup**,
and the player applies its size to a decision. A question that hides the result is an unscored
prediction: the player guesses, sees the result and gets no score. The app scores each question
of a bank, so an unscored prediction has no place in a bank file today.

### 5. The setup names the study, the benchmark or the experiment, and gives its result

Use the name of a benchmark, a tool or a product if it has one. For a study with no name,
say its year and what it compared. "Studies show" names nothing.

- Valid: `setup: 'In a 2013 study of eleven projects, a risk model found about 35% of the defect-causing changes for 20% of the inspection work.'` with `question: 'How many of these changes can the plan miss?'`
- Invalid: `setup: 'A 2013 study tested risk models on eleven projects.'` with `question: 'How many changes did the models find?'` The result is hidden.
- Invalid: `setup: 'Some benchmarks add new questions regularly.'` with `question: 'How did the best models score?'`

### 6. It names the population, the outcome and the time

Say who or what was measured, what was counted, and when, if the answer depends on it. The
explanation gives the rest. Take the three from the limits
column of the ledger row. If the row does not give one of them, say so in the report. Do not
invent it.

- Valid: `setup: 'A 2025 study counted the prompts of 19 students who built apps on Replit. About 60% of them asked to find or fix an error.'`
- Invalid: `setup: 'A study looked at prompts.'` with `question: 'How much of the work is debugging?'`

### 7. The answers differ by an amount that matters

Two answers next to each other lead to two different decisions. The answers are not more
exact than the evidence: write "about one third" for 35% from one study.

The key is not the number of the setup in other words. The player does one step with it.

- Valid, for the changes that the model misses: `'About one fifth'`, `'About one third'`, `'About two thirds'`, `'Almost none'`
- Invalid: `'63%'`, `'65%'`, `'67%'`, `'69%'`
- Invalid: `'About 35%'` as the key, when the setup says 35%

### 8. The explanation gives the measured result, and why a developer cares

Repeat the number that was measured, with its study. Then say which decision it changes. The
explanation adds no fact that the player needed.

- Valid: `explanation: 'In a 2013 study of eleven projects, the models found about 35% of the defect-causing changes with 20% of the effort. About two thirds stay hidden, so keep the other checks.'`
- Invalid: `explanation: 'The correct answer is one third, because the study measured it.'` It gives no decision.
