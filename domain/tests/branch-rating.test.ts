import { describe, it, expect } from 'vitest';
import { branchRating, TOP_LEVEL, UNPLAYED } from '../src/branch-rating.js';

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
