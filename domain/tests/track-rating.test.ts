import { describe, it, expect } from 'vitest';
import { trackRating } from '../src/track-rating.js';
import { thresholdFor } from '../src/branch-rating.js';
import { branchWithNoBank } from './fixtures/track-rating.json';

// A 400-top bank, which is twelve of the fourteen. Its threshold is 2,400.
const THRESHOLD = thresholdFor(400);

/**
A branch with this much progress against the standard threshold.
*/
const at = (progress: number, isComplete = progress >= THRESHOLD) =>
    ({ progress, threshold: THRESHOLD, complete: isComplete });

const UNSTARTED = at(0);
const FINISHED = at(THRESHOLD);

describe('trackRating', () => {
    it('scores a role with no rateable branch at zero rather than dividing by nothing', () => {
        expect(trackRating([])).toEqual({ score: 0, complete: 0, rateable: 0 });
        expect(trackRating([branchWithNoBank, branchWithNoBank])).toEqual({ score: 0, complete: 0, rateable: 0 });
    });

    it('scores a role nobody has sat at zero', () => {
        expect(trackRating([UNSTARTED, UNSTARTED]))
            .toEqual({ score: 0, complete: 0, rateable: 2 });
    });

    it('scores a role finished on every branch at a hundred', () => {
        expect(trackRating([FINISHED, FINISHED]))
            .toEqual({ score: 100, complete: 2, rateable: 2 });
    });

    it('sums the progress across branches rather than averaging their rungs', () => {
        // Half of one threshold and none of the other is a quarter of the role.
        const rating = trackRating([at(THRESHOLD / 2), UNSTARTED]);
        expect(rating.score).toBe(25);
    });

    /**
    The reason for the change. Rungs are quarters, so a mean of rungs moves in
    25% steps. Progress holds a finer figure and the roll-up now reports it.
    */
    it('reports a figure between the rungs, which a mean of rungs could not', () => {
        const rating = trackRating([at(600), at(300)]);

        expect(rating.score).toBe(19);
    });

    it('counts a branch with no bank neither for nor against the player', () => {
        expect(trackRating([FINISHED, branchWithNoBank]))
            .toEqual({ score: 100, complete: 1, rateable: 1 });
    });

    it('reports how many branches are complete, so the score cannot read as mastery', () => {
        expect(trackRating([FINISHED, UNSTARTED, UNSTARTED]))
            .toEqual({ score: 33, complete: 1, rateable: 3 });
    });

    // Progress keeps rising after a branch is finished, so without the cap a
    // player who kept answering would read as more than a whole role.
    it('caps the score at a hundred however far past the threshold a player goes', () => {
        const rating = trackRating([at(THRESHOLD * 5, true)]);

        expect(rating.score).toBe(100);
    });

    // Completion is permanent. A branch that has been finished stays counted
    // even after progress falls back below its threshold.
    it('counts a finished branch whose progress has since fallen', () => {
        const rating = trackRating([at(0, true), UNSTARTED]);

        expect(rating).toEqual({ score: 0, complete: 1, rateable: 2 });
    });

    it('treats a branch whose threshold is unknown as nothing to divide by', () => {
        expect(trackRating([{ progress: 0, threshold: 0, complete: false }]))
            .toEqual({ score: 0, complete: 0, rateable: 1 });
    });

    it('never scores below zero on progress that arrives negative', () => {
        expect(trackRating([{ progress: -900, threshold: THRESHOLD, complete: false }]).score).toBe(0);
    });
});
