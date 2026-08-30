/**
 * Where one score sits among the scores a bank has actually recorded.
 * QUIZ-077.
 *
 * `plays` is how many finished sittings the histogram holds, this one
 * included. `percentile` is null until there are enough of them to say
 * anything, and the screen shows the raw score instead. Nothing is ever
 * seeded: on a site whose pitch is "here is what was actually measured", a
 * fabricated distribution is the one credibility hit that cannot be taken back.
 */
export interface CohortRank {
    plays: number;
    /** The share of recorded plays this score beat, or null below the threshold. */
    percentile: number | null;
    threshold: number;
}

/**
 * The rank of `score` in a histogram of score to number of plays.
 *
 * The percentile counts the plays this score beat outright. A tie is not
 * counted, so a score everybody else also got reads as 0 rather than as an
 * achievement.
 */
export function cohortRank(
    score: number,
    histogram: Record<number, number>,
    threshold: number
): CohortRank {
    const entries = Object.entries(histogram).map(([at, plays]) => [Number(at), plays] as const);
    const plays = entries.reduce((total, [, count]) => total + count, 0);

    if (plays < threshold) return { plays, percentile: null, threshold };

    const beaten = entries
        .filter(([at]) => at < score)
        .reduce((total, [, count]) => total + count, 0);

    return { plays, percentile: Math.round((beaten / plays) * 100), threshold };
}
