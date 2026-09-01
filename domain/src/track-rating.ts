import { TOP_LEVEL, UNPLAYED } from './branch-rating.js';
import type { BranchRating, Level } from './branch-rating.js';

/**
 * One rating for a whole role. QUIZ-122, rebuilt by QUIZ-150.
 *
 * It used to be `27 / 100` over `13 of 13 branches attempted`, which measured
 * two different things. The score was the mean rung as a percentage of the top
 * rung, and a branch counted as attempted after a single answer, so a player
 * who answered one question everywhere read as fully covered and one third
 * competent. Neither number named a next step.
 *
 * The level is now the **lowest** rung across the branches, so "Staff on all
 * thirteen" and "Staff Backend Developer" are the same statement and the finish
 * line the track promises is the one the header shows. The counts travel with
 * it for the reason the coverage always did: one branch at Staff must not read
 * as mastery of the role.
 */
export type TrackRating = {
    /** The rung every rateable branch has at least reached. */
    level: Level;
    label: string;
    /** Branches at the top rung. Reaching `rateable` is finishing the role. */
    atStaff: number;
    /** Branches the player has answered anything on. */
    started: number;
    /**
     * Branches that could be sat. A branch with no bank is not counted, because
     * a player cannot be marked down for a quiz that does not exist yet.
     */
    rateable: number;
};

/** A role with nothing to rate is not started, rather than finished by default. */
const NOTHING_RATEABLE: TrackRating = {
    level: 0,
    label: UNPLAYED.label,
    atStaff: 0,
    started: 0,
    rateable: 0,
};

/**
 * The roll-up over one track's branch ratings. A null rating is a branch with
 * no bank and is left out entirely; a branch nobody has started holds the role
 * at level 0, which is what stops the label running ahead of the work.
 */
export function trackRating(ratings: readonly (BranchRating | null)[]): TrackRating {
    const rateable = ratings.filter((rating): rating is BranchRating => rating !== null);
    if (rateable.length === 0) return NOTHING_RATEABLE;

    const floor = rateable.reduce<BranchRating>(
        (lowest, rating) => (rating.level < lowest.level ? rating : lowest),
        rateable[0],
    );

    return {
        level: floor.level,
        label: floor.label,
        atStaff: rateable.filter(rating => rating.level === TOP_LEVEL).length,
        started: rateable.filter(rating => rating.correct > 0).length,
        rateable: rateable.length,
    };
}
