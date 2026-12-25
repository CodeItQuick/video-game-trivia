# How to add a rule

A rule is one file in `rules/`. The runner finds it, so you edit no shared file. Use
three new files, all with the same name:

| File | Holds |
|---|---|
| `domain/scripts/question-rules/rules/<name>.mjs` | The rules of one ticket, with two examples each |
| `domain/scripts/question-rules/rules/<name>.json` | The severity, the defect category of [precedence.md](../../../docs/question-quality/precedence.md), the word lists, the thresholds and the accepted questions |
| `domain/tests/question-rules/<name>.test.mjs` | The edge cases |

`<name>` is `qq025` for one rule, or a subject such as `numeric-answers` for the rules of one
ticket. Put a function that two of your rules share in the same file.

## Steps

1. Copy the three templates below, and change them.
2. Run your rule on all banks: `node domain/scripts/question-rules.mjs --rule QQ099`.
3. Read a sample of the issues. If an issue is false, change the rule and not the bank.
4. Run it on the fixtures: `node domain/scripts/question-rules.mjs --rule QQ099 docs/question-quality/fixtures/*.ts`.
   No issue on `rule-exceptions.ts` can repeat a false flag that the file names.
5. Measure it on the regression set: `node domain/scripts/measure-rules.mjs`. If it flags a good question,
   read that question first. When you accept the result, run it again with `--save`.
6. Run the tests: `cd domain && npx vitest run tests/question-rules`.
7. Run the linter: `cd domain && npx eslint --quiet scripts tests/question-rules`.

Steps 6 and 7 need `npm ci` in `domain/`. The command itself needs no package.

## Template: `rules/qq099.mjs`

```js
// QQ099: an answer ends with a question mark. QUIZ-0000.
import { DISPLAYED } from '../../read-bank.mjs';

const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', e: 'An empty list' };

function checkQuestion({ options }, settings) {
    const slots = DISPLAYED.filter(slot => options[slot].endsWith(settings.mark));
    return slots.map(slot => ({ field: slot, message: `the answer '${options[slot]}' ends with '${settings.mark}'` }));
}

export const rules = [{
    id: 'QQ099',
    title: 'An answer ends with a question mark',
    passes: { ...base, c: 'A new value' },
    fails: { ...base, c: 'A new value?' },
    checkQuestion,
}];
```

## Template: `rules/qq099.json`

```json
{
    "severity": { "QQ099": "Warning" },
    "category": { "QQ099": "distractor-quality" },
    "settings": { "mark": "?" },
    "accepted": []
}
```

## Template: `tests/question-rules/qq099.test.mjs`

```js
import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [rule] = await loadRules(['QQ099']);
const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', c: 'A new value', e: 'An empty list' };

it('names the field and the text of an answer that ends with a question mark', () => {
    const issues = issuesOf(rule, { ...base, b: 'An error?' });

    expect(issues).toEqual([{ index: 1, field: 'b', message: "the answer 'An error?' ends with '?'" }]);
});
```

`examples.test.mjs` already runs `passes` and `fails` of each rule. Your test holds the
edge cases: a value at the limit, and text that looks like the defect and is not one.

## What a rule receives

A question has these fields: `bank`, `file`, `index`, `setup`, `question`, `format`, `options`,
`explanation`, `tags`, `intent` and `raw`. `options` holds the answers `a`, `b`, `c` and `e`, and
the key is `c`. `setup` and `explanation` are `''` when the question has none. The types are in
`../read-bank.d.mts`.

`settings` is the `settings` object of your JSON file. All rules of one file share it.

## What a rule gives

| Function | Input | Result |
|---|---|---|
| `checkQuestion` | One question, `settings` | A list of `{ field, message }` |
| `checkBank` | All questions of one bank, `settings` | A list of `{ question, field, message }` |
| `report` | All checked questions, `settings` | An object of names and values, such as `{ 'keys with a qualifier': '31%' }` |

A rule needs `checkQuestion` or `checkBank`. It can have both. `report` is optional.

- An issue with `isReview: true` has the severity Review, whatever the configuration says. Use it when one
  rule finds a clear defect and also a case that only a reader can judge.
- `field` is `setup`, `question`, `a`, `b`, `c`, `e`, `explanation`, `tags` or `intent`.
- `message` quotes the text that is wrong, so a reader does not open the bank.
- `passes` and `fails` are one question each. For a `checkBank` rule, each one is a list of questions.
- A rule is a pure function. It reads no clock, no random number and no network, and it changes no text.
- `checkBank` reads the questions that the command loads. For a file target, that is one file and not the folder.

## The severity

| Severity | Use it when | Exit code |
|---|---|---|
| `Error` | The question is wrong, and no reader has to decide | 1 |
| `Warning` | The question is probably wrong | 0 |
| `Review` | A reviewer has to read the question | 0 |

## Accept one question

Put an entry in `accepted` of the JSON file. The report shows the reason. A change to the
question sentence ends the acceptance.

```json
{ "rule": "QQ099", "file": "domain/src/devops-questions/rookie.ts", "question": "The exact question sentence", "reason": "Why the issue is false here" }
```

## Reuse a measure

Import these. Do not write them again.

| Need | Import |
|---|---|
| Word count, format and budgets | `.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs` |
| Length of the key against the wrong answers | `keyLength` of `answer-length-stats.mjs` in the same folder |
| Sentences of a text, and the words, commas and clauses of a sentence | `sentencesOf` and `countsOf` of `stem-stats.mjs` in the same folder |
| The blocks and the tables of a text | `STRUCTURED` of `word-budgets.mjs`, as above |
| The four answer letters | `DISPLAYED` of `domain/scripts/read-bank.mjs` |
| The numbers and the ranges of an answer | `quantitiesOf` of `rules/numeric-answers.mjs` |
| The ledger claims that key a question | `keyClaims` of `rules/ledger-numbers.mjs` |

The ids QQ027, QQ028, QQ029, QQ031 and QQ037 are in use in `domain/scripts/check-questions.ts`, and QQ030
in `compare-objectives.mjs` of the `reviewing-question-clarity` skill. QQ034, QQ035 and QQ036 are in use in
`domain/scripts/check-reviews.mjs`. A rule that gives an Error needs a line in `REPAIRS` of
`domain/scripts/question-findings.mjs`.
