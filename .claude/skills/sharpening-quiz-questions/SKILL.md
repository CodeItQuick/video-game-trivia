---
name: sharpening-quiz-questions
description: "Use when writing, rewording or replacing multiple-choice questions in domain/src/*-questions/*.ts. Use it when a question reads unnaturally, feels like a textbook quiz, is too long, can be answered without software knowledge, or has silly wrong answers. Use it also when a player can guess the correct answer from its length, wording or tone."
---

# Sharpening Quiz Questions

**Write a realistic problem with one clue that decides it. Do not let the form of the answers show the key.**

The players are software developers. They must understand the question on the first read, and then think
about the software. Each minute that they spend on the wording is a minute that teaches nothing.

## What good looks like

This is question 78 of `domain/src/vibe-coding-questions/mid.ts`, in the Vibe Coding bank:

```
On Friday morning, you told an AI session to store money as integer cents. New sessions that
afternoon and on Monday used floats. Each session built a separate service and used one type
throughout.

What most likely explains the money types in all of these sessions?

a: A weekend model update changed the default number type
b: The rule fell out of the model's context window
c: The rule exists only in the first session's chat        <- the key
e: The model samples a number type again for each file
```

It works for five reasons:

- **It tests the subject of its bank.** The player must know how AI sessions keep and lose instructions. Knowledge of
  floats does not help.
- **It happens at work.** A developer had this problem, and wants the answer.
- **One clue decides it.** The type changes between sessions, and never inside one.
- **Each wrong answer is a real suspicion.** Each one does occur in some other case, and one fact here excludes it. The
  floats of Friday afternoon exclude the weekend update.
- **The form shows nothing.** The four answers have about the same length, grammar and confidence.

This question was in the same bank, and it does not belong there. You change an address, the page shows the old one, and an
`Age: 5400` header shows that a cache answered. It is realistic and has a good clue, but it tests HTTP caches. Nothing in it
is about building with AI. "An agent generated this app" at the start does not repair it.

## Write a question

1. **Name the knowledge of this bank that the answer needs.** Write it in one sentence. If the sentence fits another bank
   better, choose another problem. A planned situation can be off the subject too, so check it. The comment at the top of
   `domain/src/<area>-questions/<area>-categories.ts` says what the bank owns.
   Then search the four files of the bank for a question that already needs this knowledge. If one exists, choose other knowledge.
2. **Start from a decision, and not from a study.** Name what the developer must decide or find, and what a developer
   without the knowledge gets wrong. `docs/learning-objectives/` has planned ones for some areas.
3. **Pick the form that fits the decision.** Show code, a log, a diff, a configuration or a test result when it says the
   case better than prose. The player can find a bug, predict an output, choose a test, compare two fixes or say
   what the evidence does not show. Sometimes the code is correct, and the player must see that. Do not use the
   form of the question before it again.
4. **Write the clue.** It is the fact that makes the key better than each other answer. State a technical fact that
   changes the answer, such as a version or a deployment. A developer must not be able to reply "it depends".
5. **Write the question as you say it to a colleague.** "What bug does this SQL contain?", and not "Which bug is left for
   you to catch?". Use the normal term: "the pricing logic", and not "the part that calculates the price".
6. **Write three wrong answers that a developer proposes in a code review.** The player rejects each one with
   knowledge of the subject, and not because a sentence of the setup denies it. "You run it again with the same model and
   settings" removes the answer "the model and its settings" for a player who knows nothing.
7. **Delete what changes no reasoning.** That is usually the business, the names, the dates and the story.
8. **Read the evidence last.** If a claim in the ledger supports the key, correct what goes past it, and put the study
   in the explanation. The key never depends on a result that the player does not see.
9. **Write the explanation and the `intent`.** Start the explanation with the general idea. Then say which fact decides,
   why each wrong answer fails, and what to do next time.

The usual size is 25 to 40 words of setup, 5 to 10 words for each answer, and 60 to 85 words in total. Code does not
count. These are targets. Keep a necessary fact, also when it makes the question longer.

## Write a block, a table or a list

These go in the `setup` only. The question and the answers show them as plain text. Write the setup as a list of lines:

```ts
setup: [
    'The export job fails each night. Its log says:',
    '```log',
    '02:00:01 ERROR connect ECONNREFUSED 10.0.0.4:5432',
    '```',
    'Your team compares two caches:',
    '| Cache | Hit rate | After a restart |',
    '| --- | --- | --- |',
    '| In each server | 90% | Empty |',
    '| Shared | 60% | Full |',
    'Then this happens:',
    '1. A deploy restarts each server.',
    '2. The traffic doubles.',
].join('\n'),
```

- **Block:** name one of these languages after the first fence: `javascript`, `typescript`, `python`, `java`, `c`, `sql`,
  `html`, `css`, `bash`, `dockerfile`, `json`, `yaml`, `diff` or `log`. Use 12 lines at most. A phone shows about 35
  characters of a line. Do not mark the wrong line, and use a message that the tool really prints.
- **Table:** give each row the same number of cells, with no empty cell and no `|` inside a cell. Use four columns at most.
- **List:** number two steps or more from `1.`, with no gap.
- Use single quotes for the lines, because the citation script reads the source of the file.

The domain build fails on a block, a table or a list that it cannot read, and on a syntax error in JavaScript, TypeScript or
JSON. If the error is the subject of the question, write `hasSyntaxErrorOnPurpose: true` in the `intent`.

## Revise a file

Read each question one time, at the speed of a player, and give it a verdict before you edit:

- **Keep:** it works. Do not touch it.
- **Reword:** the problem is good and the words are not. Keep its objective and its key.
- **Replace:** the problem is off the subject of the bank or artificial, two answers are defensible, or the answer needs no software knowledge. Write a
  new question at the same position. A good replacement is better than a bent rewrite.

## Test each question before you finish

1. Remove the subject of the bank from the question, such as the AI. If the same knowledge still gives the key, the question
   is off the subject. Replace it.
2. Delete the clue. Two or more answers must now be defensible. If the key still wins, the clue does not decide.
3. Give it to a careful reader who knows no software and only matches words. Cross out each answer that the setup rules out
   for that reader. Two or more wrong answers must stay. If not, change those answers, or take the sentence out of the setup.
4. Defend each wrong answer as an expert. If you can win, replace that answer. Do not add a sentence that denies it.
5. Cover the question and read only the four answers. If one looks like the key, make the four equal.
6. Read it aloud. Replace each phrase that you do not say at work.

Then run these commands from the repository root:

```bash
npm run questions:check -- domain/src/<area>-questions
cd domain && npm test -- --run && npm run build && npm run lint
```

Correct each error. A warning is advice, so ignore one that makes the question worse, and say so in the report.

## Rules that the app needs

- A question has the answers `a`, `b`, `c` and `e`. `c` is always the key, and the app shuffles them.
- Never insert, delete or move a question. The evidence points at a position in the file.
- Do not use an em dash or an en dash. Do not give the key a colon that the other answers do not have.
- Keep `mmr` and two tags or more. Write an `explanation` and an `intent` for each question that you write or change.
- Work on one bank file, then stop. Report what you kept, reworded and replaced, and what you could not solve.

After this skill, `reviewing-question-clarity` gives each new or changed question to a reader who does not see the key.

## Read more only when you need it

| When | Read |
|---|---|
| Two rules ask for opposite edits | `docs/question-quality/precedence.md` |
| You write the `intent`, or edit a question that has one | `references/intent-and-identity.md` |
| The answers have one to five words, or you convert a file to that form | `references/short-form.md` |
| You choose the assessment type | `references/assessment-types.md` |
| You set the difficulty for a tier | `docs/question-quality/difficulty.md` |
| The wrong answers are weak | `references/distractor-rules.md` |
| The key needs a measured result | `references/scenario-and-calibration-rules.md` |
| The clue is hard to find | `references/drafting-a-puzzle.md` |
| A sentence is still unnatural | `references/language-rules.md` |
| You are not sure that a fact is necessary | `references/context-checklist.md` |
