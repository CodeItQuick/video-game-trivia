import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { topTierMmrFor } = require('../src/domain/dist/questioners/player-questioner');
const { thresholdFor } = require('../src/domain/dist/branch-rating');

/**
QUIZ-151. What completes a branch is six times the MMR of its bank's hardest
question, so the banks stay comparable without sharing a scale.
*/
describe('topTierMmrFor', () => {
    it('reads the hardest question of a bank', () => {
        expect(topTierMmrFor('concurrency')).toBe(400);
    });

    // Code Quality runs 250/500/1000/2000. A flat threshold would finish it on a
    // single correct answer and ask six of everywhere else.
    it('follows an outlier scale rather than assuming 400', () => {
        expect(topTierMmrFor('code-quality')).toBe(2000);
        const threshold = thresholdFor(topTierMmrFor('code-quality'));
        expect(threshold).toBe(12_000);
    });

    it('gives Fundamentals the same threshold as the other 400-top banks', () => {
        const threshold = thresholdFor(topTierMmrFor('developer'));
        expect(threshold).toBe(2400);
    });

    /**
    `QuestionerFactory.create` cannot report a miss: an unknown type falls
    back to a real quiz. Without the registry check, a typo would take the
    developer bank's top tier as this branch's threshold and look like it
    worked, which is the trap the factory's own comment warns about.
    */
    it('answers zero for a type no questioner answers to', () => {
        expect(topTierMmrFor('code_quality')).toBe(0);
        expect(topTierMmrFor('not-a-quiz')).toBe(0);
    });

    it('turns an unknown type into no threshold rather than a borrowed one', () => {
        const threshold = thresholdFor(topTierMmrFor('not-a-quiz'));
        expect(threshold).toBe(0);
    });

    it('answers the same figure twice, since a bank is fixed for the process', () => {
        expect(topTierMmrFor('security')).toBe(topTierMmrFor('security'));
    });
});
