/**
 * What a player has shown on one branch of a role. QUIZ-119, rebuilt by
 * QUIZ-147.
 *
 * It used to be the tier the adaptive climb stalled at, read from
 * `player_tier`. That made the rating a snapshot of one sitting: three wrong
 * answers drop a tier, so a returning player could lose a rung by playing.
 *
 * It is now the share of the branch's bank the player has answered correctly.
 * A count of correct answers does not go down, so neither does the rating, and
 * answering the whole bank is the only route to the top rung.
 */
export type Level = 0 | 1 | 2 | 3 | 4;

export type BranchRating = {
    level: Level;
    label: string;
    /** Questions of this branch answered correctly, ever. */
    correct: number;
    /** Questions of this branch the player can be asked. QUIZ-148 caps it. */
    of: number;
    /**
     * Percentage correct across every graded question of this quiz, or null
     * when the player has answered none. QUIZ-128.
     *
     * It is not the same as `correct / of`. That says how much of the bank is
     * behind them; this says how convincingly they got there, and a player who
     * needed three attempts per question differs from one who needed one.
     */
    accuracy: number | null;
};

/**
 * The four rungs, named as the statistics screen already names them, so a
 * player who reads both sees one ladder rather than two.
 *
 * `at` is the share of the bank the rung starts at. Staff is the whole bank:
 * the role track promises a finish line, and a rung reachable with a quarter of
 * the questions unanswered is not one.
 */
const RUNGS: { at: number; level: Level; label: string }[] = [
    { at: 1, level: 4, label: 'Staff' },
    { at: 0.75, level: 3, label: 'Senior' },
    { at: 0.5, level: 2, label: 'Mid-Level' },
    { at: 0.25, level: 1, label: 'Junior' },
];

/** Level 0 is the absence of a sitting, and says so rather than reading as a score of nothing. */
export const UNPLAYED: BranchRating = { level: 0, label: 'Not started', correct: 0, of: 0, accuracy: null };

/** What the store knows about how a player has answered one quiz. */
export type AnswerRecord = { answered: number; correct: number };

/**
 * The percentage this record represents, or null when there is nothing to
 * divide by. A player with no graded answers has no accuracy, which is not the
 * same as an accuracy of zero.
 */
export function accuracyOf(record: AnswerRecord | null | undefined): number | null {
    if (!record || record.answered <= 0) return null;
    return Math.round((record.correct / record.answered) * 100);
}

export const TOP_LEVEL: Level = 4;

/** The rung a player stands on with `correct` of a bank of `of`. QUIZ-147. */
export function levelFor(correct: number, of: number): Level {
    if (of <= 0 || correct <= 0) return 0;

    const share = Math.min(correct, of) / of;
    return RUNGS.find(rung => share >= rung.at)?.level ?? 0;
}

/**
 * The rating for a count of correct answers over a bank size.
 *
 * A bank of nothing rates as unplayed rather than dividing by zero: there is no
 * branch to have reached, which is what a branch with no bank answers.
 */
export function branchRating(
    correct: number | null | undefined,
    of: number | null | undefined,
    record: AnswerRecord | null = null,
): BranchRating {
    if (!of || of <= 0) return UNPLAYED;

    const answered = Math.min(Math.max(correct ?? 0, 0), of);
    const level = levelFor(answered, of);

    return {
        level,
        // Below the first rung the player is "Not started", and the count still
        // travels: they have answered something, and a screen that says zero
        // where they answered nine is wrong about the only fact it has.
        label: RUNGS.find(rung => rung.level === level)?.label ?? UNPLAYED.label,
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
export function levelHistogram(counts: readonly number[], of: number): Record<number, number> {
    const histogram: Record<number, number> = {};

    for (const correct of counts) {
        const level = levelFor(correct, of);
        histogram[level] = (histogram[level] ?? 0) + 1;
    }

    return histogram;
}
