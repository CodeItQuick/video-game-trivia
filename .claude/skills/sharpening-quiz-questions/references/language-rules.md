# Natural language and terminology rules

Read this file before you write or reword a question. QUIZ-1204 wrote it.

A player must spend their effort on the technical problem. A player who reads a
sentence two times to find its grammar has less effort left for the problem. Each
rule below removes one cause of a second read.

These rules are requirement 4, comprehension, of
`docs/question-quality/precedence.md`. They never override a fact, the single
defensible answer or a necessary fact of the setup. They do override a word
count.

## Contents

1. Complete sentences
2. No fragment made by compression
3. No double negative
4. No pronoun with two possible referents
5. No abbreviation that the audience does not know
6. One term for one thing
7. Each answer reads naturally after the question
8. Explain a supporting term, and not the term under test
9. A definition does not reveal the key
10. An abstract idea as behavior that a person can observe
11. A player can answer with no lesson open
12. Conversational wording, and style as advice

## 1. Complete sentences

Write the setup, the question and the explanation in complete sentences. Each
sentence has a subject and a verb. An answer can be a phrase, if it completes
the question.

- Valid: `setup: 'Your team ships one release each month. Each release needs two days of manual checks.'`
- Invalid: `setup: 'Monthly releases. Two days of manual checks each.'`

## 2. No fragment made by compression

Do not cut words from an answer until only a fragment is left. A fragment that
needs the explanation to give it a meaning is not an answer. If the answer needs
more words, use the standard format.

- Valid: `c: 'It improves the result, but some errors remain'`
- Invalid: `c: 'It improves, imperfectly'`

The invalid answer has three words. The player cannot tell what improves, or
what "imperfectly" measures.

## 3. No double negative

Do not put two negatives in one sentence, and do not pair a negative question
with a negative answer. The player must then invert the sentence before they can
think about the subject.

- Valid: `question: 'Which change makes the test reliable?'`
- Invalid: `question: 'Which change does not fail to make the test less unreliable?'`
- Invalid: `question: 'Which practice is not recommended?'` with the answer `'Not to review small changes'`

## 4. No pronoun with two possible referents

A pronoun must have one possible referent. If "it", "they" or "this" can point
at two nouns, repeat the noun.

- Valid: `setup: 'The cache sends stale data to the service. The service then fails.'`
- Invalid: `setup: 'The cache sends stale data to the service, and then it fails.'`

In the invalid setup, "it" can be the cache or the service.

## 5. No abbreviation that the audience does not know

Write the full words at the first use, and give the abbreviation after them, if
the question uses it again. An abbreviation that each player of the tier uses
daily, such as API or CI at a senior tier, needs no expansion.

- Valid: `setup: 'Your team sets a service level objective (SLO) of 99.9% for the API.'`
- Invalid: `setup: 'Your team sets an SLO of 99.9% and tracks the SLI and the MTTR.'`

## 6. One term for one thing

Use one term for one thing through the setup, the question and the answers. A
second term makes the player ask if a second thing exists.

- Valid: `setup: 'A flaky test fails on some runs.'` with `question: 'What do you do with the flaky test first?'`
- Invalid: `setup: 'A flaky test fails on some runs.'` with `question: 'What do you do with the unstable check first?'`

## 7. Each answer reads naturally after the question

Read the question aloud, then each answer. Each pair must read as a question
and a reply that a person can say. All four answers must fit the grammar of the
question.

- Valid: `question: 'What do you check first?'` with `a: 'The build log'`
- Invalid: `question: 'What do you check first?'` with `a: 'Because the build log is long'`

## 8. Explain a supporting term, and not the term under test

Explain a term that the player needs and possibly does not know. Do not explain
the term that the question tests. Hard Constraint 2 of `SKILL.md` gives the
details and one more invalid example.

- Valid: `setup: 'Your suite uses a mock, a scripted stand-in object, for the payment service.'` The question then asks what the team must check.
- Invalid: `setup: 'Your suite uses a mock for the payment service.'` at the entry tier, where the question depends on what a mock is and does not test that term.

## 9. A definition does not reveal the key

Read each definition in the setup against the key. If the definition gives the
key in other words, or shares its main word with the key and with no other
answer, change the definition or move the question to a different fact.

- Valid: `setup: 'A canary release sends a new version to a small part of the traffic first.'` with `question: 'What must the team watch before it widens the release?'`
- Invalid: `setup: 'A canary release sends a new version to a small part of the traffic first.'` with `question: 'Which release sends a new version to a small part of the traffic?'`

## 10. An abstract idea as behavior that a person can observe

Where it is possible, replace an abstract noun with what a person sees or
measures. "Stability", "quality", "robustness" and "alignment" each mean
different things to different players.

- Valid: `setup: 'You send the same prompt two times, and the model gives two different answers.'`
- Invalid: `setup: 'The model shows low stability.'`

## 11. A player can answer with no lesson open

A question must not need the words of a lesson. Do not name a lesson, a step of
a lesson or a label that only a lesson uses. A role test shows a question to a
player who read no lesson.

- Valid: `setup: 'Two prompts ask for the same task in different words.'`
- Invalid: `setup: 'Think of the "same request, different words" game from the lesson.'`

## 12. Conversational wording, and style as advice

Prefer the words that a colleague uses in a conversation. When a rule on style makes a clear sentence
harder to read, keep the clear sentence and report the advice of the script. The gates print commas, clauses,
an uneven grammar and a third setup sentence as advice, and they do not fail on them.

- Valid: `question: 'What do you do first, before you look for the cause?'` It has two clauses, and it is clear.
- Invalid: `question: 'What is the first action?'` when the player then asks "before what?".

This rule does not cover a missing fact, a second meaning or an em dash. Each one is still a defect.
