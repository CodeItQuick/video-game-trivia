"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cohortRank = cohortRank;
/**
 * The rank of `score` in a histogram of score to number of plays.
 *
 * The percentile counts the plays this score beat outright. A tie is not
 * counted, so a score everybody else also got reads as 0 rather than as an
 * achievement.
 */
function cohortRank(score, histogram, threshold) {
    const entries = Object.entries(histogram).map(([at, plays]) => [Number(at), plays]);
    const plays = entries.reduce((total, [, count]) => total + count, 0);
    if (plays < threshold)
        return { plays, percentile: null, threshold };
    const beaten = entries
        .filter(([at]) => at < score)
        .reduce((total, [, count]) => total + count, 0);
    return { plays, percentile: Math.round((beaten / plays) * 100), threshold };
}
