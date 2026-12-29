# The formats of a setup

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

For a code block, put ```` ```language ```` on its own line, then the code, then ```` ``` ```` on its own line. The language must be `javascript`, `typescript`, `python`, `java`, `c`, `sql`, `html`, `css`, `bash`, `dockerfile`, `json`, `yaml`, `diff` or `log`. Use 12 lines at most, and keep them short, because a phone shows about 35 characters.

For a table, start and end each row with `|`. Put the header first, then `| --- | --- |` with one `---` for each column, then the rows. Give each row the same number of cells, leave no cell empty, and put no `|` inside a cell. Use four columns at most.

For a numbered list, write two steps or more, from `1.`, with no gap in the numbers.
