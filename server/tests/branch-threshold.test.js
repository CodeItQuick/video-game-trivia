import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { topTierMmrFor } = require('../src/domain/dist/questioners/player-questioner');
const { thresholdFor } = require('../src/domain/dist/branch-rating');

/**
QUIZ-151. What completes a branch is six times the MMR of its bank's hardest
question, so the banks stay comparable without sharing a scale.
*/
describe('topTierMmrFor', () => {
    it('reads the hardest question of a bank', () => {
        const topTierMmr = topTierMmrFor('concurrency');
        expect(topTierMmr).toBe(400);
    });

    // Code Quality runs 250/500/1000/2000. A flat threshold would finish it on a
    // single correct answer and ask six of everywhere else.
    it('follows an outlier scale rather than assuming 400', () => {
        const topTierMmr = topTierMmrFor('code-quality');
        expect(topTierMmr).toBe(2000);
        const threshold = thresholdFor(topTierMmr);
        expect(threshold).toBe(12_000);
    });

    it('gives Fundamentals the same threshold as the other 400-top banks', () => {
        const topTierMmr = topTierMmrFor('developer');
        const threshold = thresholdFor(topTierMmr);
        expect(threshold).toBe(2400);
    });

    /**
    `QuestionerFactory.create` cannot report a miss: an unknown type falls
    back to a real quiz. Without the registry check, a typo would take the
    developer bank's top tier as this branch's threshold and look like it
    worked, which is the trap the factory's own comment warns about.
    */
    it('answers zero for a type no questioner answers to', () => {
        const underscoredTopTierMmr = topTierMmrFor('code_quality');
        expect(underscoredTopTierMmr).toBe(0);
        const unknownTopTierMmr = topTierMmrFor('not-a-quiz');
        expect(unknownTopTierMmr).toBe(0);
    });

    it('turns an unknown type into no threshold rather than a borrowed one', () => {
        const topTierMmr = topTierMmrFor('not-a-quiz');
        const threshold = thresholdFor(topTierMmr);
        expect(threshold).toBe(0);
    });

    it('answers the same figure twice, since a bank is fixed for the process', () => {
        const firstRead = topTierMmrFor('security');
        const secondRead = topTierMmrFor('security');
        expect(firstRead).toBe(secondRead);
    });
});
