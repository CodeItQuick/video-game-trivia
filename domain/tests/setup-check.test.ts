import { describe, expect, it } from 'vitest';
import { setupProblems } from '../scripts/checks/setup-check.js';

const which = { question: 'Which one?', a: 'a', b: 'b', c: 'c', e: 'e' };
const intent = { learningObjective: 'Find the error', assessmentType: 'diagnosis', intendedAudience: 'a developer', requiredKnowledge: [], essentialContext: [], evidenceClaimIds: [] };
const problemsOf = (question: object) => setupProblems([{ file: 'x-questions/a.ts', questions: [which, { ...which, ...question }] }]);
const UNREAD = 'x-questions/a.ts #2: a block of the setup does not close, or it names no known language. The languages are javascript, typescript, python, java, c, sql, html, css, bash, dockerfile, json, yaml, diff, log';
const MALFORMED_TABLE = 'x-questions/a.ts #2: a table of the setup is malformed. It needs a header, a line such as | --- | --- |, and one row or more. Each line starts and ends with |, and has the same number of cells';
const MALFORMED_LIST = 'x-questions/a.ts #2: a list of the setup is malformed. It needs two items or more, with the numbers 1., 2., 3. and no gap';
const NOT_IN_SETUP = 'x-questions/a.ts #2: the question or an answer holds a block, a table or a list, and only the setup can hold one';

describe('setupProblems', () => {
    it.each([
        ['JavaScript', '```javascript\nconst total = await sum(items);\nreturn <b>{total}</b>;\n```'],
        ['TypeScript', '```typescript\nconst total: number = <number>sum(items);\n```'],
        ['JSON', '```json\n{ "retries": 3 }\n```'],
        ['a log, which has no parser', '```log\n} 02:00:01 ECONNREFUSED {\n```'],
        ['a table and a list', 'Two plans:\n| Plan | Cost |\n| --- | --- |\n| A | $5 |\nThen:\n1. A deploy starts.\n2. It fails.'],
        ['a pipe and a number inside a sentence', 'The code says `a || b`, and it took 3.5 seconds. Then 2. x ran.'],
        ['the rows and the steps of a log', '```log\n| a |\n4. four\n```'],
    ])('accepts %s', (_, setup) => {
        const problems = problemsOf({ setup });

        expect(problems).toEqual([]);
    });

    it.each([
        ['JavaScript', '```javascript\nconst total = ;\n```', 'x-questions/a.ts #2: the javascript block of the setup has a syntax error: Expression expected.'],
        ['a type in JavaScript', '```javascript\nconst total: number = 1;\n```', 'x-questions/a.ts #2: the javascript block of the setup has a syntax error: Type annotations can only be used in TypeScript files.'],
        ['TypeScript', '```typescript\nfunction sum( {\n```', "x-questions/a.ts #2: the typescript block of the setup has a syntax error: '}' expected."],
        ['JSON', '```json\n{ "retries": }\n```', `x-questions/a.ts #2: the json block of the setup has a syntax error: Unexpected token '}', "{ "retries": }" is not valid JSON`],
    ])('names a syntax error of %s', (_, setup, problem) => {
        const problems = problemsOf({ setup });

        expect(problems).toEqual([problem]);
    });

    it('accepts a syntax error that the intent says is on purpose', () => {
        const problems = problemsOf({ setup: '```json\n{ "retries": }\n```', intent: { ...intent, hasSyntaxErrorOnPurpose: true } });

        expect(problems).toEqual([]);
    });

    it.each([
        ['a block that parses', '```json\n{ "retries": 3 }\n```'],
        ['no block', 'Your service retries.'],
    ])('names an intent that speaks of a syntax error, with %s', (_, setup) => {
        const problems = problemsOf({ setup, intent: { ...intent, hasSyntaxErrorOnPurpose: true } });

        expect(problems).toEqual(['x-questions/a.ts #2: the intent has hasSyntaxErrorOnPurpose, and no block of the setup has a syntax error that the build can find']);
    });

    it.each([
        ['never closes', '```log\n02:00 start'],
        ['never closes, before another block', '```log\n02:00 start\n```json\n{}\n```'],
        ['names no language', '```\n02:00 start\n```'],
        ['names an unknown language', '```cobol\nSTOP RUN.\n```'],
        ['stands inside a line', 'The log says ```log 02:00 start```'],
    ])('names a block that %s', (_, setup) => {
        const problems = problemsOf({ setup });

        expect(problems).toEqual([UNREAD]);
    });

    it('names an empty block', () => {
        const problems = problemsOf({ setup: '```log\n\n```' });

        expect(problems).toEqual(['x-questions/a.ts #2: a block of the setup is empty']);
    });

    it.each([
        ['a block', '```json\n{}\n```'],
        ['a table', '| a |\n| --- |\n| 1 |'],
        ['a list', '1. one\n2. two'],
    ])('names %s in an answer', (_, b) => {
        const problems = problemsOf({ b });

        expect(problems).toEqual([NOT_IN_SETUP]);
    });

    // QUIZ-1345.
    it.each([
        ['a row with too few cells', '| Plan | Cost |\n| --- | --- |\n| A |'],
        ['no line below the header', '| Plan | Cost |\n| A | $5 |'],
        ['a row with no first pipe', '| Plan | Cost |\n| --- | --- |\n| A | $5 |\nB | $6 |'],
        ['a row with no last pipe', '| Plan | Cost |\n| --- | --- |\n| A | $5 |\n| B | $6'],
        ['a row with a space before it', '| Plan | Cost |\n| --- | --- |\n| A | $5 |\n  | B | $6 |'],
    ])('names a table that has %s', (_, setup) => {
        const problems = problemsOf({ setup });

        expect(problems).toEqual([MALFORMED_TABLE]);
    });

    it.each([
        ['a header', '| Plan | |\n| --- | --- |\n| A | $5 |'],
        ['a row', '| Plan | Cost |\n| --- | --- |\n| A | |'],
    ])('names an empty cell of %s', (_, setup) => {
        const problems = problemsOf({ setup });

        expect(problems).toEqual(['x-questions/a.ts #2: a cell of a table is empty. Write a word such as none']);
    });

    it.each([
        ['a gap', '1. one\n3. three'],
        ['one item', 'It fails:\n1. one'],
        ['a space before an item', '1. one\n2. two\n 3. three'],
    ])('names a list that has %s', (_, setup) => {
        const problems = problemsOf({ setup });

        expect(problems).toEqual([MALFORMED_LIST]);
    });
});
