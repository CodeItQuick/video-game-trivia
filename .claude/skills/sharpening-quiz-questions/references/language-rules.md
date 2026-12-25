# Natural language and terminology rules

Read this file before you write or reword a question. QUIZ-1204 wrote it, and QUIZ-1339 changed it for E106.

**The audience is software developers.** Write as one developer talks to another. A player who reads a
sentence two times to find its meaning has less effort left for the technical problem.

These rules are requirement 4, comprehension, of `docs/question-quality/precedence.md`. They never override a
fact, the single defensible answer or a necessary fact of the setup. They do override a word count.

Simplified Technical English is for the documents of this repository, and not for a question. It gave the
sentences on the left:

| Do not write | Write |
|---|---|
| The laptop of the builder | The developer's laptop |
| The price part of the application | The pricing logic |
| Draw the chats by lot | Randomly sample the chats |
| An error text names a file | An error message references a file |
| The part that checks who can enter | The authorization logic |
| A package that another package brings along | A transitive dependency |

## Contents

1. Complete and direct sentences
2. No fragment made by compression
3. No double negative
4. No pronoun with two possible referents
5. An acronym that the audience does not know
6. One term for one thing
7. Each answer reads naturally after the question
8. The established term, and when to explain it
9. A definition does not reveal the key
10. A vague noun as behavior that a person can observe
11. The words of the lesson
12. A natural sentence wins over a measure

## 1. Complete and direct sentences

Write the setup, the question and the explanation in complete sentences, in the active voice. Do not nest one
clause in another. An answer can be a phrase, if it completes the question. Delete filler, a qualifier that
changes nothing, and a sentence that says a fact again.

- Valid: `setup: 'Your team ships once a month, and each release takes two days of manual checks.'`
- Invalid: `setup: 'Monthly releases. Two days of manual checks each.'`

## 2. No fragment made by compression

Do not cut words from an answer until only a fragment is left. If the answer needs more words, use the standard format.

- Valid: `c: 'It improves the result, but some errors remain'`
- Invalid: `c: 'It improves, imperfectly'`. The player cannot tell what improves, or what "imperfectly" measures.

## 3. No double negative

Do not put two negatives in one sentence, and do not pair a negative question with a negative answer. Ask for the
positive form when it exists.

- Valid: `question: 'Which change makes the test reliable?'`
- Invalid: `question: 'Which change does not fail to make the test less unreliable?'`
- Invalid: `question: 'Which practice is not recommended?'` with the answer `'Not to review small changes'`

## 4. No pronoun with two possible referents

If "it", "they" or "this" can point at two nouns, repeat the noun.

- Valid: `setup: 'The cache sends stale data to the service. The service then fails.'`
- Invalid: `setup: 'The cache sends stale data to the service, and then it fails.'` "It" can be the cache or the service.

## 5. An acronym that the audience does not know

An acronym that developers of the tier use daily, such as API, CI or SQL, needs no expansion. Write another one in
full words at its first use, with the acronym after them if the question uses it again.

- Valid: `setup: 'Your team sets a service level objective (SLO) of 99.9% for the API.'`
- Invalid: `setup: 'Your team sets an SLO of 99.9% and tracks the SLI and the MTTR.'` at an entry tier

## 6. One term for one thing

Use one term for one thing in the setup, the question, the answers, the explanation and the lesson. A second term
makes the player ask if a second thing exists.

- Valid: `setup: 'A flaky test blocks the release.'` with `question: 'What do you do with the flaky test first?'`
- Invalid: the same setup with `question: 'What do you do with the unstable check first?'`

## 7. Each answer reads naturally after the question

Read the question aloud, then each answer. Each pair must read as a question and a reply that a person can say. Do
not repeat the words of the question in the answers. If all four answers share words, move the words to the question.

- Valid: `question: 'What do you check first?'` with `a: 'The build log'`
- Invalid: `question: 'What do you check first?'` with `a: 'Because the build log is long'`

## 8. The established term, and when to explain it

Use the term that developers use: "race condition", "idempotent", "rollback", "feature flag". It is shorter and more
exact than plain words for it. A familiar term is not a defect, and it needs no definition.

If developers of the tier possibly do not know a term, and the objective is not about it, remove it. If it must stay,
explain it in a few words in the setup. Never explain the term that the question tests.

Do not use a rare term to make a question difficult. The term makes the question exact, and the reasoning makes it
difficult.

- Valid: `setup: 'A retry sends the same payment request twice, and the endpoint is not idempotent.'`
- Invalid: `setup: 'The payment address does not have the property that a second equal message changes nothing.'`
- Valid: `setup: 'You run the suite with mutation testing, which plants small bugs to see if a test fails.'` at the entry tier, where the question is about the missing assertion

## 9. A definition does not reveal the key

If a definition gives the key in other words, or shares its main word with the key and with no other answer, delete
the definition or move the question to a different fact.

- Valid: `setup: 'You ship the new version as a canary release.'` with `question: 'What do you watch before you widen the rollout?'`
- Invalid: `setup: 'A canary release sends a new version to a small part of the traffic first.'` with `question: 'Which release sends a new version to a small part of the traffic?'`

## 10. A vague noun as behavior that a person can observe

"Stability", "quality" and "robustness" mean different things to different players. Say what a person sees or
measures. An exact term, such as "p95 latency", is not a vague noun.

- Valid: `setup: 'You send the same prompt twice, and the model gives two different answers.'`
- Invalid: `setup: 'The model shows low stability.'`

## 11. The words of the lesson

A question can use a term that its lesson teaches, with no new definition. Name the term in `intent.requiredKnowledge`.
The lesson and `requiredKnowledge` are sufficient to answer. Do not point at the lesson or at another question, and do
not repeat the conclusion of the lesson when the player must apply it.

- Valid: `setup: 'Two prompts ask for the same task in different words.'`
- Invalid: `setup: 'Think of the "same request, different words" game from the lesson.'`

## 12. A natural sentence wins over a measure

The reading grade of `questions:report`, the counts of commas and clauses, an uneven grammar and a third setup sentence
are advice. When a change for such a number makes a sentence less natural, keep the natural sentence and report the advice.
A contraction is fine. A row of very short sentences is as tiring as one long sentence.

- Valid: `question: 'What do you do first, before you look for the cause?'`
- Invalid: `question: 'What is the first action?'` when the player then asks "before what?".

This rule does not cover a missing fact, a second meaning or an em dash. Each one is still a defect.

**The test:** read the question aloud. If you do not say a phrase to a colleague at a whiteboard, replace the phrase.
