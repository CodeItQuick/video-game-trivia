import { describe, it, expect } from 'vitest';
import { branchRating, levelHistogram, TOP_LEVEL, UNPLAYED } from '../src/branch-rating.js';

describe('branchRating', () => {
    it('rates the easy tier as the first rung', () => {
        expect(branchRating('easy')).toEqual({ level: 1, label: 'Junior', tier: 'easy' });
    });

    it('rates the medium tier as the second rung', () => {
        expect(branchRating('medium')).toEqual({ level: 2, label: 'Mid-Level', tier: 'medium' });
    });

    it('rates the hard tier as the third rung', () => {
        expect(branchRating('hard')).toEqual({ level: 3, label: 'Senior', tier: 'hard' });
    });

    it('rates the extreme tier as the top rung', () => {
        expect(branchRating('extreme')).toEqual({ level: TOP_LEVEL, label: 'Staff', tier: 'extreme' });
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
