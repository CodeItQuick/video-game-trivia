import { describe, it, expect } from 'vitest';
import { trackRating } from '../src/track-rating.js';
import { branchRating, thresholdFor, UNPLAYED } from '../src/branch-rating.js';

const THRESHOLD = thresholdFor(400);

/** A branch rated at one of the four rungs, by the progress that reaches it. */
const at = (rung: 1 | 2 | 3 | 4) =>
    branchRating((THRESHOLD / 4) * (rung - 1), THRESHOLD, true);

describe('trackRating', () => {
    it('scores a role nobody has sat at zero', () => {
        expect(trackRating([UNPLAYED, UNPLAYED])).toEqual({ score: 0, attempted: 0, rateable: 2 });
    });

    it('scores a role sat to the top rung on every branch at a hundred', () => {
        expect(trackRating([at(4), at(4)]))
            .toEqual({ score: 100, attempted: 2, rateable: 2 });
    });

    it('scores the mean rung as a share of the top rung', () => {
        // Senior is 3 of 4, Junior is 1 of 4, so the mean is 2 of 4.
        expect(trackRating([at(3), at(1)]).score).toBe(50);
    });

    it('counts a branch with no bank neither for nor against the player', () => {
        expect(trackRating([at(4), null])).toEqual({ score: 100, attempted: 1, rateable: 1 });
    });

    it('reports how many branches were attempted, so the score cannot read as mastery', () => {
        expect(trackRating([at(4), UNPLAYED, UNPLAYED]))
            .toEqual({ score: 33, attempted: 1, rateable: 3 });
    });

    it('falls when the role grows a branch nobody has sat', () => {
        const before = trackRating([at(4)]).score;
        const after = trackRating([at(4), UNPLAYED]).score;

        expect(after).toBeLessThan(before);
    });

    it('does not rise when the role grows a branch nobody has sat', () => {
        const before = trackRating([at(1), at(3)]).score;
        const after = trackRating([at(1), at(3), UNPLAYED]).score;

        expect(after).toBeLessThanOrEqual(before);
    });

    it('scores a role with no rateable branch at zero rather than dividing by nothing', () => {
        expect(trackRating([null, null])).toEqual({ score: 0, attempted: 0, rateable: 0 });
        expect(trackRating([])).toEqual({ score: 0, attempted: 0, rateable: 0 });
    });
});
