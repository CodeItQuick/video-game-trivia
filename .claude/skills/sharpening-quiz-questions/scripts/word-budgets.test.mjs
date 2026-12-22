import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
    answerReasons, exceptionFor, formatOf, formatReasons, loadBudgets, setupReasons, sortReasons, totalReasons, totalWords,
} from './word-budgets.mjs';

import { BUDGETS, question, REVIEW, words } from './test-support.mjs';

const PARENT = mkdtempSync(join(tmpdir(), 'word-budgets-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

function budgetsFileWith(exceptions) {
    const file = join(mkdtempSync(join(PARENT, 'budgets-')), 'budgets.json');
    writeFileSync(file, JSON.stringify({ ...BUDGETS, exceptions }));
    return file;
}

test('the configuration holds the budget table of QUIZ-1203, and the limit of QUIZ-1260', () => {
    assert.deepEqual(loadBudgets().formats, {
        short: {
            setupWords: { recommended: 22, max: 35 },
            answerWords: { recommendedMin: 1, recommendedMax: 5, max: 8 },
            totalWords: { recommended: 50, max: 75 },
            questionWords: { max: 10, maxWithNoSetup: 10 },
        },
        standard: {
            setupWords: { recommended: 35, max: 60 },
            answerWords: { recommendedMin: 3, recommendedMax: 10, max: 15 },
            totalWords: { recommended: 80, max: 120 },
            questionWords: { max: 25, maxWithNoSetup: 10 },
        },
        scenario: {
            setupWords: { recommended: 60, max: 100 },
            answerWords: { recommendedMin: 3, recommendedMax: 15, max: 25 },
            totalWords: { recommended: 120, max: 180 },
            questionWords: { max: 25, maxWithNoSetup: 10 },
        },
    });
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

test('a setup at the recommended value has no reason', () => {
    assert.deepEqual(setupReasons(question({ setup: words(22) }), BUDGETS), []);
});

test('a setup past the recommended value is a warning', () => {
    assert.deepEqual(setupReasons(question({ setup: words(23) }), BUDGETS), [
        { level: 'warning', budget: true, text: 'setup is 23w (recommended 22 for short form)' },
    ]);
});

test('a setup at the maximum is a warning and not a flag', () => {
    assert.deepEqual(setupReasons(question({ setup: words(35) }), BUDGETS), [
        { level: 'warning', budget: true, text: 'setup is 35w (recommended 22 for short form)' },
    ]);
});

test('a setup past the maximum is a flag that asks for a review or an exception', () => {
    assert.deepEqual(setupReasons(question({ setup: words(36) }), BUDGETS), [
        { level: 'flag', budget: true, text: `setup is 36w (maximum 35 for short form): ${REVIEW}` },
    ]);
});

test('a scenario question gets the wider setup budget', () => {
    assert.deepEqual(setupReasons(question({ format: 'scenario', setup: words(60) }), BUDGETS), []);
});

test('the total counts the setup, the question and the four answers, and not the explanation', () => {
    const explained = question({ setup: words(4), question: words(3), explanation: words(40), intent: words(40) });

    assert.equal(totalWords(explained), 15);
});

test('a short-form total at the recommended value has no reason', () => {
    const atBudget = question({ setup: words(28), question: words(10), options: { a: words(3), b: words(3), c: words(3), e: words(3) } });

    assert.deepEqual(totalReasons(atBudget, BUDGETS), []);
});

test('a short-form total past the recommended value is a warning', () => {
    const long = question({ setup: words(29), question: words(10), options: { a: words(3), b: words(3), c: words(3), e: words(3) } });

    assert.deepEqual(totalReasons(long, BUDGETS), [
        { level: 'warning', budget: true, text: 'setup, question and answers together is 51w (recommended 50 for short form)' },
    ]);
});

test('a short-form total past the maximum is a flag', () => {
    const long = question({ format: 'short', setup: words(35), question: words(10), options: { a: words(8), b: words(8), c: words(8), e: words(7) } });

    assert.deepEqual(totalReasons(long, BUDGETS), [
        { level: 'flag', budget: true, text: `setup, question and answers together is 76w (maximum 75 for short form): ${REVIEW}` },
    ]);
});

test('a standard answer below the recommended range is a warning', () => {
    const mixed = question({ options: { a: 'Runner bug', b: words(3), c: words(10), e: words(4) } });

    assert.deepEqual(answerReasons(mixed, BUDGETS), [
        { level: 'warning', budget: true, text: 'outside the recommended 3 to 10 words for standard: a (2w)' },
    ]);
});

test('a standard answer of 12 words is a warning, so a question that needs 12 words gets them', () => {
    const long = question({ options: { a: words(12), b: words(10), c: words(10), e: words(10) } });

    assert.deepEqual(answerReasons(long, BUDGETS), [
        { level: 'warning', budget: true, text: 'outside the recommended 3 to 10 words for standard: a (12w)' },
    ]);
});

test('a standard answer past the maximum is a flag', () => {
    const tooLong = question({ options: { a: words(16), b: words(10), c: words(10), e: words(10) } });

    assert.deepEqual(answerReasons(tooLong, BUDGETS), [
        { level: 'flag', budget: true, text: `over 15 words for standard: a (16w): ${REVIEW}` },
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

test('an exception covers a flag past a maximum, and no other flag', () => {
    const pastMaximum = { level: 'flag', budget: true, text: 'setup is 36w' };
    const sameAnswer = { level: 'flag', text: 'a/b are the same answer' };
    const pastRecommended = { level: 'warning', budget: true, text: 'setup is 23w' };

    const sorted = sortReasons([pastMaximum, sameAnswer, pastRecommended], 'the dates are necessary');

    assert.deepEqual(sorted, { flags: [sameAnswer], warnings: [pastRecommended], excepted: [pastMaximum] });
});

test('with no exception, a flag past a maximum stays a flag', () => {
    const pastMaximum = { level: 'flag', budget: true, text: 'setup is 36w' };

    const sorted = sortReasons([pastMaximum], undefined);

    assert.deepEqual(sorted, { flags: [pastMaximum], warnings: [], excepted: [] });
});
