import { describe, it, expect } from 'vitest';
import {
    accuracyOf,
    branchRating,
    doesReachThreshold,
    thresholdFor,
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
        const threshold = thresholdFor(400);

        expect(threshold).toBe(2400);
    });

    /**
    The reason the threshold is relative at all. The top tier is worth 400 in
    twelve banks and 2,000 in Code Quality, so a flat number would complete
    Code Quality on one correct answer and ask six of everywhere else.
    */
    it('scales with the bank, so an outlier scale asks the same work', () => {
        const codeQualityThreshold = thresholdFor(2000);
        const typicalThreshold = thresholdFor(400);

        expect(codeQualityThreshold).toBe(12_000);
        expect(typicalThreshold).toBe(2400);
    });

    it('answers zero for a bank whose questions are worth nothing', () => {
        const threshold = thresholdFor(0);

        expect(threshold).toBe(0);
    });

    it('never answers a negative threshold', () => {
        const threshold = thresholdFor(-400);

        expect(threshold).toBe(0);
    });
});

describe('branchRating', () => {
    it('rates a branch the player has never been asked about as not started', () => {
        const rating = branchRating(0, THRESHOLD, false);

        expect(rating).toEqual({ level: 0, label: 'Not started', progress: 0, threshold: 0 });
    });

    /**
    The distinction the floor at zero creates. A player who answered badly is
    at the bottom of the ladder; a player who never tried is not on it.
    */
    it('separates a player at the floor from one who never started', () => {
        const flooredLabel = after(0).label;
        const neverStartedLabel = branchRating(0, THRESHOLD, false).label;

        expect(flooredLabel).toBe('Junior');
        expect(neverStartedLabel).toBe('Not started');
    });

    it('rates the first quarter of the threshold as Junior', () => {
        const firstRating = after(1);
        const lastLabel = after(599).label;

        expect(firstRating).toEqual({ level: 1, label: 'Junior', progress: 1, threshold: THRESHOLD });
        expect(lastLabel).toBe('Junior');
    });

    it('rates the second quarter as Mid-Level', () => {
        const firstLabel = after(600).label;
        const lastLabel = after(1199).label;

        expect(firstLabel).toBe('Mid-Level');
        expect(lastLabel).toBe('Mid-Level');
    });

    it('rates the third quarter as Senior', () => {
        const firstLabel = after(1200).label;
        const lastLabel = after(1799).label;

        expect(firstLabel).toBe('Senior');
        expect(lastLabel).toBe('Senior');
    });

    it('rates the last quarter as Staff', () => {
        const firstLabel = after(1800).label;
        const lastLabel = after(THRESHOLD).label;

        expect(firstLabel).toBe('Staff');
        expect(lastLabel).toBe('Staff');
    });

    // A player may pass the threshold and keep answering. The rung stops at the
    // top rather than running off the end of the ladder.
    it('stays at the top rung once the threshold is passed', () => {
        const progressPastThreshold = THRESHOLD * 3;
        const rating = after(progressPastThreshold);

        expect(rating).toEqual({
            level: TOP_LEVEL, label: 'Staff', progress: 7200, threshold: THRESHOLD
        });
    });

    // Progress is floored at zero where it is stored. A negative reaching this
    // far is a bug elsewhere, and the rating must not report a negative rung.
    it('treats progress below zero as the floor', () => {
        const rating = after(-500);

        expect(rating).toEqual({
            level: 1, label: 'Junior', progress: 0, threshold: THRESHOLD
        });
    });

    // A bank whose threshold could not be worked out is not evidence about the
    // player, so it must not rate them at the bottom.
    it('rates a branch with no threshold as not started, not as Junior', () => {
        const rating = branchRating(500, 0, true);

        expect(rating).toEqual({ level: 0, label: 'Not started', progress: 0, threshold: 0 });
    });

    it('climbs with progress, so a level can be compared across branches', () => {
        const progressPerBranch = [0, 700, 1300, 1900];
        const levels = progressPerBranch.map(progress => {
            const rating = after(progress);
            return rating.level;
        });

        expect(levels).toEqual([1, 2, 3, 4]);
    });
});

describe('doesReachThreshold', () => {
    it('is reached exactly at the threshold', () => {
        const isReached = doesReachThreshold(THRESHOLD, THRESHOLD);

        expect(isReached).toBe(true);
    });

    it('is not reached one short of it', () => {
        const oneShort = THRESHOLD - 1;
        const isReached = doesReachThreshold(oneShort, THRESHOLD);

        expect(isReached).toBe(false);
    });

    it('is never reached on a branch with no threshold', () => {
        const isReached = doesReachThreshold(5000, 0);

        expect(isReached).toBe(false);
    });
});

describe('accuracyOf', () => {
    it('reports the percentage a player got right', () => {
        const accuracy = accuracyOf({ answered: 10, correct: 7 });

        expect(accuracy).toBe(70);
    });

    it('answers undefined when nothing has been graded, which is not an accuracy of zero', () => {
        const zeroAnsweredAccuracy = accuracyOf({ answered: 0, correct: 0 });
        const fixtureAccuracy = accuracyOf(noAnswerRecord);
        const missingRecordAccuracy = accuracyOf(undefined);

        expect(zeroAnsweredAccuracy).toBeUndefined();
        expect(fixtureAccuracy).toBeUndefined();
        expect(missingRecordAccuracy).toBeUndefined();
    });
});
