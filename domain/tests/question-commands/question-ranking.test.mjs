import { describe, expect, it } from 'vitest';
import { judged, ranked, rankedFiles } from '../../scripts/question-ranking/rank.mjs';

const qualified = { rule: 'QQ005', severity: 'Warning', category: 'guess-resistance', message: 'one qualifier' };
const styled = { rule: 'QQ098', severity: 'Warning', category: 'consistent-style', message: 'another style' };
const twice = { rule: 'QQ001', severity: 'Error', category: 'one-defensible-answer', message: 'the same answer' };
const nominated = { rule: 'QQ023', severity: 'Review', category: 'factual-correctness', message: 'a broad claim' };

const unknown = { depth: { level: 'unknown', reasons: [] } };
const low = { depth: { level: 'low', reasons: ['only recall'] } };
const enough = { depth: { level: 'enough', reasons: [] } };

const question = (place, given = {}) => judged({ place, file: 'area/junior.ts', issues: [], record: unknown, isFirst: false, ...given });

describe('judged', () => {
    it.each([
        ['critical', { issues: [twice, styled] }],
        ['critical', { issues: [twice], record: low }],
        ['defect', { issues: [styled, qualified] }],
        ['defect', { reports: 1 }],
        ['shallow', { issues: [styled], record: low }],
        ['cosmetic', { issues: [styled], record: enough }],
        ['unproven', { issues: [nominated] }],
        ['keep', { record: enough }],
    ])('gives the level %s to %j', (level, given) => {
        const one = question('#1', given);

        expect(one.level).toBe(level);
    });

    it('blocks for an Error, and not for a Warning, a report or a low depth', () => {
        const { findings } = question('#1', { issues: [twice, qualified], reports: 2, record: low });

        expect(findings).toEqual([
            { level: 'critical', severity: 'blocking', text: 'QQ001 the same answer' },
            { level: 'defect', severity: 'advisory', text: 'QQ005 one qualifier' },
            { level: 'defect', severity: 'advisory', text: '2 player report(s)' },
            { level: 'shallow', severity: 'advisory', text: 'the technical depth is low: only recall' },
        ]);
    });
});

describe('ranked', () => {
    it('orders by the level, the reports, the first test, the displays and the count of findings', () => {
        const all = [
            question('keep', { record: enough }),
            question('unproven'),
            question('cosmetic, often shown', { issues: [styled], displays: 90 }),
            question('shallow', { record: low }),
            question('one defect', { issues: [qualified] }),
            question('two defects', { issues: [qualified, styled] }),
            question('often shown', { issues: [qualified], displays: 5 }),
            question('first test', { issues: [qualified], isFirst: true }),
            question('reported', { issues: [qualified], reports: 1 }),
            question('critical', { issues: [twice] }),
        ];

        expect(ranked(all).map(one => one.place)).toEqual([
            'critical', 'reported', 'first test', 'often shown', 'two defects',
            'one defect', 'shallow', 'cosmetic, often shown', 'unproven', 'keep',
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
        expect(files[1]).toMatchObject({ questions: 2, defect: 1, unproven: 1, keep: 0, displays: 7 });
    });
});
