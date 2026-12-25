import { spawnSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { describe, expect, it } from 'vitest';
import { configured } from '../../scripts/question-rules/engine.mjs';
import { compared, configOf, flagsOf, measured, uncorrected } from '../../scripts/question-rules/measure.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const answers = { a: 'one', b: 'two', c: 'three', e: 'four' };
const judge = (source, question, verdict, ...categories) => ({ source, question, ...answers, verdict, defects: categories.map(category => ({ category })) });
const flagWord = (id, word) => ({ id, checkQuestion: ({ question }) => question.includes(word) ? [{ field: 'question', message: word }] : [] });

const rules = configured('area', [
    flagWord('QQ901', 'leak'),
    flagWord('QQ902', 'vague'),
    { id: 'QQ903', checkBank: questions => questions.map(question => ({ question, field: 'c', message: 'bank' })) },
], {
    severity: { QQ901: 'Warning', QQ902: 'Review', QQ903: 'Review' },
    category: { QQ901: 'guess-resistance', QQ902: 'comprehension', QQ903: 'brevity' },
});
const questions = placed('fixtures/set.ts', [
    judge('one', 'A leak?', 'reword', 'guess-resistance'),
    judge('two', 'A second leak?', 'reword', 'comprehension'),
    judge('three', 'A third leak?', 'good'),
    judge('four', 'Nothing here?', 'reword', 'guess-resistance'),
]);
const sourceOf = one => one.raw.source;
const stateOf = (flags, changes = {}) => ({ configuration: configOf(rules), flags, uncorrected: {}, ...changes });
const changesFrom = (before, now) => compared(stateOf(before), stateOf(now), questions, rules);

describe('the measurement of the rules', () => {
    const flags = flagsOf(rules, questions, sourceOf);
    const { byRule, byCategory, good } = measured(rules, questions, flags);

    it('names the rules that flag each question, and leaves out a rule on a whole bank', () => {
        expect(flags).toEqual({ one: ['QQ901'], two: ['QQ901'], three: ['QQ901'] });
    });

    it('separates a right flag from a flag on another defect and on a good question', () => {
        expect(good).toBe(1);
        expect(byRule).toEqual([
            { rule: 'QQ901', severity: 'Warning', category: 'guess-resistance', flags: 3, right: 1, otherDefect: 1, good: 1, precision: 1 / 3 },
            { rule: 'QQ902', severity: 'Review', category: 'comprehension', flags: 0, right: 0, otherDefect: 0, good: 0, precision: undefined },
        ]);
    });

    it('gives the precision and the recall of each category', () => {
        expect(byCategory).toEqual([
            { category: 'comprehension', truePositives: 0, falsePositives: 0, falseNegatives: 1, precision: undefined, recall: 0 },
            { category: 'guess-resistance', truePositives: 1, falsePositives: 2, falseNegatives: 1, precision: 1 / 3, recall: 0.5 },
        ]);
    });
});

describe('the comparison with the baseline', () => {
    it('names a defect that a rule does not find now', () => {
        const { lost, newOnGood } = changesFrom({ one: ['QQ901'] }, {});

        expect(lost).toEqual([{ name: 'one', rule: 'QQ901' }]);
        expect(newOnGood).toEqual([]);
    });

    it('does not count a wrong flag that went away as lost', () => {
        expect(changesFrom({ two: ['QQ901'], three: ['QQ901'] }, {}).lost).toEqual([]);
    });

    it('names a good question with a new flag, and not one with an old flag', () => {
        const { newOnGood } = changesFrom({ three: ['QQ901'] }, { three: ['QQ901', 'QQ902'] });

        expect(newOnGood).toEqual([{ name: 'three', rule: 'QQ902' }]);
    });

    it('names a defect that a rule finds now', () => {
        expect(changesFrom({}, { one: ['QQ901'], two: ['QQ901'] }).newRight).toEqual([{ name: 'one', rule: 'QQ901' }]);
    });

    it('still names the lost defect of a rule that somebody removed', () => {
        const [, ...others] = rules;
        const { lost } = compared(stateOf({ one: ['QQ901'] }), stateOf({}), questions, others);

        expect(lost).toEqual([{ name: 'one', rule: 'QQ901' }]);
    });

    it('names a rule with another configuration', () => {
        const [first, second, third] = rules;
        const changed = [first, { ...second, settings: { limit: 2 } }, third];
        const now = stateOf({}, { configuration: configOf(changed) });

        expect(compared(stateOf({}), now, questions, changed).changedConfiguration).toEqual(['QQ902']);
    });
});

it('names a corrected version with a flag for the defect of its original only', () => {
    const originals = placed('fixtures/set.ts', [{ ...judge('one', 'First?', 'reword', 'guess-resistance'), fixture: 'First' }]);
    const corrected = placed('fixtures/corrected.ts', [{ corrects: 'First', question: 'First?', ...answers }]);

    expect(uncorrected(rules, corrected, originals, { First: ['QQ902', 'QQ901'] })).toEqual({ First: ['QQ901'] });
    expect(uncorrected(rules, corrected, originals, { First: ['QQ902'] })).toEqual({});
});

const measure = (...options) => spawnSync(process.execPath, [path.join(import.meta.dirname, '../../scripts/measure-rules.mjs'), ...options], { encoding: 'utf8' });

it.each([
    ['the 106 judged questions', [], 'Tuning part: 58 questions, 12 of them good'],
    ['the effort group', ['--group', 'effort'], 'Tuning part: 16 questions, 6 of them good'],
])('finds no regression in the rules of this repository on %s', { timeout: 30_000 }, (_, options, firstLine) => {
    const { stdout, stderr, status } = measure(...options);

    expect(stderr).toBe('');
    expect(stdout.split('\n', 1)).toEqual([firstLine]);
    expect(stdout).not.toContain('REGRESSION');
    expect(status).toBe(0);
});

it('refuses a group that does not exist', () => {
    const { stderr, status } = measure('--group', 'other');

    expect(stderr).toBe("no group 'other'. The groups are judged, effort\n");
    expect(status).toBe(2);
});
