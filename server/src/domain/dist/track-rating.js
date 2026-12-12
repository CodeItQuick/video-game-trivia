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
    if (rateable.length === 0)
        return { score: 0, complete: 0, rateable: 0 };
    const earned = rateable.reduce((sum, standing) => sum + Math.max(0, standing.progress), 0);
    const needed = rateable.reduce((sum, standing) => sum + Math.max(0, standing.threshold), 0);
    // A role whose banks are all unreadable has nothing to divide by, which
    // is a score of zero rather than a division by zero.
    const score = scoreOf(earned, needed);
    return {
        score,
        complete: rateable.filter(standing => standing.complete).length,
        rateable: rateable.length,
    };
}
function scoreOf(earned, needed) {
    if (needed === 0)
        return 0;
    const percentage = (earned / needed) * 100;
    const roundedPercentage = Math.round(percentage);
    return Math.min(100, roundedPercentage);
}
