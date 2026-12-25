# Drafting a puzzle with a decisive clue

Read this file before you write a new question or replace an old one. QUIZ-1326 wrote it, and QUIZ-1339 changed it for E106.

A good question is a small puzzle. The setup holds one clue that decides it, and a person who
thinks about that clue finds the key. The person learns something that helps on the next
project. A question that asks what a study found gives nothing to think about, so a careful
player can only guess.

`examples/decisive-clue.ts` holds each example of this file as a complete question.
`examples/short-pairs.ts` has three long questions of a bank, each with a short form that keeps its objective and its
key. Read it for the length and the tone.

## Contents

1. The draft comes from the objective, and not from the study
2. The decisive clue
3. What each wrong choice misunderstands
4. The type of the thinking is not the look of the question
5. A changed fact changes the answer
6. Harder comes from the situation, and not from obscure facts
7. The shortest form that says it
8. The check before a review

## 1. The draft comes from the objective, and not from the study

Work in this order. The study details come late, because an author who reads them first asks
about them.

1. **Take one objective, and name the technical knowledge that it needs.** The skill `designing-learning-objectives` plans it in
   `docs/learning-objectives/<area>.json`: the action, the principle, the misconception, the limits and two or more
   situations. If the area has no such file, write the action and the misconception yourself in one sentence each.
2. **Take one situation and make it an engineering decision.** What does the developer want, what limits the choice, and
   what can go wrong? Keep the mechanism and the constraint of the situation. Leave out its business, its place and its
   people when they change no reasoning.
3. **Write the misconception as a thing that a colleague says.** It becomes the strongest wrong answer.
4. **Write the clue, the question and the four answers.**
5. **Now read the ledger row.** It must support the principle, or limit it. Correct what goes past the row. The study goes to
   the explanation (`context-checklist.md`, section 8).

- Valid start: "Choose a release plan by what a switch back costs."
- Invalid start: "The row says 35%, so I ask for the percentage."

## 2. The decisive clue

The decisive clue is the fact that makes the key better than each other answer. Remove it, and two answers are
defensible. It is in the setup or in the question, in plain words, and it does not say the answer.

- Valid: `'The page makes a new copy every ten minutes.'` The player works out who sees the new price first.
- Invalid: `'Customers see the new price only after 9:10.'` The setup says the answer.
- Invalid: no word on the copy. The player must guess how the page works.

**Record the clue.** Write it as the first entry of `intent.essentialContext`, and start the entry with
`Decisive clue:`. The other entries are the other facts that the key needs. A reviewer does not see the intent.

```
essentialContext: [
    'Decisive clue: the page makes a new copy at 9:10',
    'the price changes at 9:02',
],
```

**Reason to the key without the ledger.** Use only the setup, `intent.requiredKnowledge` and thought. If you need the
result of a study, put the result in the setup and ask what follows from it, or choose another question. A
developer who knows `requiredKnowledge` and reasons well must reach the key. These are leaks: the key repeats the words of the setup, the key is the longest answer, the other three
answers are silly.

**Keep the clue.** A clue that makes the question longer, less symmetric or easier still stays.
`docs/question-quality/precedence.md` gives the example.

## 3. What each wrong choice misunderstands

For each of `a`, `b` and `e`, write in `intent.distractors` which part of the clue the player misses.
`misconception` holds the belief, and `whyIncorrect` points at the fact that corrects it. If `whyIncorrect` needs a
fact that is not in the setup or in `requiredKnowledge`, the setup lacks that fact.

| Answer | `misconception` | `whyIncorrect` |
|---|---|---|
| `'The customer at 9:03'` | A saved change is visible to the next visitor. | At 9:03 the page still shows the copy of 9:00. |
| `'The customer at 9:14'` | The ten minutes start when the price changes. | The page makes copies at fixed times, so the new one comes at 9:10. |

- Invalid: `whyIncorrect: 'The study found the opposite.'` The player cannot know that from the setup.

## 4. The type of the thinking is not the look of the question

`intent.assessmentType` says what the player does: chooses, diagnoses, predicts. The look of the question is something
else: a chat message, a chart in words, a story of an outage, the `format` with its word budget, the `pattern` of a
planned situation. Choose them apart from each other.

- One type can have many looks. A diagnosis can be a bug report, a customer call or two log lines.
- One look can hold many types. An outage can ask for the cause, the next step or the result of a plan.
- Invalid: `assessmentType: 'practical-application'` because the setup is a story. If the player names a cause, it is `diagnosis`.

## 5. A changed fact changes the answer

This is the best test of a clue. Change one fact, keep the four answers, and see if the correct answer moves.

| | The setup says | Correct answer |
|---|---|---|
| First question | `'If you switch back, the old version can open each new booking.'` | Release to one clinic, and switch back after a problem |
| Its pair | `'If you switch back, the old version cannot open the new bookings.'` | Test a copy of the real bookings, and release next week |

If no changed fact moves the answer, the setup is decoration, or the key is general advice. You do not have to publish the
pair. When you do, the two questions need different question sentences, because a bank permits each sentence one time.

## 6. Harder comes from the situation, and not from obscure facts

Raise the level with one more constraint, a trade-off or two constraints that change each other. Do not raise it with a
rare term, an exact number, arithmetic, a surprising study or more text. The series in the examples file has one objective:

| Step | What the player weighs | Correct answer |
|---|---|---|
| 1. Junior | One constraint: nobody checked the list of receivers | Check the names on the list |
| 2. Mid | A trade-off: the sale ends tonight, a full check takes a day, and a mistake does little harm | Check 100 names, and send it tonight |
| 3. Senior | Constraints that interact: the email now shows home addresses, so a mistake does much harm and a quick check is too weak | Check 100 customers, and send the version without addresses |

Step 3 is hard, because the good answer of step 2 is now a wrong one. Each fact that it needs is in the setup.

- Invalid way to make step 3: `'What share of wrong receivers did the 2024 study measure?'`

An easy question is not a defect. A junior question can have a clue that most players see. But a question that any careful
reader solves with no software knowledge tests reading. Let most questions need knowledge that developers of the tier have.

## 7. The shortest form that says it

**Ask first if code, a log, a configuration or a table says the scenario in fewer words than prose.** If it does, use it.
Show only the lines that the answer needs, 12 at most, with real names, valid syntax and a message that the tool
really prints. A block has its own word count.

The first pair of `short-pairs.ts` needs 38 words of prose for this log:

```
$ pip install -r requirements.txt    # March
Successfully installed chart-kit-4.2.0 color-kit-2.1.0
$ pip install -r requirements.txt    # July
Successfully installed chart-kit-5.0.0
$ python app.py
ModuleNotFoundError: No module named 'color_kit'
```

No screen shows a block or a table yet, so such a question cannot enter a bank before QUIZ-1344. Until then, write prose for a
bank.

Then write the prose as you say it to a colleague at the next desk (`language-rules.md`). Delete each sentence that
changes no reasoning (`context-checklist.md`, section 9). The targets for the length are in `Three Formats` of `SKILL.md`.

## 8. The check before a review

1. Hide the key. Reach it from the setup, and write the steps in one or two sentences.
2. Remove the decisive clue. Two or more answers must now be defensible. If the key still wins, the clue is not the clue.
3. Defend each wrong answer. If an expert can win with it, add the condition that excludes it.
4. Say the takeaway in one sentence with no name of a study. If you cannot, the question teaches a statistic.
5. Read the setup one time, and name the decision that the question asks for. If you cannot, cut or split it.

**What a script sees.** `question-friction.mjs` fails a question of more than 10 words with no setup. `short-form-stats.mjs` fails one of 8 words or fewer,
in the short form only. Each other question passes both when its setup is gone. No script sees that a setup lost one necessary fact, because each sentence that stays is correct. Step 2 of
this list, the eval `catches-a-removed-fact` and the blind review find that.
