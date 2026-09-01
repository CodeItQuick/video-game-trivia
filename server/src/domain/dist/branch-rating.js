"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TOP_LEVEL = exports.UNPLAYED = void 0;
exports.accuracyOf = accuracyOf;
exports.levelFor = levelFor;
exports.branchRating = branchRating;
exports.levelHistogram = levelHistogram;
/**
 * The four rungs, named as the statistics screen already names them, so a
 * player who reads both sees one ladder rather than two.
 *
 * `at` is the share of the bank the rung starts at. Staff is the whole bank:
 * the role track promises a finish line, and a rung reachable with a quarter of
 * the questions unanswered is not one.
 */
const RUNGS = [
    { at: 1, level: 4, label: 'Staff' },
    { at: 0.75, level: 3, label: 'Senior' },
    { at: 0.5, level: 2, label: 'Mid-Level' },
    { at: 0.25, level: 1, label: 'Junior' },
];
/** Level 0 is the absence of a sitting, and says so rather than reading as a score of nothing. */
exports.UNPLAYED = { level: 0, label: 'Not started', correct: 0, of: 0, accuracy: null };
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
/** The rung a player stands on with `correct` of a bank of `of`. QUIZ-147. */
function levelFor(correct, of) {
    if (of <= 0 || correct <= 0)
        return 0;
    const share = Math.min(correct, of) / of;
    return RUNGS.find(rung => share >= rung.at)?.level ?? 0;
}
/**
 * The rating for a count of correct answers over a bank size.
 *
 * A bank of nothing rates as unplayed rather than dividing by zero: there is no
 * branch to have reached, which is what a branch with no bank answers.
 */
function branchRating(correct, of, record = null) {
    if (!of || of <= 0)
        return exports.UNPLAYED;
    const answered = Math.min(Math.max(correct ?? 0, 0), of);
    const level = levelFor(answered, of);
    return {
        level,
        // Below the first rung the player is "Not started", and the count still
        // travels: they have answered something, and a screen that says zero
        // where they answered nine is wrong about the only fact it has.
        label: RUNGS.find(rung => rung.level === level)?.label ?? exports.UNPLAYED.label,
        correct: answered,
        of,
        accuracy: accuracyOf(record),
    };
}
/**
 * A branch's cohort, as a count of players per rung. QUIZ-123, re-sourced by
 * QUIZ-151.
 *
 * It used to restate a histogram of stored tiers. A bank sitting no longer
 * moves a tier (QUIZ-145) and the rating no longer comes from one (QUIZ-147),
 * so that ladder stopped moving and ranking against it would have read as a
 * real rank without being one.
 *
 * `counts` is one correct-answer count per player who has any record on the
 * branch. No player is named in it, the way the tier distribution it replaces
 * was also deliberately anonymous.
 */
function levelHistogram(counts, of) {
    const histogram = {};
    for (const correct of counts) {
        const level = levelFor(correct, of);
        histogram[level] = (histogram[level] ?? 0) + 1;
    }
    return histogram;
}
