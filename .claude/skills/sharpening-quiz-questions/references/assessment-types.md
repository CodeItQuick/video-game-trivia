# Assessment types

Read this file before you write a new question, and before you name the type of an
old one. QUIZ-1235 wrote it.

The type says what kind of thinking the question asks for. Pick it before you write
the setup, because each type needs different facts in the setup and fails in its own
way. Write it in `intent.assessmentType`. A new question names exactly one type.

The list `ASSESSMENT_TYPES` in `domain/src/question-intent.ts` is the one place that
defines the types. To add a type, add it there. `validate-question-skills.mjs` then
fails until this file has a section for it, and until the examples file has three
examples of it.

`examples/assessment-types.ts` holds three complete worked examples of each type, each
with its intent and its rationales. Read the three of your type. Copy their structure,
and not their subject. The sections below say what each example shows.

## Contents

- Pick the type
- `practical-application`
- `diagnosis`
- `conceptual-understanding`
- `prediction`
- `evidence-interpretation`
- `research-calibration`
- When a claim is necessary

## Pick the type

Ask what the player must produce. The answers show it: they are actions, causes,
consequences, results, conclusions or sizes.

| The player says | Type |
|---|---|
| "I do this" | `practical-application` |
| "This is why it happened" | `diagnosis` |
| "This is what the idea does and does not cover" | `conceptual-understanding` |
| "This happens next" | `prediction` |
| "This data supports that, and no more" | `evidence-interpretation` |
| "The effect is about this large" | `research-calibration` |

Three pairs are easy to confuse:

- **Diagnosis or prediction.** A diagnosis goes from a symptom back to its cause. A prediction goes from a change forward to its result.
- **Evidence interpretation or research calibration.** If the setup shows the result and the player says what it means, it is interpretation. If the player estimates the result, it is calibration.
- **Practical application or conceptual understanding.** If the player chooses an action under the limits of a case, it is application. If the player shows where an idea applies or stops, it is understanding.

If the question fits two types, its objective is possibly two objectives. Write the
objective as one verb, and the verb picks the type: choose, diagnose, distinguish,
predict, interpret, estimate.

## `practical-application`

**Tests:** the player chooses an action in a case at work.

**Use it when** the evidence or the mechanism supports one action under limits that
you can state, and a competent colleague can choose another one.

**The setup must give** the goal, and each limit that rules out an action: the time,
the data that exists, the thing that cannot change.

**Worked examples:**
1. Test order in a 20-minute limit. The stored results are the fact that makes the key possible.
2. A claimed fix of a flaky test. The failure rate of one in 20 makes one passing run weak evidence.
3. A December stop of all deploys. The goal has two parts, and each wrong answer loses one of them.

**Examples that fail:**
- `setup: 'Your test suite is slow.'` with `question: 'What do you do?'` There is no goal and no limit, so each action is defensible.
- `question: 'Which practice is the best for flaky tests?'` with the key `'Follow the flaky-test process'`. It names no case, and the key is advice that nobody rejects.
- `question: 'What is the name of the technique that runs recent failures first?'` It asks for a term, and the player makes no decision.

## `diagnosis`

**Tests:** the player goes from symptoms to the most likely cause.

**Use it when** the symptoms separate the causes. If two causes give the same
symptoms, add the observation that separates them.

**The setup must give** what fails, what still works, and what did not change. For
each wrong cause, point at the symptom that does not fit it. Do not state that the
cause is absent, because then the player needs only to read.

**Worked examples:**
1. A test that fails near midnight. The one-day difference and the empty database rule out the other causes.
2. An image that no longer builds. What did not change is the clue.
3. A changed sign that no test finds. The player separates code that runs from code that a test checks.

**Examples that fail:**
- `setup: 'The page is slow.'` with `question: 'What is the most likely cause?'` No symptom separates the causes.
- `setup: 'The database has no index on this column, and the query is slow.'` with the key `'A missing index'`. The setup states the cause.
- The answers `'Shared state'` and `'Test order'` for a test that fails after one other test. The two causes describe one problem, so two answers are correct.

## `conceptual-understanding`

**Tests:** the player knows how an idea works and where it stops.

**Use it when** people use a practice and misunderstand what it gives them. Put the
idea into a case, and ask for a consequence, a limit or a difference.

**The setup must give** a definition of each supporting term. It must not state the
limit or the difference that the question asks for.

**Worked examples:**
1. A contract test. The player finds the defect that it cannot see.
2. A build that repeats failed tests. The player finds the defect that the rule hides.
3. A toggle or a branch. The player finds the one thing that the two do not share.

**Examples that fail:**
- `question: 'What is a contract test?'` It tests a definition, so a person who memorized the term passes.
- `setup: 'A contract test checks the fields and not the values.'` with the key `'A wrong value'`. The setup gives the limit.
- `question: 'Why are contract tests important?'` with four benefits as the answers. Each benefit is true.

## `prediction`

**Tests:** the player says what happens after a stated change or under stated conditions.

**Use it when** a mechanism, a calculation or a claim decides the result, and the
usual guess is wrong.

**The setup must give** the start state, the change and the conditions. The question
asks for the result, and not for the opinion of the player on the change.

**Worked examples:**
1. The pass rate of 100 slightly flaky tests. A calculation decides it, so it needs no claim.
2. A move to feature toggles. Two results move in opposite directions, and the four answers are the four combinations.
3. A generated test after a correction. The mechanism decides it: the test holds the old output.

**Examples that fail:**
- `setup: 'A team adopts feature toggles.'` with `question: 'Will the team be more successful?'` Nobody can observe "successful", and the result depends on facts that are missing.
- `question: 'What happens if you never test?'` with the key `'More defects reach users'`. Nobody guesses wrong.
- `setup: 'The team moved to toggles, and defect fixes became slower.'` with `question: 'Why?'` The result is known, so this is a diagnosis.

## `evidence-interpretation`

**Tests:** the player says what a shown result supports, and what it does not.

**Use it when** the usual reading of a result goes past the data: a cause from a
correlation, a wrong denominator, two changes at one time, a sample that differs from
the team.

**The setup must show** the result, how it was measured, and the detail that limits it.
Do not explain why the detail matters. That is the answer.

**Worked examples:**
1. Poor tests and defects. The study compared files and changed none, so it supports where to look first, and no cause.
2. Two changes in one month. The player picks the comparison that separates them.
3. Defects that reviews found. The player names the number that a colleague left out of a share.

**Examples that fail:**
- `question: 'What did the study of 32 reviews find?'` The setup shows no result, so the player must remember it.
- Three answers that claim a cause, beside the key `'The cause is not known'`. The one careful answer shows itself. Give each answer the same strength, or ask for the comparison that decides.
- A key that repeats the result in other words, such as `'Packages with the practices fix flaws faster'` after a setup that says it. The player matches words. Ask what follows from the result, what is missing, or which comparison decides.
- `setup: 'The study found a correlation, which does not prove a cause.'` The setup gives the answer.

## `research-calibration`

**Tests:** the player places their own estimate against what studies measured.

**Use it when** the size or the direction of an effect changes a decision, and people
estimate it wrongly. If the decision is the same for each of the four sizes, the
question is trivia. Pick a different type.

**The setup must give** the decision that depends on the size, the study or the benchmark,
who and what was measured and when, and the baseline. Rules 5 to 8 of
`scenario-and-calibration-rules.md` give examples. It can give the common belief as the words of a teammate.

**The answers** are four points on one scale, far enough apart that a player who knows
the size of the effect, and not the exact number, picks the key. Do not make the key
the only exact number.

**Worked examples:**
1. The speed of a code review. The speed decides how much time the team reserves.
2. A model that ranks risky changes. The share that it finds decides if other checks are necessary.
3. Rapid releases and the delivery of a fix. The direction is the opposite of the common belief.

**Examples that fail:**
- `question: 'How many files did the study examine?'` No decision depends on the number.
- The answers `'33%'`, `'35%'`, `'37%'` and `'39%'`. Only a reader of the study knows, and each size leads to the same decision.
- A key from one project, with `question: 'How much time do teams save?'` The question states more than the claim. Name the project or the sample in the setup.

## When a claim is necessary

A question that states a research finding needs a `strong` or `moderate` claim of
`docs/research/practice/<area>.md` in `intent.evidenceClaimIds`. The question must stay
inside the limits column of that row: the sample, the setting and the measure. Each
`research-calibration` question states a finding, and so does an
`evidence-interpretation` question that shows a published study.

A key can also follow from the setup alone, by a calculation or a mechanism. Then
`evidenceClaimIds` is an empty list. Say in the report that no claim supports the key.
Do not name a claim that only comes near to it, and do not invent a study.
