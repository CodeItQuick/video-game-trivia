import { describe, it, expect } from 'vitest';
import { accuracyOf, branchRating, levelFor, levelHistogram, TOP_LEVEL, UNPLAYED } from '../src/branch-rating.js';

/** A bank of forty, which is what QUIZ-148 caps every branch to. */
const BANK = 40;

describe('branchRating', () => {
    it('rates a quarter of the bank as the first rung', () => {
        expect(branchRating(10, BANK)).toMatchObject({ level: 1, label: 'Junior' });
    });

    it('rates half the bank as the second rung', () => {
        expect(branchRating(20, BANK)).toMatchObject({ level: 2, label: 'Mid-Level' });
    });

    it('rates three quarters of the bank as the third rung', () => {
        expect(branchRating(30, BANK)).toMatchObject({ level: 3, label: 'Senior' });
    });

    it('rates the whole bank as the top rung', () => {
        expect(branchRating(40, BANK)).toMatchObject({ level: TOP_LEVEL, label: 'Staff' });
    });

    it('reaches the top rung only on the whole bank, not one question short', () => {
        expect(branchRating(39, BANK).level).toBe(3);
    });

    it('rates a branch the player has answered nothing on as not started', () => {
        expect(branchRating(0, BANK)).toMatchObject({ level: 0, label: 'Not started' });
    });

    it('rates a branch with no bank as unplayed rather than dividing by zero', () => {
        expect(branchRating(5, 0)).toEqual(UNPLAYED);
        expect(branchRating(5, null)).toEqual(UNPLAYED);
    });

    it('rates a missing count as nothing answered, which is what a store with no row means', () => {
        expect(branchRating(null, BANK).level).toBe(0);
        expect(branchRating(undefined, BANK).level).toBe(0);
    });

    it('carries the count and the bank size, so a screen can say how far is left', () => {
        expect(branchRating(17, BANK)).toMatchObject({ correct: 17, of: BANK });
    });

    it('reports the count below the first rung too, rather than a zero it did not measure', () => {
        expect(branchRating(9, BANK).correct).toBe(9);
    });

    it('never rates above the top rung, however the count was arrived at', () => {
        expect(branchRating(999, BANK)).toMatchObject({ level: TOP_LEVEL, correct: BANK });
    });

    it('climbs with the count, so a level can be compared across branches', () => {
        const levels = [0, 10, 20, 30, 40].map(correct => branchRating(correct, BANK).level);

        expect(levels).toEqual([0, 1, 2, 3, 4]);
    });

    it('never falls when the count rises, which is the point of the rebuild', () => {
        const climbing = [0, 5, 10, 25, 31, 40].map(correct => branchRating(correct, BANK).level);
        const sorted = [...climbing].sort((first, second) => first - second);

        expect(climbing).toEqual(sorted);
    });

    it('rates a bank smaller than the cap on its own size', () => {
        expect(branchRating(3, 12).level).toBe(1);
        expect(branchRating(12, 12).level).toBe(TOP_LEVEL);
    });
});

describe('levelFor', () => {
    it('reads a share below the first rung as no rung at all', () => {
        expect(levelFor(9, BANK)).toBe(0);
    });

    it('reads nothing answered and nothing to answer as no rung', () => {
        expect(levelFor(0, BANK)).toBe(0);
        expect(levelFor(10, 0)).toBe(0);
    });
});

describe('levelHistogram', () => {
    it('buckets a count per player into a count per rung', () => {
        expect(levelHistogram([10, 10, 10, 30], BANK)).toEqual({ 1: 3, 3: 1 });
    });

    it('counts nobody for a cohort nobody is in', () => {
        expect(levelHistogram([], BANK)).toEqual({});
    });

    it('counts a player below the first rung, who is in the cohort and beats nobody', () => {
        expect(levelHistogram([2, 20], BANK)).toEqual({ 0: 1, 2: 1 });
    });
});

describe('accuracy on a branch rating', () => {
    it('reports the percentage a player got right', () => {
        expect(branchRating(20, BANK, { answered: 10, correct: 9 }).accuracy).toBe(90);
    });

    it('separates two players who are the same distance through the bank', () => {
        const strong = branchRating(20, BANK, { answered: 20, correct: 20 });
        const weak = branchRating(20, BANK, { answered: 40, correct: 20 });

        expect(strong.level).toBe(weak.level);
        expect(strong.accuracy).toBeGreaterThan(weak.accuracy!);
    });

    it('leaves accuracy null when nothing has been graded', () => {
        expect(branchRating(20, BANK, { answered: 0, correct: 0 }).accuracy).toBeNull();
        expect(branchRating(20, BANK).accuracy).toBeNull();
    });

    it('reads no accuracy for a branch with no bank', () => {
        expect(branchRating(10, 0, { answered: 10, correct: 10 })).toEqual(UNPLAYED);
    });
});

describe('accuracyOf', () => {
    it('rounds to a whole percentage', () => {
        expect(accuracyOf({ answered: 3, correct: 2 })).toBe(67);
    });

    it('answers null rather than zero when nothing has been graded', () => {
        expect(accuracyOf({ answered: 0, correct: 0 })).toBeNull();
        expect(accuracyOf(null)).toBeNull();
        expect(accuracyOf(undefined)).toBeNull();
    });

    it('answers zero for a player who got everything wrong, which is not the same as null', () => {
        expect(accuracyOf({ answered: 8, correct: 0 })).toBe(0);
    });
});
