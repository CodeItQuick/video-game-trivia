import { describe, expect, it } from 'vitest';
import { blindForm } from '../scripts/checks/blind-form.js';

const suiteQuestion = {
    setup: 'Your test passes alone. In the suite it fails.',
    question: 'What is the most likely cause?',
    a: 'Runner bug',
    b: 'Timing jitter',
    c: 'Leftover data',
    e: 'Duplicate coverage',
    mmr: 120,
    tags: ['Test Isolation'],
    explanation: 'An earlier test left rows behind.',
    intent: {
        learningObjective: 'Diagnose shared state between two tests.',
        assessmentType: 'diagnosis',
        intendedAudience: 'a junior tester',
        requiredKnowledge: ['what a test suite is'],
        essentialContext: ['the test passes alone'],
        evidenceClaimIds: ['software_testing-14'],
        needsSoftwareKnowledge: true,
        reasoning: 'analyze',
    },
};
const plainQuestion = { question: 'Which one?', a: 'a', b: 'b', c: 'c', e: 'e' };

describe('blindForm', () => {
    it('writes the setup, the question and the four answers under new labels', () => {
        const { blind } = blindForm([{ position: 3, raw: suiteQuestion }], 'seed-1');

        expect(blind).toEqual([{
            position: 3,
            questionKey: 'Ejt4I3JOPmor',
            setup: 'Your test passes alone. In the suite it fails.',
            question: 'What is the most likely cause?',
            answers: [
                { label: 'A', text: 'Duplicate coverage' },
                { label: 'B', text: 'Timing jitter' },
                { label: 'C', text: 'Runner bug' },
                { label: 'D', text: 'Leftover data' },
            ],
        }]);
    });

    it('holds no slot name, explanation, tag, intent or claim in the blind form', () => {
        const { blind } = blindForm([{ position: 3, raw: suiteQuestion }], 'seed-1');

        const text = JSON.stringify(blind);

        expect(text).not.toMatch(/"[abce]"|explanation|rows behind|tags|Test Isolation|intent|Diagnose|software_testing-14|mmr|correct|slots|needsSoftwareKnowledge|analyze/);
    });

    it('names the slot behind each label, the correct label, the tags and the intent in the key', () => {
        const { key } = blindForm([{ position: 3, raw: suiteQuestion }], 'seed-1');

        expect(key).toEqual([{
            position: 3,
            questionKey: 'Ejt4I3JOPmor',
            slots: { A: 'e', B: 'b', C: 'a', D: 'c' },
            correct: 'D',
            tags: ['Test Isolation'],
            intent: {
                learningObjective: 'Diagnose shared state between two tests.',
                assessmentType: 'diagnosis',
                intendedAudience: 'a junior tester',
                requiredKnowledge: ['what a test suite is'],
                essentialContext: ['the test passes alone'],
                evidenceClaimIds: ['software_testing-14'],
                needsSoftwareKnowledge: true,
                reasoning: 'analyze',
            },
        }]);
    });

    it('gives a second seed a second order', () => {
        const { key } = blindForm([{ position: 3, raw: suiteQuestion }], 'seed-2');

        expect(key[0]?.slots).toEqual({ A: 'c', B: 'b', C: 'a', D: 'e' });
    });

    it('gives a question the same order when a question comes before it', () => {
        const { key } = blindForm([{ position: 1, raw: plainQuestion }, { position: 2, raw: suiteQuestion }], 'seed-1');

        expect(key[1]?.slots).toEqual({ A: 'e', B: 'b', C: 'a', D: 'c' });
    });

    it('gives a question with no setup and no tags an empty setup and no tags', () => {
        const { blind, key } = blindForm([{ position: 1, raw: plainQuestion }], 'seed-1');

        expect([blind[0]?.setup, key[0]?.tags]).toEqual(['', []]);
    });

    it('gives a question with no intent a key with no intent field', () => {
        const { key } = blindForm([{ position: 1, raw: plainQuestion }], 'seed-1');

        expect(Object.keys(key[0]!)).toEqual(['position', 'questionKey', 'slots', 'correct', 'tags']);
    });

    it('uses the id of a question as its key', () => {
        const { blind } = blindForm([{ position: 1, raw: { ...plainQuestion, id: 'kept-key' } }], 'seed-1');

        expect(blind[0]?.questionKey).toBe('kept-key');
    });
});
