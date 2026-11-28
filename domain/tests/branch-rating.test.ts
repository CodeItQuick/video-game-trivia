import { describe, it, expect } from 'vitest';
import {
    accuracyOf,
    branchRating,
    doesReachThreshold,
    thresholdFor,
    THRESHOLD_TOP_TIER_QUESTIONS,
    TOP_LEVEL,
} from '../src/branch-rating.js';
import { noAnswerRecord } from './fixtures/branch-rating.json';

// A 400-top bank, which is twelve of the fourteen. Its threshold is 2,400.
const THRESHOLD = thresholdFor(400);

/**
A player who has been asked something here, with this much progress.
*/
const after = (progress: number) => branchRating(progress, THRESHOLD, true);

describe('thresholdFor', () => {
    it('asks six top-tier questions worth of correct work', () => {
        expect(thresholdFor(400)).toBe(400 * THRESHOLD_TOP_TIER_QUESTIONS);
    });

    /**
    The reason the threshold is relative at all. The top tier is worth 400 in
    twelve banks and 2,000 in Code Quality, so a flat number would complete
    Code Quality on one correct answer and ask six of everywhere else.
    */
    it('scales with the bank, so an outlier scale asks the same work', () => {
        expect(thresholdFor(2000)).toBe(12_000);
        expect(thresholdFor(400)).toBe(2400);
    });

    it('answers zero for a bank whose questions are worth nothing', () => {
        expect(thresholdFor(0)).toBe(0);
    });

    it('never answers a negative threshold', () => {
        expect(thresholdFor(-400)).toBe(0);
    });
});

describe('branchRating', () => {
    it('rates a branch the player has never been asked about as not started', () => {
        expect(branchRating(0, THRESHOLD, false)).toEqual({ level: 0, label: 'Not started', progress: 0, threshold: 0 });
    });

    /**
    The distinction the floor at zero creates. A player who answered badly is
    at the bottom of the ladder; a player who never tried is not on it.
    */
    it('separates a player at the floor from one who never started', () => {
        expect(after(0).label).toBe('Junior');
        expect(branchRating(0, THRESHOLD, false).label).toBe('Not started');
    });

    it('rates the first quarter of the threshold as Junior', () => {
        expect(after(1)).toEqual({ level: 1, label: 'Junior', progress: 1, threshold: THRESHOLD });
        expect(after(599).label).toBe('Junior');
    });

    it('rates the second quarter as Mid-Level', () => {
        expect(after(600).label).toBe('Mid-Level');
        expect(after(1199).label).toBe('Mid-Level');
    });

    it('rates the third quarter as Senior', () => {
        expect(after(1200).label).toBe('Senior');
        expect(after(1799).label).toBe('Senior');
    });

    it('rates the last quarter as Staff', () => {
        expect(after(1800).label).toBe('Staff');
        expect(after(THRESHOLD).label).toBe('Staff');
    });

    // A player may pass the threshold and keep answering. The rung stops at the
    // top rather than running off the end of the ladder.
    it('stays at the top rung once the threshold is passed', () => {
        expect(after(THRESHOLD * 3)).toEqual({
            level: TOP_LEVEL, label: 'Staff', progress: THRESHOLD * 3, threshold: THRESHOLD
        });
    });

    // Progress is floored at zero where it is stored. A negative reaching this
    // far is a bug elsewhere, and the rating must not report a negative rung.
    it('treats progress below zero as the floor', () => {
        expect(after(-500)).toEqual({
            level: 1, label: 'Junior', progress: 0, threshold: THRESHOLD
        });
    });

    // A bank whose threshold could not be worked out is not evidence about the
    // player, so it must not rate them at the bottom.
    it('rates a branch with no threshold as not started, not as Junior', () => {
        expect(branchRating(500, 0, true)).toEqual({ level: 0, label: 'Not started', progress: 0, threshold: 0 });
    });

    it('climbs with progress, so a level can be compared across branches', () => {
        const levels = [0, 700, 1300, 1900].map(progress => after(progress).level);

        expect(levels).toEqual([1, 2, 3, 4]);
    });
});

describe('doesReachThreshold', () => {
    it('is reached exactly at the threshold', () => {
        expect(doesReachThreshold(THRESHOLD, THRESHOLD)).toBe(true);
    });

    it('is not reached one short of it', () => {
        expect(doesReachThreshold(THRESHOLD - 1, THRESHOLD)).toBe(false);
    });

    it('is never reached on a branch with no threshold', () => {
        expect(doesReachThreshold(5000, 0)).toBe(false);
    });
});

describe('accuracyOf', () => {
    it('reports the percentage a player got right', () => {
        expect(accuracyOf({ answered: 10, correct: 7 })).toBe(70);
    });

    it('answers undefined when nothing has been graded, which is not an accuracy of zero', () => {
        expect(accuracyOf({ answered: 0, correct: 0 })).toBeUndefined();
        expect(accuracyOf(noAnswerRecord)).toBeUndefined();
        expect(accuracyOf(undefined)).toBeUndefined();
    });
});
