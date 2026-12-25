import { describe, expect, it } from 'vitest';
import { setupProblems } from '../scripts/checks/setup-check.js';

const which = { question: 'Which one?', a: 'a', b: 'b', c: 'c', e: 'e' };
const intent = { learningObjective: 'Find the error', assessmentType: 'diagnosis', intendedAudience: 'a developer', requiredKnowledge: [], essentialContext: [], evidenceClaimIds: [] };
const problemsOf = (question: object) => setupProblems([{ file: 'x-questions/a.ts', questions: [which, { ...which, ...question }] }]);
const UNREAD = 'x-questions/a.ts #2: a block of the setup does not close, or it names no known language. The languages are javascript, typescript, python, java, c, sql, html, css, bash, dockerfile, json, yaml, diff, log';

describe('setupProblems', () => {
    it.each([
        ['JavaScript', '```javascript\nconst total = await sum(items);\nreturn <b>{total}</b>;\n```'],
        ['TypeScript', '```typescript\nconst total: number = <number>sum(items);\n```'],
        ['JSON', '```json\n{ "retries": 3 }\n```'],
        ['a log, which has no parser', '```log\n} 02:00:01 ECONNREFUSED {\n```'],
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

    it('names a block in an answer', () => {
        const problems = problemsOf({ b: '```json\n{}\n```' });

        expect(problems).toEqual(['x-questions/a.ts #2: the question or an answer holds a block, and only the setup can hold one']);
    });
});
