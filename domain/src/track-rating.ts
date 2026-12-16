/**
One number for a whole role. QUIZ-122, reworked by QUIZ-152.

Thirteen rungs do not answer "how good is this person at backend work", which
is the question the role framing invites, so the branches roll up the way
Pluralsight's Role IQ sits over its Skill IQs.

It used to be the mean rung as a share of the top rung. Rungs are now
quarters of a threshold, so that mean moved in 25% steps and reported a
coarser number than the data holds. Summing the progress and dividing by the
summed thresholds says the same thing at the resolution actually available.

The coverage travels with the score and is not optional. A score of 100 over
one branch of nine is not mastery of the role, and the fraction is the only
thing that stops it reading as one.
*/
export type TrackRating = {
    /**
    Summed progress as a percentage of summed thresholds, 0 to 100.
    */
    score: number;
    /**
    Branches the player has finished.
    */
    complete: number;
    /**
    Branches that could be sat. A branch with no bank is not counted, because
    a player cannot be marked down for a quiz that does not exist yet.
    */
    rateable: number;
};

/**
What one branch contributes to the roll-up. Null on a branch with no bank.
*/
export type BranchStanding = {
    progress: number;
    threshold: number;
    complete: boolean;
};

/**
The roll-up over one track's branches. A null standing is a branch with no
bank and is left out of both sums; an unstarted branch contributes zero
progress against its full threshold, so the score falls when the role grows a
branch nobody has sat.

The score is capped at 100. Progress keeps rising after a branch is finished,
so without the cap a player who kept answering would read as more than a
whole role.
*/
export function trackRating(standings: readonly (BranchStanding | null)[]): TrackRating {
    const rateable = standings.filter((standing): standing is BranchStanding => standing !== null);
    if (rateable.length === 0) {return { score: 0, complete: 0, rateable: 0 };}

    let earned = 0;
    let needed = 0;
    for (const standing of rateable) {
        const progress = Math.max(0, standing.progress);
        const threshold = Math.max(0, standing.threshold);
        earned += progress;
        needed += threshold;
    }

    // A role whose banks are all unreadable has nothing to divide by, which
    // is a score of zero rather than a division by zero.
    const score = scoreOf(earned, needed);
    const completeStandings = rateable.filter(standing => standing.complete);
    return {
        score,
        complete: completeStandings.length,
        rateable: rateable.length,
    };
}

function scoreOf(earned: number, needed: number): number {
    if (needed === 0) {return 0;}

    const percentage = (earned / needed) * 100;
    const roundedPercentage = Math.round(percentage);
    const cappedPercentage = Math.min(100, roundedPercentage);
    return cappedPercentage;
}
