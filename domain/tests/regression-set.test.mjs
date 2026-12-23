import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { aiAssistedDeveloperTrack } from '../src/role-track.js';
import { readBankFile } from '../scripts/read-bank.mjs';

const FIXTURES = path.join(import.meta.dirname, '../../docs/question-quality/fixtures');
const read = name => readBankFile(path.join(FIXTURES, name)).questions;
const fixtures = read('reviewed-questions.ts');
const tuning = read('tuning-questions.ts');
const heldOut = read('held-out-questions.ts');
const all = [...fixtures, ...tuning, ...heldOut];
const TIERS = ['junior', 'mid', 'senior', 'staff'];
const CELLS = aiAssistedDeveloperTrack.branches.flatMap(({ id }) => TIERS.map(tier => `domain/src/${id}-questions/${tier}.ts`)).toSorted((one, two) => one.localeCompare(two));

const cellsOf = questions => questions.map(one => one.source.split('#', 1)[0]).toSorted((one, two) => one.localeCompare(two));
const withDefect = (questions, ...categories) => questions.filter(one => one.defects.some(defect => categories.includes(defect.category)));

describe('the regression set of QUIZ-1199', () => {
    it('holds 106 different questions, with the ten fixtures', () => {
        expect(fixtures).toHaveLength(10);
        expect(new Set(all.map(one => one.source)).size).toBe(106);
    });

    it.each([['tuning', tuning], ['held-out', heldOut]])('has one question for each tier of each of the 12 branches in the %s part', (_, questions) => {
        expect(CELLS).toHaveLength(48);
        expect(cellsOf(questions)).toEqual(CELLS);
    });

    it.each([['tuning', tuning], ['held-out', heldOut]])('has each kind of question in the %s part', (_, questions) => {
        expect(new Set(questions.map(one => one.form))).toEqual(new Set(['short', 'scenario']));
        expect(questions.filter(one => one.verdict === 'good')).not.toHaveLength(0);
        expect(withDefect(questions, 'comprehension', 'sufficient-information', 'one-defensible-answer')).not.toHaveLength(0);
        expect(withDefect(questions, 'guess-resistance')).not.toHaveLength(0);
        expect(withDefect(questions, 'factual-correctness')).not.toHaveLength(0);
    });

    it('gives each question a verdict, and a defect to each question that is not good', () => {
        const unknown = all.filter(one => !['good', 'reword', 'replace'].includes(one.verdict));
        const disagreeing = all.filter(one => (one.verdict === 'good') !== (one.defects.length === 0));

        expect(unknown).toEqual([]);
        expect(disagreeing).toEqual([]);
    });
});
