import { describe, it, expect } from 'vitest';
import { cohortRank } from '../src/cohort-rank.js';

// QUIZ-077. The histogram is score to number of plays, and nothing else: it is
// a counter, not an identity.

describe('cohortRank', () => {
    it('says nothing at all below the threshold of plays', () => {
        expect(cohortRank(7, { 7: 3 }, 20)).toEqual({ plays: 3, percentile: null, threshold: 20 });
    });

    it('counts the plays it holds, so a screen can say how far off the threshold is', () => {
        expect(cohortRank(7, { 4: 2, 7: 3 }, 20).plays).toBe(5);
    });

    it('ranks a score against real plays once the threshold is met', () => {
        expect(cohortRank(8, { 2: 5, 8: 5 }, 10).percentile).toBe(50);
    });

    it('counts a tie as beaten by nobody, so a common score is not an achievement', () => {
        expect(cohortRank(5, { 5: 10 }, 10).percentile).toBe(0);
    });

    it('ranks the best score above every play below it', () => {
        expect(cohortRank(10, { 1: 9, 10: 1 }, 10).percentile).toBe(90);
    });

    it('ranks the worst score at nothing', () => {
        expect(cohortRank(0, { 0: 1, 9: 9 }, 10).percentile).toBe(0);
    });

    it('reads an empty histogram as no plays rather than as a division by zero', () => {
        expect(cohortRank(7, {}, 20)).toEqual({ plays: 0, percentile: null, threshold: 20 });
    });

    it('ranks against a histogram with exactly the threshold in it', () => {
        expect(cohortRank(3, { 1: 1, 5: 1 }, 2).percentile).toBe(50);
    });
});
