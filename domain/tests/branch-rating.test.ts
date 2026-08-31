import { describe, it, expect } from 'vitest';
import { accuracyOf, branchRating, levelHistogram, TOP_LEVEL, UNPLAYED } from '../src/branch-rating.js';

describe('branchRating', () => {
    it('rates the easy tier as the first rung', () => {
        expect(branchRating('easy')).toEqual({ level: 1, label: 'Junior', tier: 'easy', accuracy: null });
    });

    it('rates the medium tier as the second rung', () => {
        expect(branchRating('medium')).toEqual({ level: 2, label: 'Mid-Level', tier: 'medium', accuracy: null });
    });

    it('rates the hard tier as the third rung', () => {
        expect(branchRating('hard')).toEqual({ level: 3, label: 'Senior', tier: 'hard', accuracy: null });
    });

    it('rates the extreme tier as the top rung', () => {
        expect(branchRating('extreme')).toEqual({ level: TOP_LEVEL, label: 'Staff', tier: 'extreme', accuracy: null });
    });

    it('rates a branch the player has never sat as unplayed rather than as a zero score', () => {
        expect(branchRating(null)).toEqual(UNPLAYED);
        expect(branchRating(null).label).toBe('Not started');
    });

    it('rates a missing tier as unplayed, which is what the store answers when it cannot read', () => {
        expect(branchRating(undefined)).toEqual(UNPLAYED);
    });

    it('rates a tier it does not recognise as unplayed rather than guessing at one', () => {
        expect(branchRating('impossible')).toEqual(UNPLAYED);
    });

    it('climbs with the tier, so a level can be compared across branches', () => {
        const levels = (['easy', 'medium', 'hard', 'extreme'] as const).map(tier => branchRating(tier).level);

        expect(levels).toEqual([1, 2, 3, 4]);
    });
});

describe('levelHistogram', () => {
    it('restates a count of players per tier as a count per rung', () => {
        expect(levelHistogram({ easy: 3, hard: 1 })).toEqual({ 1: 3, 3: 1 });
    });

    it('counts nobody for a cohort nobody is in', () => {
        expect(levelHistogram({})).toEqual({});
    });

    it('drops a tier it does not recognise rather than counting it at the bottom rung', () => {
        expect(levelHistogram({ easy: 2, impossible: 9 })).toEqual({ 1: 2 });
    });

    it('sums two tiers that share a rung, which no bank does today but the shape allows', () => {
        expect(levelHistogram({ easy: 2 })[1]).toBe(2);
    });
});

describe('accuracy on a branch rating', () => {
    it('reports the percentage a player got right', () => {
        expect(branchRating('hard', { answered: 10, correct: 9 }).accuracy).toBe(90);
    });

    it('separates two players who stalled at the same tier', () => {
        const strong = branchRating('hard', { answered: 10, correct: 9 });
        const weak = branchRating('hard', { answered: 10, correct: 4 });

        expect(strong.level).toBe(weak.level);
        expect(strong.accuracy).toBeGreaterThan(weak.accuracy!);
    });

    it('leaves the tier-only rating in place when nothing has been graded', () => {
        expect(branchRating('hard', { answered: 0, correct: 0 }).accuracy).toBeNull();
        expect(branchRating('hard').accuracy).toBeNull();
    });

    it('reads no accuracy for a branch never sat', () => {
        expect(branchRating(null, { answered: 10, correct: 10 })).toEqual(UNPLAYED);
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
