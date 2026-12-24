import { describe, expect, it } from 'vitest';
import { judged, ranked, rankedFiles } from '../../scripts/question-ranking/rank.mjs';

const qualified = { rule: 'QQ005', severity: 'Warning', category: 'guess-resistance', message: 'one qualifier' };
const long = { rule: 'QQ016', severity: 'Warning', category: 'brevity', message: 'too long' };
const twice = { rule: 'QQ001', severity: 'Error', category: 'one-defensible-answer', message: 'the same answer' };
const nominated = { rule: 'QQ023', severity: 'Review', category: 'factual-correctness', message: 'a broad claim' };
const pending = { status: 'pending', why: 'no blind review of it is finished' };

const question = (place, given = {}) => judged({ place, file: 'area/junior.ts', issues: [], review: pending, isFirst: false, ...given });

describe('judged', () => {
    it.each([
        ['factual', { review: { status: 'replacement', critical: ['context-missing', 'key-is-wrong'] } }],
        ['factual', { review: { status: 'replacement', critical: ['evidence-contradicts-key'] } }],
        ['critical', { review: { status: 'revision', critical: ['two-defensible-answers'] } }],
        ['critical', { review: { status: 'revision', critical: ['context-missing'] } }],
        ['critical', { review: { status: 'revision', critical: ['research-misstated'] } }],
        ['critical', { issues: [twice, long] }],
        ['defect', { issues: [long, qualified] }],
        ['defect', { review: { status: 'pending', isUnconfirmed: true, why: 'it needs a second blind review' } }],
        ['defect', { review: { status: 'revision', critical: [], why: 'The score is 75' } }],
        ['defect', { reports: 1 }],
        ['cosmetic', { issues: [long] }],
        ['keep', { issues: [nominated] }],
        ['keep', {}],
    ])('gives the level %s to %j', (level, given) => {
        const one = question('#1', given);

        expect(one.level).toBe(level);
    });

    it('gives each reason', () => {
        const one = question('#1', { issues: [qualified], review: { status: 'revision', critical: ['context-missing'], why: 'low' }, reports: 2 });

        expect(one.reasons).toEqual(['the review confirmed context-missing', 'QQ005 one qualifier', '2 player report(s)']);
    });
});

describe('ranked', () => {
    it('orders by the level, the reports, the first test, the displays and the count of defects', () => {
        const all = [
            question('keep'),
            question('cosmetic, often shown', { issues: [long], displays: 90 }),
            question('one defect', { issues: [qualified] }),
            question('two defects', { issues: [qualified, long] }),
            question('often shown', { issues: [qualified], displays: 5 }),
            question('first test', { issues: [qualified], isFirst: true }),
            question('reported', { issues: [qualified], reports: 1 }),
            question('critical', { issues: [twice] }),
            question('factual', { review: { status: 'replacement', critical: ['key-is-wrong'] } }),
        ];

        expect(ranked(all).map(one => one.place)).toEqual([
            'factual', 'critical', 'reported', 'first test', 'often shown', 'two defects', 'one defect', 'cosmetic, often shown',
        ]);
    });
});

describe('rankedFiles', () => {
    it('gives one row for each file, and puts a file of the first test before a file with more defects', () => {
        const files = rankedFiles([
            question('mid #1', { file: 'mid.ts', issues: [qualified] }),
            question('mid #2', { file: 'mid.ts', issues: [qualified] }),
            question('junior #1', { file: 'junior.ts', issues: [qualified], isFirst: true, displays: 3 }),
            question('junior #2', { file: 'junior.ts', isFirst: true, displays: 4 }),
            question('senior #1', { file: 'senior.ts', issues: [twice] }),
        ]);

        expect(files.map(one => one.file)).toEqual(['senior.ts', 'junior.ts', 'mid.ts']);
        expect(files[1]).toMatchObject({ questions: 2, defect: 1, keep: 1, displays: 7, ranked: [{ place: 'junior #1' }] });
    });
});
