"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackRating = trackRating;
/**
The roll-up over one track's branches. A null standing is a branch with no
bank and is left out of both sums; an unstarted branch contributes zero
progress against its full threshold, so the score falls when the role grows a
branch nobody has sat.

The score is capped at 100. Progress keeps rising after a branch is finished,
so without the cap a player who kept answering would read as more than a
whole role.
*/
function trackRating(standings) {
    const rateable = standings.filter((standing) => standing !== null);
    if (rateable.length === 0) {
        return { score: 0, complete: 0, rateable: 0 };
    }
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
function scoreOf(earned, needed) {
    if (needed === 0) {
        return 0;
    }
    const percentage = (earned / needed) * 100;
    const roundedPercentage = Math.round(percentage);
    const cappedPercentage = Math.min(100, roundedPercentage);
    return cappedPercentage;
}
