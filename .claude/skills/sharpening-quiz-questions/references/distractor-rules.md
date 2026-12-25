# Distractor rules

Read this file before you write or change a wrong answer. QUIZ-1213 wrote it.

A wrong answer is a mistake that a real person makes. If a player can remove the
wrong answers without thought, the correct answer shows nothing about how the
player thinks. A player who removes them with sound reasons from the setup solved the question.

In `docs/question-quality/precedence.md`, rules 1 to 4 and rule 9 are requirement 6,
distractor quality. Rules 5 to 8 are requirement 7, resistance to guesses. None of
them overrides requirements 1 to 5, so a tempting answer that is also true is a
defect. When a credible answer does not fit the shape of the other three, keep the
credible answer and report the flag. All of them override a word count.

## Contents

1. Each wrong answer fits the scenario and answers the question
2. Two or more wrong answers are credible to a player with part of the knowledge
3. No absurd answer, no joke and no term from another subject
4. An easier wrong answer still relates to the objective
5. The four answers have the same grammar and the same level of detail
6. Units and time spans fit together
7. The key is not the only answer of its kind
8. No answer is padded to reach a length
9. Each wrong answer has a rationale

The examples of rules 1 to 4 use one question:

```
setup:    'Your team uses an internal Python library that is not public. Your
           coding assistant writes calls to library functions that do not exist.'
question: 'Which change helps the assistant most to write correct calls to the library?'
c:        'Give the assistant the library documentation'
```

## 1. Each wrong answer fits the scenario and answers the question

Put each answer into the scenario. It must be a thing that a person in that
scenario can do, see or conclude, and it must reply to the question. An answer that
denies a fact of the setup does not fit, because the player removes it by matching
words and not by thought. If the setup says that the tests run the line, no answer says that they
do not.

- Valid: `e: 'Tell the assistant the version of the library'`. A developer can do it, and it is about correct calls.
- Invalid: `e: 'The library has too many functions'`. It is a cause, and the question asks for a change.

## 2. Two or more wrong answers are credible to a player with part of the knowledge

Name what a player with part of the knowledge knows, or which clue the player misses. Then ask which answers that
player can still choose. Two or more wrong answers must stay. The third can be
easier (rule 4).

- Valid: `a: 'Tell the assistant to check each library call'` and `b: 'Use a larger model for the library calls'`. A player who knows that models make errors can choose each one.
- Invalid: the same `a`, with `b: 'Use a shorter file name'` and `e: 'Use a darker editor theme'`. Only `a` stays, so the player chooses between two answers.

Credible is not the same as defensible. A player who reasons well must be
able to say why each wrong answer is wrong, from the facts of the setup.

## 3. No absurd answer, no joke and no term from another subject

A term from another subject does not test the objective. The player removes it
because it is out of place, and learns nothing from the choice.

- Valid: `b: 'Use a larger model for the library calls'`
- Invalid: `b: 'Add a database index'`, `b: 'Ask the assistant nicely'`

## 4. An easier wrong answer still relates to the objective

One wrong answer can be easier for a player of a lower tier. It must be a weaker
answer to the same problem, and not an answer to a different problem.

- Valid: `e: 'Tell the assistant the version of the library'`. It is about the library, and it does not help when the model never saw the library.
- Invalid: `e: 'Ask the assistant to write more comments'`. It has no effect on which functions exist.

## 5. The four answers have the same grammar and the same level of detail

Write the four answers in one shape. If one answer gives a condition or a reason,
the others give one too. `Option Parallelism` in `SKILL.md` has the shapes, and
`scripts/option-parallelism.mjs` measures a key with a different shape.

- Valid: `a: 'Rerun the test'`, `b: 'Delete the test'`, `c: 'Quarantine the test'`, `e: 'Extend the time limit'`
- Invalid: the same `a` and `b`, with `c: 'Quarantine the test, and open a ticket with an owner and a date'`

## 6. Units and time spans fit together

Give each number the same unit and the same precision, and do not let two ranges
overlap. Put each time span on one scale.

- Valid: `a: 'About 5%'`, `b: 'About 50%'`, `c: 'About 25%'`, `e: 'About 90%'`
- Invalid: `a: 'About 5%'`, `b: 'Half an hour'`, `c: '24.7%'`, `e: '20% to 30%'`. The units differ, only the key has a decimal, and `e` contains the key.

## 7. The key is not the only answer of its kind

Read the four answers with the question hidden. The key must not be the only
detailed one, the only careful one, the only broad one or the only critical one.
Give at least one wrong answer the same character.

- Valid: `c: 'The policies leave out important facts about the use of chats'` beside `a: 'The policies hide that people read each chat'`. Two answers are critical.
- Invalid: the same `c` beside three answers that each praise the policies. A player who trusts no policy picks the key.

## 8. No answer is padded to reach a length

Do not add words to a wrong answer to match the length of the key. Shorten the
key, or give the wrong answer the detail that its own belief has.

- Valid: `a: 'Rerun the test until it passes'`. The added words are part of the mistake.
- Invalid: `a: 'Rerun the test again one more time in the build as needed'`. The added words say nothing.

## 9. Each wrong answer has a rationale

Write one entry in `intent.distractors` for each of `a`, `b` and `e`. Do this for
each question that you write or change, also when no wrong answer changed. Write an
entry again when its answer changes. Rule QQ028 fails a changed answer whose entry kept
the same words, and two answers that changed places without their entries. Write the
entry before you decide that the answer is good. The type is `DistractorIntent` in
`domain/src/question-intent.ts`.

**A typing correction keeps its entry.** Pin the old key of the question in `id` before
the edit, as section 5 of `references/intent-and-identity.md` says. Rule QQ028 then
accepts the old entry.

| Field | What to write |
|---|---|
| `optionId` | `'a'`, `'b'` or `'e'` |
| `misconception` | The false belief of a player who picks this answer, as one sentence |
| `whyPlausible` | What makes the belief reasonable for a player with part of the knowledge |
| `whyIncorrect` | The fact of the setup that makes the answer wrong, and so what the player misunderstands. Not "a study found the opposite" |
| `evidenceClaimId` | The ledger row that documents the belief |
| `isInvented` | `true` when no ledger row documents the belief. Then write no claim id |

**Look in the ledger first.** The `folklore` rows of
`docs/research/practice/<area>.md` are beliefs that people hold and that the
evidence does not support. Use one when it fits the question. When you use one,
add the `:distractor` reference to its `Questions` column, and run
`npm run generate:citations` from the root. The build fails if you do not. If no row fits, write
the mistake that a real colleague makes, and mark it `isInvented: true`. Do not
name a claim that only comes near to the belief.

**If you cannot write an honest `whyPlausible`, the answer needs a replacement.** Do
not write a weak reason to pass the check. What you do next depends on your task:

- If the task includes the wrong answers, or the question is new, replace the answer.
- If the task is only to make the question clear, keep the answer. A new wrong answer
  is a material edit, so each player loses their history with the question, and nobody
  asked for that. Leave its entry out, and name the answer in the report as one that
  needs a replacement. Rule QQ028 then fails for it until a person decides.

- Valid:

```
distractors: [
    {
        optionId: 'a',
        misconception: 'An assistant that checks its own work finds a call that does not exist.',
        whyPlausible: 'A second look does find some errors in code that the assistant can run.',
        whyIncorrect: 'The assistant has no source to check against, because it never saw the library.',
        isInvented: true,
    },
    {
        optionId: 'b',
        misconception: 'A larger model knows each library.',
        whyPlausible: 'A larger model does write better code for public libraries.',
        whyIncorrect: 'The library is not public, so no model saw it in training.',
        isInvented: true,
    },
    {
        optionId: 'e',
        misconception: 'The version tells the assistant which functions exist.',
        whyPlausible: 'For a public library, the version does select the correct functions.',
        whyIncorrect: 'A version number of a library that the model never saw names no function.',
        isInvented: true,
    },
]
```

- Invalid: `misconception: 'The player thinks that b is correct.'` with `whyPlausible: 'It sounds good.'` The entry fits each answer of each question, so it explains none.
