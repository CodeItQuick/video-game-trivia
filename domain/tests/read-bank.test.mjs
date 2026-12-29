import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { bankFolders, readBanks, readBankText } from '../scripts/read-bank.mjs';

const ROOT = path.join(import.meta.dirname, '..', '..');
const FIXTURES = path.join(ROOT, 'domain/tests/fixtures/questions');

const answers = "a: 'one', b: 'two', c: 'three', e: 'four'";

describe('readBankText', () => {
    it('reads single quotes, double quotes, quoted keys, a template and a joined string', () => {
        const text = `const questions = [
            { question: 'What isn\\'t it?', a: "one", b: \`two\`, c: 'thr' +
                'ee', e: 'four' },
            { "question": "Which?", "a": "one", "b": "two", "c": "three", "e": "four" },
        ];
        export default questions;`;

        const read = readBankText(text);

        expect(read).toEqual({
            kind: 'bank',
            questions: [
                { question: "What isn't it?", a: 'one', b: 'two', c: 'three', e: 'four' },
                { question: 'Which?', a: 'one', b: 'two', c: 'three', e: 'four' },
            ],
        });
    });

    // QUIZ-1344. A line of code can start with `export const`, because its line of the bank starts with a quote.
    it('reads a setup with a block that is a list of lines', () => {
        const text = `const questions = [{
            setup: [
                'The module says:',
                '\`\`\`javascript',
                'export const retries = 3;',
                '\`\`\`',
            ].join('\\n'),
            question: 'Which?', ${answers} }];
        export default questions;`;

        const read = readBankText(text);

        expect(read.questions[0].setup).toBe('The module says:\n```javascript\nexport const retries = 3;\n```');
    });

    it('reads a list with a type, a type import and a byte order mark', () => {
        const text = `\u{FEFF}import type { Raw } from './raw.js';\nconst questions: Raw[] = [{ question: 'Which?', ${answers} }];\nexport default questions;`;

        const read = readBankText(text);

        expect(read.questions).toEqual([{ question: 'Which?', a: 'one', b: 'two', c: 'three', e: 'four' }]);
    });

    it('reads a list that a file exports by name', () => {
        const read = readBankText(`export const examples = [{ question: 'Which?', ${answers} }];`);

        expect(read.questions).toHaveLength(1);
    });

    it('calls a file with no question none', () => {
        const read = readBankText("export const AREA_CATEGORIES = ['One', 'Two'];");

        expect(read).toEqual({ kind: 'none', questions: [] });
    });

    it('calls items with no key a survey', () => {
        const read = readBankText("export default [{ question: 'I finish what I start.', factor: 'ownership' }];");

        expect(read).toEqual({ kind: 'survey', questions: [] });
    });

    it('throws on a question that no export holds', () => {
        expect(() => readBankText(`const questions = [{ question: 'Which?', ${answers} }];`))
            .toThrow('it holds a question, but it exports no list in which each item has a question');
    });

    it('names the item of a list that has no text in the question', () => {
        expect(() => readBankText(`export default [{ question: 'Which?', ${answers} }, { ${answers} }];`))
            .toThrow('question #2 has no text in the question');
    });

    it.each([
        ['a number', `[{ question: 42, ${answers} }]`, 1],
        ['spaces', `[{ question: ' ', ${answers} }]`, 1],
        ['an empty place in the list', `[{ question: 'Which?', ${answers} },, { question: 'What?', ${answers} }]`, 2],
    ])('names the position of a question that is %s', (_, list, position) => {
        expect(() => readBankText(`export default ${list};`)).toThrow(`question #${position} has no text in the question`);
    });

    it('throws on a second list that it cannot read', () => {
        const text = `export const easy = [{ question: 'Which?', ${answers} }];\nexport default [{ qestion: 'What?', ${answers} }];`;

        expect(() => readBankText(text)).toThrow('it exports two lists of questions, and a bank file holds one');
    });

    it('reads a setup that holds the word exported in code', () => {
        const read = readBankText(`export default [{ setup: 'It does exported.total = 1.', question: 'Which?', ${answers} }];`);

        expect(read.questions).toHaveLength(1);
    });

    it('throws on two lists of questions in one file', () => {
        const text = `export const easy = [{ question: 'Which?', ${answers} }];\nexport default [{ question: 'What?', ${answers} }];`;

        expect(() => readBankText(text)).toThrow('it exports two lists of questions, and a bank file holds one');
    });

    it('reads one list that a file exports two times', () => {
        const text = `export const all = [{ question: 'Which?', ${answers} }];\nexport default all;`;

        const read = readBankText(text);

        expect(read.questions).toHaveLength(1);
    });

    it('keeps an import line inside a template', () => {
        const text = `// A bank.\nimport { topic } from './topic.js';\nexport default [{ setup: \`Code:\nimport fs from 'fs';\`, question: 'Which?', ${answers} }];`;

        const read = readBankText(text);

        expect(read.questions[0].setup).toBe("Code:\nimport fs from 'fs';");
    });

    it('throws on an export line inside a template, which it cannot keep', () => {
        const text = `export default [{ setup: \`Code:\nexport default run;\`, question: 'Which?', ${answers} }];`;

        expect(() => readBankText(text)).toThrow('a question holds a line of code that starts with an export');
    });

    it.each([
        ['a constant that the file does not define', "{ setup: SETUP, question: 'What?' }", 'line 5: SETUP is not defined'],
        ['a missing comma', "{ setup: 'It fails.' question: 'What?' }", "line 5: Expected ',', got 'ident'"],
    ])('names the line of %s', (_, question, message) => {
        const text = `import { topic }\n    from './topic.js';\nexport default [\n    { question: 'Which?', ${answers} },\n    ${question},\n];`;

        expect(() => readBankText(text)).toThrow(message);
    });

    it('throws on a question with an answer that is not a text, and names its position', () => {
        const text = `export default [{ question: 'Which?', ${answers} }, { question: 'What?', a: 'one', b: 2, c: 'three' }];`;

        expect(() => readBankText(text)).toThrow('question #2 has no text in the answer b, e');
    });
});

describe('readBanks', () => {
    it('gives the place, the answers and the intent of a question, each in its own field', () => {
        const file = path.join(FIXTURES, 'reviewed-questions.ts');

        const { banks } = readBanks(file);

        expect(banks[0].questions).toHaveLength(10);
        expect(banks[0].questions[0]).toMatchObject({
            bank: 'questions',
            file,
            index: 1,
            setup: 'A meta-analysis of studies from 2019 to 2025 pools 27 effect sizes on how AI coding assistance changes developer productivity.',
            question: 'Where was the productivity effect larger?',
            tags: ['Productivity & Measurement', 'Measurement'],
            intent: { assessmentType: 'evidence-interpretation' },
        });
        expect(banks[0].questions[0].options).toEqual({
            a: 'Enterprise settings', b: 'Open-source settings', c: 'Controlled experiments', e: 'Production deployments',
        });
        expect(banks[0].questions[0].explanation).toContain('found a moderate effect, g = 0.33');
    });

    it('names each survey of a folder', () => {
        const folder = bankFolders(ROOT).find(one => one.endsWith('leadership-questions'));

        const { banks, surveys } = readBanks(folder);

        expect(banks).toEqual([]);
        expect(surveys.map(file => path.basename(file))).toEqual([
            'analytical-intuitive.ts', 'assertive-collaborative.ts', 'directive-facilitative.ts', 'task-people.ts',
        ]);
    });
});
