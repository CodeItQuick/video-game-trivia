"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TOP_LEVEL = exports.UNPLAYED = void 0;
exports.accuracyOf = accuracyOf;
exports.branchRating = branchRating;
exports.levelHistogram = levelHistogram;
/**
 * The four rungs, named as the statistics screen already names them, so a
 * player who reads both sees one ladder rather than two.
 */
const RUNGS = {
    easy: { level: 1, label: 'Junior' },
    medium: { level: 2, label: 'Mid-Level' },
    hard: { level: 3, label: 'Senior' },
    extreme: { level: 4, label: 'Staff' },
};
/** Level 0 is the absence of a sitting, and says so rather than reading as a score of nothing. */
exports.UNPLAYED = { level: 0, label: 'Not started', tier: null, accuracy: null };
/**
 * The percentage this record represents, or null when there is nothing to
 * divide by. A player with no graded answers has no accuracy, which is not the
 * same as an accuracy of zero.
 */
function accuracyOf(record) {
    if (!record || record.answered <= 0)
        return null;
    return Math.round((record.correct / record.answered) * 100);
}
exports.TOP_LEVEL = 4;
/**
 * The rating for a stored tier. An unknown tier rates as unplayed: the store
 * answers null when it cannot read, and a wrong guess would put a player
 * somewhere they never reached.
 */
function branchRating(tier, record = null) {
    if (!tier)
        return exports.UNPLAYED;
    const rung = RUNGS[tier];
    if (!rung)
        return exports.UNPLAYED;
    return {
        level: rung.level,
        label: rung.label,
        tier: tier,
        accuracy: accuracyOf(record),
    };
}
/**
 * A count of players per tier, restated as a count per rung, so `cohortRank`
 * can rank a level in it. QUIZ-123.
 *
 * A tier nothing recognises is dropped rather than counted at level 0: it would
 * otherwise pad the cohort with plays that beat nobody and flatter every
 * percentile above it.
 */
function levelHistogram(distribution) {
    const histogram = {};
    for (const [tier, players] of Object.entries(distribution)) {
        const rung = RUNGS[tier];
        if (!rung)
            continue;
        histogram[rung.level] = (histogram[rung.level] ?? 0) + players;
    }
    return histogram;
}
