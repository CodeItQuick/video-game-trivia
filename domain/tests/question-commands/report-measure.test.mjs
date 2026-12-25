import { describe, expect, it } from 'vitest';
import { added, changesBetween, dimensionsOf, measureOf, readingOf } from '../../scripts/question-report/measure.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const typed = { setup: 'You wait.', question: 'Which one?', a: 'one', b: 'two', c: 'the third one', e: 'four', explanation: 'It is third.', intent: { assessmentType: 'diagnosis' } };
const plain = { question: 'Which other one?', a: 'one', b: 'two', c: 'three', e: 'four' };

describe('measureOf', () => {
    it('counts the parts of one bank', () => {
        const measure = measureOf({
            questions: placed('area-questions/rookie.ts', [typed, plain]),
            issues: [{ rule: 'QQ008', severity: 'Warning' }, { rule: 'QQ008', severity: 'Warning' }],
            rows: [{ status: 'approved', isReviewed: true, hasEvidence: true }, { status: 'pending', isReviewed: false, hasEvidence: false }],
            guesses: [{ strategy: 'longest', choices: 2, correct: 1, accuracy: 0.5 }],
        });

        expect(measure).toEqual({
            questions: 2, withoutIntent: 1, withEvidence: 1, withBlindReview: 1,
            statuses: { approved: 1, pending: 1 },
            types: { diagnosis: 1, unclassified: 1 },
            rules: { 'QQ008 Warning': 2 },
            words: { setup: 2, question: 5, answers: 10, explanation: 3, codeAndTables: 0 },
            long: { setup: 0, total: 0, answer: 0, withReason: 0 },
            plain: { letters: 28, words: 7, sentences: 3 },
            guesses: { longest: { choices: 2, correct: 1 } },
        });
    });
});

const words = count => Array.from({ length: count }, () => 'word').join(' ');

describe('readingOf', () => {
    it('gives the reading effort of a bank with one long and one short question', () => {
        const long = { ...plain, question: 'Which one now?', setup: `${words(61)}.\n\`\`\`\n${words(9)}\n\`\`\``, a: words(16), b: words(10), c: words(10), e: words(10) };
        const measure = measureOf({ questions: placed('area-questions/rookie.ts', [long, plain]), issues: [], rows: [], guesses: [] });

        const values = readingOf(measure).map(one => [one.name, one.target, one.value]);

        expect(values).toEqual([
            ['mean words of a question', '60 to 85', 58.5],
            ['mean words of a setup', '25 to 40', 30.5],
            ['mean words of an answer', '5 to 10', 6.3],
            ['words of a quiz of 10 questions', '600 to 850', 585],
            ['reading grade, with no technical terms', '8 to 10', 8.6],
            ['questions with a setup over 60 words', 'a reason', 1],
            ['questions over 100 words', 'a reason', 1],
            ['questions with an answer over 15 words', 'a reason', 1],
            ['long questions with a written reason', '', 0],
            ['words of code, logs and tables', '', 9],
        ]);
    });

    it('gives nothing for a baseline from before the counts existed', () => {
        expect(readingOf({ questions: 2, words: { setup: 2, question: 5, answers: 10 } })).toEqual([]);
    });
});

describe('added', () => {
    it('adds each value, and counts an absent value as 0', () => {
        expect(added([{ questions: 2, rules: { QQ001: 1 } }, { questions: 3, rules: { QQ002: 4 } }])).toEqual({ questions: 5, rules: { QQ001: 1, QQ002: 4 } });
    });
});

describe('changesBetween', () => {
    it('names each value that differs, with a value that went away', () => {
        const before = { questions: 2, rules: { QQ001: 1, QQ002: 4 } };
        const now = { questions: 2, rules: { QQ002: 5 } };

        expect(changesBetween(before, now)).toEqual([
            { name: 'rules, QQ001', before: 1, now: 0 },
            { name: 'rules, QQ002', before: 4, now: 5 },
        ]);
    });
});

describe('dimensionsOf', () => {
    it('gives the mean of the questions that a review measured', () => {
        const rows = [
            { dimensions: [{ name: 'Evidence alignment', points: 15, of: 15 }] },
            { dimensions: [{ name: 'Evidence alignment', points: 6, of: 15 }] },
            { dimensions: [{ name: 'Evidence alignment', points: 0, of: 15, isUnmeasured: true }] },
            {},
        ];

        expect(dimensionsOf(rows)).toEqual([{ name: 'Evidence alignment', questions: 2, points: 10.5, of: 15 }]);
    });
});
