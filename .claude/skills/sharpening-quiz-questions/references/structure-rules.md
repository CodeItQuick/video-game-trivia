# Structure rules

Read this file before you write or reword a question. QUIZ-1205 wrote it.

The Stem Rules of `SKILL.md` limit the length of a sentence. These rules are
about what the question asks. A player must know what a question asks before
they read an answer.

These rules are requirements 3 and 4, sufficient information and comprehension,
of `docs/question-quality/precedence.md`.

## Contents

1. The setup gives the circumstances before the question
2. One task and one main objective
3. The question names what it wants
4. The constraints that matter, and no second problem
5. Clear with the answers hidden
6. Both sides, the wanted outcome, or the symptoms
7. Each sentence of a setup adds a fact
8. Code, a log or a configuration goes in a block
9. A comparison of values goes in a table, and an order of events goes in a list

## 1. The setup gives the circumstances before the question

Put the circumstances in `setup`, and the question in `question`. The player
reads the facts first, and then learns what to do with them.

- Valid: `setup: 'A deploy fails at the database migration step. The earlier steps passed.'` with `question: 'What do you check first?'`
- Invalid: `question: 'What do you check first when a deploy fails, if the failure is at the database migration step and the earlier steps passed?'`

## 2. One task and one main objective

A question asks for one thing, and it tests one objective. If the word "and"
joins two requests, write two questions or delete one request.

- Valid: `question: 'Which test do you write first?'`
- Invalid: `question: 'Which test do you write first, and how do you name it?'`

## 3. The question names what it wants

A question asks for one of five things: a decision, a prediction, a diagnosis, a
measurement or a conclusion from evidence. Use a word that says which one. "What about this?" and "What is
true?" do not.

| The question wants | Valid question |
|---|---|
| A decision | `'Which change do you make first?'` |
| A prediction | `'What happens to the error rate?'` |
| A diagnosis | `'What is the most likely cause?'` |
| A measurement | `'How much review time do you reserve?'` |
| A conclusion from evidence | `'What does this result support?'` |

- Invalid: `question: 'What is true about this pipeline?'`

## 4. The constraints that matter, and no second problem

State each limit that changes the answer: the time, the budget, the team size,
the thing that the team cannot change. Do not add a second problem that the
answers do not solve.

- Valid: `setup: 'You have one day before the release. The test suite takes four hours.'` with `question: 'Which tests do you run?'`
- Invalid: `setup: 'The release is soon. The suite is slow, and the staging database is also out of date.'` with `question: 'Which tests do you run?'`

The invalid setup gives no time limit, so each answer can be correct. It also
adds the staging database, which no answer is about.

## 5. Clear with the answers hidden

Cover the four answers. Read the setup and the question. You must be able to
say what kind of answer is correct, and a second reader must say the same thing.
If the question has a meaning only after you read the answers, write the missing
words into the question.

- Valid: `question: 'How many of the ten flaky tests can one rerun miss?'` With the answers hidden, the reader knows that the answer is a quantity.
- Invalid: `question: 'What about the flaky tests?'` With the answers hidden, the reader cannot tell if the answer is a cause, an action or a number.

## 6. Both sides, the wanted outcome, or the symptoms

- A comparison names both sides.
  - Valid: `'Which reaches your users sooner: one large change or five small ones?'`, with the times in the setup
  - Invalid: `'Are small changes better?'`
- A recommendation names the outcome that is wanted.
  - Valid: `'Which change most reduces the time from commit to release?'`
  - Invalid: `'Which change is best?'`
- A diagnosis gives the symptoms.
  - Valid: `setup: 'The page loads in two seconds on a laptop and in nine seconds on a phone.'` with `question: 'What is the most likely cause?'`
  - Invalid: `setup: 'The page is slow.'` with `question: 'What is the most likely cause?'`

## 7. Each sentence of a setup adds a fact

Read the setup one sentence at a time. Delete a sentence, and ask if the answer
or its difficulty changes. If nothing changes, the sentence stays deleted. A
scenario that adds no fact is decoration.

- Valid: `setup: 'Your team reviews each change. A review of more than 400 lines takes two days.'`
- Invalid: `setup: 'It is Monday morning at a busy startup. Your team reviews each change. A review of more than 400 lines takes two days.'`

Never delete the decisive clue, also when it makes the question easier
(`drafting-a-puzzle.md`). Do not delete a sentence that gives a fact that the answer needs. The context
checklist in `context-checklist.md` lists those facts.

## 8. Code, a log or a configuration goes in a block

Use a block when the player must read the thing itself: a line of code, a message of a tool, a
value of a configuration. A developer reads four lines of a log faster than a paragraph about them.
Keep prose when one short sentence says the same fact, or when the answer does not depend on the lines.

A setup stays one string. In a bank file, write it as a list of lines, so that a person can read it:

```ts
setup: [
    'The export job fails each night. Its log says:',
    '```log',
    '02:00:01 ERROR connect ECONNREFUSED 10.0.0.4:5432',
    '```',
    'The database restarts at 02:00.',
].join('\n'),
```

- Name the language after the first fence: `javascript`, `typescript`, `python`, `java`, `c`, `sql`,
  `html`, `css`, `bash`, `dockerfile`, `json`, `yaml`, `diff` or `log`. `BLOCK_LABELS` in
  `domain/src/setup-parts.ts` holds this list.
- Put a block in the setup only. The question and the answers show no block.
- Use single quotes for the lines, because the script for the citations reads the source of the file.
- Keep only the lines that the answer needs, and 12 lines at most. Rule QQ038 warns above that.
- Keep each line short. A phone shows about 35 characters, and the player scrolls to read the rest.
- Use real names and real conventions: `orderTotal`, and not `foo`. Use the true format of the tool.
- Write a message that the tool really prints. If you can, run the tool and copy its output.
- Tell the player in prose what the block is. Do not also say in prose what its lines say.
- Do not mark the wrong line, and do not explain it in a comment of the code.

The domain build parses a block of JavaScript, TypeScript or JSON, and fails on a syntax error. Read a block
of another language yourself, because no check parses it. If the error is the subject of the question, write
`hasSyntaxErrorOnPurpose: true` in the `intent`. The build then fails if the block has no error.

- Valid: the setup above. The player reads the refused port in the log.
- Invalid: `setup: 'The log has a line from one second after 02:00 that says that the connection to port 5432 was refused.'`
- Invalid: a log of 30 lines, with 28 lines that no answer needs.

## 9. A comparison of values goes in a table, and an order of events goes in a list

Use a table when the player compares two things or more on two values or more. Use a list when the
answer depends on the order of three events or more. Keep prose when one sentence says the same thing.
Write a list of lines with `.join('\n')`, as in rule 8:

```ts
setup: [
    'Your team compares two caches:',
    '| Cache | Hit rate | After a restart |',
    '| --- | --- | --- |',
    '| In each server | 90% | Empty |',
    '| Shared | 60% | Full |',
    'Then this happens:',
    '1. A deploy restarts each server.',
    '2. The traffic doubles.',
    '3. The database stops.',
].join('\n'),
```

- Start and end each line of a table with `|`. The first line is the header, and the second line is `| --- | --- |`.
- Give each row the same number of cells as the header. A cell is never empty, and it cannot hold a `|`.
- The first cell names its row, because a screen reader reads it before each value of the row.
- Use four columns or fewer, and short cells. A phone shows three columns, and the player scrolls to read the rest.
- Put the unit in each cell or in the header: `90%`, and not `90`.
- Number the steps `1.`, `2.`, `3.` with no gap. Write two steps or more, and one full sentence for each.
- Do not say the result in the last step when the question asks for it.
- Put a table and a list in the setup only.

The domain build fails on a malformed table or list. The cells have their own word count, as a block has. The
steps count as prose, without their numbers.

- Valid: `security-questions/penetration-tester.ts#87` compares three times in a table. `api-design-questions/api-developer.ts#10` gives four steps of two requests.
- Invalid: `setup: 'The first cache hits 90% and is empty after a restart, and the second hits 60% and is full.'` The player keeps four values in memory.
- Invalid: a table with one row, or a list of facts that have no order.
