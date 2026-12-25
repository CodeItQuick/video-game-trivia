import { describe, expect, it } from 'vitest';
import { effortByDepth, judged, ranked, rankedFiles } from '../../scripts/question-ranking/rank.mjs';

const qualified = { rule: 'QQ005', severity: 'Warning', category: 'guess-resistance', message: 'one qualifier' };
const long = { rule: 'QQ016', severity: 'Warning', category: 'brevity', message: 'too long' };
const twice = { rule: 'QQ001', severity: 'Error', category: 'one-defensible-answer', message: 'the same answer' };
const nominated = { rule: 'QQ023', severity: 'Review', category: 'factual-correctness', message: 'a broad claim' };
const pending = { status: 'pending', why: 'no blind review of it is finished' };

const approved = { status: 'approved', why: 'The score is 96' };
const noEffort = { isHigh: false, reasons: [] };
const effort = { isHigh: true, reasons: ['130 words'] };
const low = { level: 'low', reasons: ['only recall'] };
const enough = { level: 'enough', reasons: [] };
const recordWith = given => ({ measured: { totalWords: 60 }, effort: noEffort, depth: { level: 'unknown', reasons: [] }, ...given });

const question = (place, given = {}) => judged({ place, file: 'area/junior.ts', issues: [], review: pending, record: recordWith({}), isFirst: false, ...given });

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
        ['critical', { issues: [twice], record: recordWith({ effort, depth: low }) }],
        ['disguised', { issues: [qualified], record: recordWith({ effort, depth: low }) }],
        ['shallow', { issues: [long], record: recordWith({ depth: low }) }],
        ['cosmetic', { review: approved, record: recordWith({ effort, depth: enough }) }],
        ['unproven', { issues: [nominated] }],
        ['unproven', { review: approved }],
        ['unproven', { record: recordWith({ depth: enough }) }],
        ['keep', { review: approved, record: recordWith({ depth: enough }) }],
    ])('gives the level %s to %j', (level, given) => {
        const one = question('#1', given);

        expect(one.level).toBe(level);
    });

    it('gives each finding', () => {
        const one = question('#1', { issues: [qualified], review: { status: 'revision', critical: ['context-missing'], why: 'low' }, reports: 2 });

        expect(one.findings).toEqual([
            { level: 'critical', severity: 'blocking', text: 'the review confirmed context-missing' },
            { level: 'defect', severity: 'advisory', text: 'QQ005 one qualifier' },
            { level: 'defect', severity: 'advisory', text: '2 player report(s)' },
        ]);
    });

    it('blocks for a wrong key, two correct answers and an Error, and not for a length or a low depth', () => {
        const review = { status: 'replacement', critical: ['key-is-wrong', 'two-defensible-answers'] };

        const { findings } = question('#1', { issues: [twice, long], review, record: recordWith({ effort, depth: low }) });

        expect(findings.map(one => [one.severity, one.text])).toEqual([
            ['blocking', 'the review confirmed key-is-wrong'],
            ['blocking', 'the review confirmed two-defensible-answers'],
            ['blocking', 'QQ001 the same answer'],
            ['advisory', 'QQ016 too long'],
            ['advisory', 'the reading effort is high: 130 words. And the technical depth is low: only recall'],
        ]);
    });
});

describe('ranked', () => {
    it('orders by the level, the reports, the first test, the displays, the count of findings and the words', () => {
        const all = [
            question('keep', { review: approved, record: recordWith({ depth: enough }) }),
            question('unproven'),
            question('one defect, more words', { issues: [qualified], record: recordWith({ measured: { totalWords: 61 } }) }),
            question('long and shallow', { record: recordWith({ effort, depth: low }) }),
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
            'factual', 'critical', 'long and shallow', 'reported', 'first test', 'often shown', 'two defects',
            'one defect, more words', 'one defect', 'cosmetic, often shown', 'unproven', 'keep',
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

    it('puts a file with a long and shallow question before a file of the first test', () => {
        const files = rankedFiles([
            question('junior #1', { file: 'junior.ts', issues: [qualified], isFirst: true }),
            question('mid #1', { file: 'mid.ts', record: recordWith({ effort, depth: low }) }),
        ]);

        expect(files.map(one => [one.file, one.disguised])).toEqual([['mid.ts', 1], ['junior.ts', 0]]);
    });
});

describe('effortByDepth', () => {
    it('counts an unknown depth apart from a low one', () => {
        const all = [question('#1'), question('#2', { record: recordWith({ effort }) }), question('#3', { record: recordWith({ effort, depth: low }) }), question('#4', { record: recordWith({ depth: enough }) })];

        expect(effortByDepth(all)).toEqual({ 'high': { low: 1, enough: 0, unknown: 1 }, 'not high': { low: 0, enough: 1, unknown: 1 } });
    });
});
