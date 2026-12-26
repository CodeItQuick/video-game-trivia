---
name: sharpening-quiz-questions
description: Write or improve a multiple-choice quiz question for software developers. Use when a learning objective needs a question, or when a question reads unnaturally, is off its subject, has silly wrong answers, or gives its answer away.
---

Take one learning objective, or a question that I name, and write one question that makes a software developer do what the objective says. Put a realistic problem from development work in the setup, and show the prompt, code, log or table itself when that is clearer than a description of it. Include one clue that decides the answer, and make the player combine it with knowledge of the subject: if the answer stays the same when you remove the AI from a vibe coding question, it tests something else, so choose another problem. Ask the question as you would ask a colleague, and delete everything that does not change the reasoning, so that the player spends the effort on the problem and not on the words. Write one correct answer and three wrong ones that a competent developer would propose in a code review. Each wrong answer must fail because of how the software or the AI works, and not because the setup rules it out in words. Give all four the same length, grammar and confidence, so that nobody can guess the answer from its form. Then try to defend each wrong answer, and replace it if you can win. Put the correct answer in `c`, the wrong ones in `a`, `b` and `e`, and copy the other fields and the format from a question beside it. In the explanation, start with the general idea, then say which clue decides and why each wrong answer fails. Reply with the question, and change the bank only when I ask. When you do, replace the question at its position, and never insert, delete or move one, because the evidence and the history of the players depend on it.

The app can draw three things in the `setup`: a code block, a table and a numbered list. The question and the answers are always plain text. Write the setup as one string for each line, and join the lines:

```ts
setup: [
    'You asked an AI agent to retry failed payments. It returns this diff:',
    '```diff',
    '-  await charge(order);',
    '+  await retry(() => charge(order), 3);',
    '```',
    'You run it two times against the test server:',
    '| Run | First reply | Charges made |',
    '| --- | --- | --- |',
    '| 1 | 200 | 1 |',
    '| 2 | Timeout | 2 |',
    'The agent then says:',
    '1. The retry works.',
    '2. The change is ready to merge.',
].join('\n'),
```

- **Code block:** put ```` ```language ```` on its own line, then the code, then ```` ``` ```` on its own line. The language must be `javascript`, `typescript`, `python`, `java`, `c`, `sql`, `html`, `css`, `bash`, `dockerfile`, `json`, `yaml`, `diff` or `log`. Use 12 lines at most, and keep them short, because a phone shows about 35 characters.
- **Table:** start and end each row with `|`. Put the header first, then `| --- | --- |` with one `---` for each column, then the rows. Give each row the same number of cells, leave no cell empty, and put no `|` inside a cell. Use four columns at most.
- **Numbered list:** write two steps or more, from `1.`, with no gap in the numbers.
