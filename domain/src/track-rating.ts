import { TOP_LEVEL } from './branch-rating.js';
import type { BranchRating } from './branch-rating.js';

/**
 * One number for a whole role. QUIZ-122.
 *
 * Thirteen rungs do not answer "how good is this person at backend work", which
 * is the question the role framing invites, so the branches roll up the way
 * Pluralsight's Role IQ sits over its Skill IQs.
 *
 * The coverage travels with the score and is not optional. A score of 100 over
 * one branch of nine is not mastery of the role, and the fraction is the only
 * thing that stops it reading as one.
 */
export type TrackRating = {
    /** The mean rung as a percentage of the top rung, 0 to 100. */
    score: number;
    /** Branches the player has sat at least once. */
    attempted: number;
    /**
     * Branches that could be sat. A branch with no bank is not counted, because
     * a player cannot be marked down for a quiz that does not exist yet.
     */
    rateable: number;
};

/**
 * The roll-up over one track's branch ratings. A null rating is a branch with
 * no bank and is left out entirely; an unplayed branch counts as a zero, so the
 * score falls when the role grows a branch nobody has sat.
 */
export function trackRating(ratings: readonly (BranchRating | null)[]): TrackRating {
    const rateable = ratings.filter((rating): rating is BranchRating => rating !== null);
    if (rateable.length === 0) return { score: 0, attempted: 0, rateable: 0 };

    const total = rateable.reduce((sum, rating) => sum + rating.level, 0);

    return {
        score: Math.round((total / (rateable.length * TOP_LEVEL)) * 100),
        attempted: rateable.filter(rating => rating.level > 0).length,
        rateable: rateable.length,
    };
}
