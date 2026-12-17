/**
What a player has shown on one branch of a role. QUIZ-119, reworked by
QUIZ-151.

The rating used to be read from `player_tier`: the tier a player stalled at,
which only meant something because the quiz climbed and dropped. Two players
parked at `hard`, one answering nine in ten and one four in ten, rated the
same.

It is now a position on the way to finishing the branch. Progress is the net
MMR the player has earned there, and the rung is which quarter of the
threshold that progress falls in. One number says both how far along the
player is and whether the branch is done.
*/
export type Level = 0 | 1 | 2 | 3 | 4;

export type BranchRating = {
    /**
    0 is a branch never started. 1 to 4 are the four rungs.
    */
    level: Level;
    label: string;
    /**
    The net MMR earned here, floored at zero.
    */
    progress: number;
    /**
    The progress that completes this branch.
    */
    threshold: number;
};

/**
The four rungs, named as the statistics screen already names them, so a
player who reads both sees one ladder rather than two.

Each rung is a quarter of the threshold. Reaching the top of the fourth is
completing the branch, so Staff and complete are the same event rather than
two things a player has to reconcile.
*/
const RUNGS: { level: Level; label: string }[] = [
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
export const THRESHOLD_TOP_TIER_QUESTIONS = 6;

/**
What completes a branch whose hardest question is worth `topTierMmr`.
*/
export function thresholdFor(topTierMmr: number): number {
    const roundedMmr = Math.round(topTierMmr);
    const nonNegativeMmr = Math.max(0, roundedMmr);
    return nonNegativeMmr * THRESHOLD_TOP_TIER_QUESTIONS;
}

/**
Level 0 is the absence of a sitting, and says so rather than reading as a score of nothing.
*/
export const UNPLAYED: BranchRating = {
    level: 0,
    label: 'Not started',
    progress: 0,
    threshold: 0,
};

/**
What the store knows about how a player has answered one quiz.
*/
export type AnswerRecord = { answered: number; correct: number };

/**
The percentage this record represents, or undefined when there is nothing to
divide by. A player with no graded answers has no accuracy, which is not the
same as an accuracy of zero.

No longer shown on the track: a correctness rate on a roadmap card stops
being feedback about a sitting and becomes a label on a person. It is kept
because the results screen still reports one sitting's own accuracy.
*/
export function accuracyOf(record: AnswerRecord | null | undefined): number | undefined {
    const hasNoAnswer = !record || record.answered <= 0;
    if (hasNoAnswer) {return undefined;}

    const percentage = (record.correct / record.answered) * 100;
    const roundedPercentage = Math.round(percentage);
    return roundedPercentage;
}

export const TOP_LEVEL: Level = 4;

/**
The rating for a branch this player has met.

`isStarted` is whether the player has ever been asked a question here, and it
is not the same as progress being zero. A player who opened a branch and
answered badly sits at the floor, which is a different thing from never
having tried, and the two must read differently.

A branch whose threshold is unknown rates as unplayed rather than dividing by
zero: an unreadable bank is not evidence about the player.
*/
export function branchRating(
    progress: number,
    threshold: number,
    isStarted: boolean,
): BranchRating {
    const isUnplayed = !isStarted || threshold <= 0;
    if (isUnplayed) {return UNPLAYED;}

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
export function doesReachThreshold(progress: number, threshold: number): boolean {
    return threshold > 0 && progress >= threshold;
}
