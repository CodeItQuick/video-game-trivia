"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TOP_LEVEL = exports.UNPLAYED = exports.THRESHOLD_TOP_TIER_QUESTIONS = void 0;
exports.thresholdFor = thresholdFor;
exports.accuracyOf = accuracyOf;
exports.branchRating = branchRating;
exports.doesReachThreshold = doesReachThreshold;
/**
The four rungs, named as the statistics screen already names them, so a
player who reads both sees one ladder rather than two.

Each rung is a quarter of the threshold. Reaching the top of the fourth is
completing the branch, so Staff and complete are the same event rather than
two things a player has to reconcile.
*/
const RUNGS = [
    { level: 1, label: 'Junior' },
    { level: 2, label: 'Mid-Level' },
    { level: 3, label: 'Senior' },
    { level: 4, label: 'Staff' },
];
/**
How many top-tier questions' worth of correct work completes a branch.

The threshold is relative to the bank rather than a fixed number of points,
because the banks do not share a scale: the top tier is worth 400 in twelve
of them, 385 in Fundamentals and 2,000 in Code Quality. A flat threshold
would complete Code Quality on a single correct answer and ask six of
everywhere else.
*/
exports.THRESHOLD_TOP_TIER_QUESTIONS = 6;
/**
What completes a branch whose hardest question is worth `topTierMmr`.
*/
function thresholdFor(topTierMmr) {
    const roundedMmr = Math.round(topTierMmr);
    const nonNegativeMmr = Math.max(0, roundedMmr);
    return nonNegativeMmr * exports.THRESHOLD_TOP_TIER_QUESTIONS;
}
/**
Level 0 is the absence of a sitting, and says so rather than reading as a score of nothing.
*/
exports.UNPLAYED = {
    level: 0,
    label: 'Not started',
    progress: 0,
    threshold: 0,
};
/**
The percentage this record represents, or undefined when there is nothing to
divide by. A player with no graded answers has no accuracy, which is not the
same as an accuracy of zero.

No longer shown on the track: a correctness rate on a roadmap card stops
being feedback about a sitting and becomes a label on a person. It is kept
because the results screen still reports one sitting's own accuracy.
*/
function accuracyOf(record) {
    if (!record) {
        return undefined;
    }
    if (record.answered <= 0) {
        return undefined;
    }
    const percentage = (record.correct / record.answered) * 100;
    const roundedPercentage = Math.round(percentage);
    return roundedPercentage;
}
exports.TOP_LEVEL = 4;
/**
The rating for a branch this player has met.

`isStarted` is whether the player has ever been asked a question here, and it
is not the same as progress being zero. A player who opened a branch and
answered badly sits at the floor, which is a different thing from never
having tried, and the two must read differently.

A branch whose threshold is unknown rates as unplayed rather than dividing by
zero: an unreadable bank is not evidence about the player.
*/
function branchRating(progress, threshold, isStarted) {
    if (!isStarted) {
        return exports.UNPLAYED;
    }
    if (threshold <= 0) {
        return exports.UNPLAYED;
    }
    const earned = Math.max(0, progress);
    const lastRung = RUNGS.length - 1;
    const scaledProgress = (earned / threshold) * RUNGS.length;
    const reachedRung = Math.floor(scaledProgress);
    const quarter = Math.min(lastRung, reachedRung);
    const rung = RUNGS[quarter];
    return { level: rung.level, label: rung.label, progress: earned, threshold };
}
/**
Whether this much progress finishes the branch. Completion itself is stored.
*/
function doesReachThreshold(progress, threshold) {
    return threshold > 0 && progress >= threshold;
}
