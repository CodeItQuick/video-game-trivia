import { describe, expect, it } from 'vitest';
import { recordOf } from '../../scripts/question-ranking/record.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const short = { setup: 'You wait here now.', question: 'Which one?', a: 'one', b: 'two', c: 'the third one', e: 'four' };
const technical = { needsSoftwareKnowledge: true, reasoning: 'apply', requiredKnowledge: ['Test isolation'] };

// `mid.ts` is the Intermediate tier.
const record = intent => recordOf(placed('area-questions/mid.ts', [{ ...short, intent }])[0]);

describe('recordOf', () => {
    it('gives undefined for each value that nobody stated', () => {
        expect(record()).toEqual({ stated: { difficulty: 'Intermediate' }, depth: { level: 'unknown', reasons: [] } });
    });

    it.each([
        ['low', 'an intent with no software knowledge', { ...technical, needsSoftwareKnowledge: false }],
        ['low', 'an intent with recall', { ...technical, reasoning: 'recall' }],
        ['enough', 'recall with a written exception', { ...technical, reasoning: 'recall', depthException: 'It is introductory.' }],
        ['enough', 'an intent that applies software knowledge', technical],
        ['unknown', 'an intent that states one of the two fields', { needsSoftwareKnowledge: true }],
    ])('gives the depth %s to %s', (level, _, intent) => {
        expect(record(intent).depth.level).toBe(level);
    });
});
