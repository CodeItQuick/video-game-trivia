import { describe, expect, it } from 'vitest';
import { added, changesBetween, dimensionsOf, measureOf } from '../../scripts/question-report/measure.mjs';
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
            words: { setup: 2, question: 5, answers: 10, explanation: 3 },
            guesses: { longest: { choices: 2, correct: 1 } },
        });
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
