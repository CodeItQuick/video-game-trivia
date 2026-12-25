// The 32 examples of long, shallow and unnatural questions. QUIZ-1341.
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    answerReasons, loadBudgets, setupReasons, sortReasons, totalReasons,
} from '../../.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs';
import { flagsOf } from '../scripts/question-rules/measure.mjs';
import { loadRules } from '../scripts/question-rules/engine.mjs';
import { readBanks, wordsOf } from '../scripts/read-bank.mjs';

const FIXTURES = path.join(import.meta.dirname, '../../docs/question-quality/fixtures');
const read = name => readBanks(path.join(FIXTURES, `${name}-questions.ts`)).banks[0].questions;
const tuning = read('effort-tuning');
const heldOut = read('effort-held-out');
const all = [...tuning, ...heldOut];
const ofKind = kind => all.filter(one => one.raw.kind === kind);
const sourcesOf = questions => questions.map(one => one.raw.source);

const budgets = loadBudgets();
const isPastLimit = (question, reason) => {
    const lengths = [...setupReasons(question, budgets), ...answerReasons(question, budgets), ...totalReasons(question, budgets)];
    return sortReasons(lengths, reason).warnings.some(one => one.pastLimit);
};

describe('the effort group of QUIZ-1341', () => {
    it.each([['tuning', tuning], ['held-out', heldOut]])('has half of each kind in the %s part', (_, questions) => {
        const kinds = Object.groupBy(questions, one => one.raw.kind);
        const counts = Object.fromEntries(Object.entries(kinds).map(([kind, own]) => [kind, own.length]));

        expect(counts).toEqual({ verbose: 2, disguised: 2, statistics: 2, unnatural: 2, ambiguous: 1, implausible: 1, concise: 2, long: 2, term: 2 });
    });

    it('holds no example two times, and none of the older fixtures', () => {
        const older = new Set(['reviewed', 'corrected', 'tuning', 'held-out'].flatMap(name => read(name)).map(one => wordsOf(one.raw)));

        expect(new Set(all.map(one => wordsOf(one.raw))).size).toBe(32);
        expect(sourcesOf(all.filter(one => older.has(wordsOf(one.raw))))).toEqual([]);
    });

    it('gives a defect to each example that must not pass, and a reason to each good one', () => {
        const [defective, good] = ['reword', 'good'].map(verdict => all.filter(one => one.raw.verdict === verdict).map(one => one.raw));

        expect(defective).toHaveLength(20);
        expect(defective.filter(one => one.defects.length === 0)).toEqual([]);
        expect(good).toHaveLength(12);
        expect(good.flatMap(one => one.defects)).toEqual([]);
        expect(good.filter(one => !one.reason)).toEqual([]);
    });

    it('has a long good example only with a written reason that accepts its length', () => {
        const long = ofKind('long');

        expect(sourcesOf(long.filter(one => !isPastLimit(one)))).toEqual([]);
        expect(sourcesOf(long.filter(one => isPastLimit(one, one.raw.lengthReason)))).toEqual([]);
    });

    it('gets no flag for a hard text on a correct technical term', async () => {
        const rules = await loadRules();
        const onWords = rules.filter(rule => rule.category === 'comprehension');

        expect(onWords.map(rule => rule.id)).toContain('QQ010');
        expect(flagsOf(onWords, ofKind('term'), one => one.raw.source)).toEqual({});
    });
});
