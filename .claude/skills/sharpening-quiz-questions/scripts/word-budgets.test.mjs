import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
    answerReasons, exceptionFor, formatOf, formatReasons, loadBudgets, proseWords, setupReasons, sortReasons, structuredWords, totalReasons, totalWords,
} from './word-budgets.mjs';

import { BUDGETS, question, REVIEW, words } from './test-support.mjs';

const PARENT = mkdtempSync(join(tmpdir(), 'word-budgets-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

function budgetsFileWith(exceptions) {
    const file = join(mkdtempSync(join(PARENT, 'budgets-')), 'budgets.json');
    writeFileSync(file, JSON.stringify({ ...BUDGETS, exceptions }));
    return file;
}

test('the configuration holds the numbers of section 1 and criterion 2.2 of E106', () => {
    const { setupWords, totalWords: total, quizWords, readingGrade, formats } = loadBudgets();

    assert.deepEqual({ setupWords, total, quizWords, readingGrade, formats }, {
        setupWords: { targetMin: 25, targetMax: 40, limit: 60 },
        total: { targetMin: 60, targetMax: 85, limit: 100 },
        quizWords: { questions: 10, targetMin: 600, targetMax: 850 },
        readingGrade: { targetMin: 8, targetMax: 10 },
        formats: {
            short: {
                answerWords: { targetMin: 1, targetMax: 5, limit: 15 },
                questionWords: { max: 10, maxWithNoSetup: 10 },
            },
            standard: {
                answerWords: { targetMin: 5, targetMax: 10, limit: 15 },
                questionWords: { max: 25, maxWithNoSetup: 10 },
            },
            scenario: {
                answerWords: { targetMin: 5, targetMax: 10, limit: 15 },
                questionWords: { max: 25, maxWithNoSetup: 10 },
            },
        },
    });
});

test('a text counts its prose, and its code and tables apart', () => {
    const text = 'The deploy fails:\n```yaml\nneeds: build\nif: always()\n```\nThe runs differ.\n| Run | Result |\n|---|---|\n| 1 | green |\n';

    assert.equal(proseWords(text), 6);
    assert.equal(structuredWords(text), 8);
});

test('a step of a list counts as prose, and its number does not', () => {
    const text = 'This happened:\n1. A deploy starts.\n2. It fails 3. times.';

    assert.equal(proseWords(text), 9);
    assert.equal(structuredWords(text), 0);
});

test('a text with no block has no structured words', () => {
    assert.equal(structuredWords('Your `test` passes alone.'), 0);
    assert.equal(proseWords('Your `test` passes alone.'), 4);
});

test('an absent setup has no words', () => {
    assert.equal(proseWords(undefined), 0);
    assert.equal(structuredWords(undefined), 0);
});

test('a log of 200 words gives a setup no warning', () => {
    const setup = `The build fails.\n\`\`\`\n${words(200)}\n\`\`\``;

    assert.deepEqual(setupReasons(question({ setup }), BUDGETS), []);
    assert.deepEqual(totalReasons(question({ setup }), BUDGETS), []);
});

test('a question with no format and answers of three words or fewer is short form', () => {
    const shortest = question({ options: { a: 'One', b: 'One two', c: 'One two three', e: 'One' } });

    assert.equal(formatOf(shortest, BUDGETS), 'short');
});

test('a question with no format and one answer of four words is standard', () => {
    const longer = question({ options: { a: 'One', b: 'One two', c: 'One two three four', e: 'One' } });

    assert.equal(formatOf(longer, BUDGETS), 'standard');
});

test('a stated format wins over the answer lengths', () => {
    const stated = question({ format: 'scenario' });

    assert.equal(formatOf(stated, BUDGETS), 'scenario');
});

test('an unknown format is flagged, and the question is measured as if none was stated', () => {
    const unknown = question({ format: 'essay' });

    assert.equal(formatOf(unknown, BUDGETS), 'short');
    assert.deepEqual(formatReasons(unknown, BUDGETS), [
        { level: 'flag', text: "unknown format 'essay' (use one of short, standard, scenario)" },
    ]);
});

test('an unknown format with long answers is measured as standard', () => {
    const unknown = question({ format: 'essay', options: { a: words(12), b: words(12), c: words(12), e: words(12) } });

    assert.equal(formatOf(unknown, BUDGETS), 'standard');
});

test('a format with the name of an object property is unknown', () => {
    const inherited = question({ format: 'constructor' });

    assert.equal(formatOf(inherited, BUDGETS), 'short');
    assert.deepEqual(formatReasons(inherited, BUDGETS), [
        { level: 'flag', text: "unknown format 'constructor' (use one of short, standard, scenario)" },
    ]);
});

test('an empty format is unknown', () => {
    assert.deepEqual(formatReasons(question({ format: '' }), BUDGETS), [
        { level: 'flag', text: "unknown format '' (use one of short, standard, scenario)" },
    ]);
});

test('a setup at the target has no reason', () => {
    assert.deepEqual(setupReasons(question({ setup: words(40) }), BUDGETS), []);
});

test('a setup past the target is a warning', () => {
    assert.deepEqual(setupReasons(question({ setup: words(41) }), BUDGETS), [
        { level: 'warning', text: 'setup is 41w (target 25 to 40)' },
    ]);
});

test('a setup at the limit needs no written reason', () => {
    assert.deepEqual(setupReasons(question({ setup: words(60) }), BUDGETS), [
        { level: 'warning', text: 'setup is 60w (target 25 to 40)' },
    ]);
});

test('a setup past the limit is a warning that needs a written reason', () => {
    assert.deepEqual(setupReasons(question({ setup: words(61) }), BUDGETS), [
        { level: 'warning', pastLimit: true, text: `setup is 61w (limit 60): ${REVIEW}` },
    ]);
});

test('a scenario question gets the same setup limit', () => {
    assert.deepEqual(setupReasons(question({ format: 'scenario', setup: words(61) }), BUDGETS), [
        { level: 'warning', pastLimit: true, text: `setup is 61w (limit 60): ${REVIEW}` },
    ]);
});

test('no text is too short', () => {
    const short = question({ format: 'standard', setup: words(3), question: words(3), options: { a: 'One', b: 'Two', c: 'Three', e: 'Four' } });

    assert.deepEqual([setupReasons, totalReasons, answerReasons].flatMap(reasons => reasons(short, BUDGETS)), []);
});

test('the total counts the setup, the question and the four answers, and not the explanation', () => {
    const explained = question({ setup: words(4), question: words(3), explanation: words(40), intent: words(40) });

    assert.equal(totalWords(explained), 15);
});

test('a total at the target has no reason', () => {
    const atTarget = question({ setup: words(35), question: words(10), options: { a: words(10), b: words(10), c: words(10), e: words(10) } });

    assert.deepEqual(totalReasons(atTarget, BUDGETS), []);
});

test('a total past the target is a warning', () => {
    const long = question({ setup: words(36), question: words(10), options: { a: words(10), b: words(10), c: words(10), e: words(10) } });

    assert.deepEqual(totalReasons(long, BUDGETS), [
        { level: 'warning', text: 'setup, question and answers together is 86w (target 60 to 85)' },
    ]);
});

test('a total past the limit is a warning that needs a written reason', () => {
    const long = question({ setup: words(51), question: words(10), options: { a: words(10), b: words(10), c: words(10), e: words(10) } });

    assert.deepEqual(totalReasons(long, BUDGETS), [
        { level: 'warning', pastLimit: true, text: `setup, question and answers together is 101w (limit 100): ${REVIEW}` },
    ]);
});

test('an answer past the target and one past the limit are two warnings', () => {
    const long = question({ options: { a: words(16), b: words(15), c: words(10), e: words(2) } });

    assert.deepEqual(answerReasons(long, BUDGETS), [
        { level: 'warning', pastLimit: true, text: `answer over the limit of 15 words: a (16w): ${REVIEW}` },
        { level: 'warning', text: 'answer over the target of 5 to 10 words: b (15w)' },
    ]);
});

test('an exception is found by the end of the file path and the question text', () => {
    const budgets = { ...BUDGETS, exceptions: [{ file: 'demo-questions/junior.ts', question: 'What is the most likely cause?', reason: 'the dates are necessary' }] };

    assert.equal(exceptionFor('domain\\src\\demo-questions\\junior.ts', question(), budgets), 'the dates are necessary');
});

test('an exception for the same question in another file does not match', () => {
    const budgets = { ...BUDGETS, exceptions: [{ file: 'demo-questions/senior.ts', question: 'What is the most likely cause?', reason: 'the dates are necessary' }] };

    assert.equal(exceptionFor('domain/src/demo-questions/junior.ts', question(), budgets), undefined);
});

test('an exception for another question in the same file does not match', () => {
    const budgets = { ...BUDGETS, exceptions: [{ file: 'demo-questions/junior.ts', question: 'What do you check first?', reason: 'the dates are necessary' }] };

    assert.equal(exceptionFor('domain/src/demo-questions/junior.ts', question(), budgets), undefined);
});

test('an exception for security-questions does not match ai-security-questions', () => {
    const budgets = { ...BUDGETS, exceptions: [{ file: 'security-questions/junior.ts', question: 'What is the most likely cause?', reason: 'the dates are necessary' }] };

    assert.equal(exceptionFor('domain/src/ai-security-questions/junior.ts', question(), budgets), undefined);
});

test('an exception matches a path that starts at the bank folder', () => {
    const budgets = { ...BUDGETS, exceptions: [{ file: 'security-questions/junior.ts', question: 'What is the most likely cause?', reason: 'the dates are necessary' }] };

    assert.equal(exceptionFor('security-questions/junior.ts', question(), budgets), 'the dates are necessary');
});

test('an exception with a blank reason is an error that names the file and the question', () => {
    const file = budgetsFileWith([{ file: 'demo-questions/junior.ts', question: 'Why?', reason: ' ' }]);

    assert.throws(() => loadBudgets(file), /budgets\.json: the exception for 'Why\?' in demo-questions\/junior\.ts has no reason$/);
});

test('an exception with no reason field is an error', () => {
    const file = budgetsFileWith([{ file: 'demo-questions/junior.ts', question: 'Why?' }]);

    assert.throws(() => loadBudgets(file), /the exception for 'Why\?' in demo-questions\/junior\.ts has no reason$/);
});

for (const [name, exception] of [
    ['file', { file: '', question: 'Why?', reason: 'the dates are necessary' }],
    ['question', { file: 'demo-questions/junior.ts', reason: 'the dates are necessary' }],
]) {
    test(`an exception with no ${name} is an error`, () => {
        const file = budgetsFileWith([exception]);

        assert.throws(() => loadBudgets(file), new RegExp(`has no ${name}$`));
    });
}

test('an exception that names a file and no bank folder is an error', () => {
    const file = budgetsFileWith([{ file: 'junior.ts', question: 'Why?', reason: 'the dates are necessary' }]);

    assert.throws(() => loadBudgets(file), /names junior\.ts, and it must name <bank folder>\/<file>\.ts$/);
});

test('a question with no recorded exception has none', () => {
    assert.equal(exceptionFor('domain/src/demo-questions/junior.ts', question(), BUDGETS), undefined);
});

test('an exception covers a length past a limit, and nothing else', () => {
    const pastLimit = { level: 'warning', pastLimit: true, text: 'setup is 61w' };
    const sameAnswer = { level: 'flag', text: 'a/b are the same answer' };
    const pastTarget = { level: 'warning', text: 'setup is 41w' };

    const sorted = sortReasons([pastLimit, sameAnswer, pastTarget], 'the dates are necessary');

    assert.deepEqual(sorted, { flags: [sameAnswer], warnings: [pastTarget], excepted: [pastLimit] });
});

test('with no exception, a length past a limit stays a warning', () => {
    const pastLimit = { level: 'warning', pastLimit: true, text: 'setup is 61w' };

    const sorted = sortReasons([pastLimit], undefined);

    assert.deepEqual(sorted, { flags: [], warnings: [pastLimit], excepted: [] });
});
