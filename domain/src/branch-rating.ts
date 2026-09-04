import type { Difficulty } from './questioners/tiered-questioner.js';

/**
 * What a player has shown on one branch of a role. QUIZ-119.
 *
 * The quiz is already an adaptive test: `TieredQuestioner.onAnswerResult`
 * climbs a tier on two consecutive correct answers and drops one on three
 * consecutive wrong, and `player_tier` keeps where that landed. The rating is
 * therefore read and not computed — it is where the player stalled.
 *
 * The tier says nothing about how convincingly they hold it. Two players parked
 * at `hard`, one answering nine in ten and one four in ten, rate the same here.
 * QUIZ-128 refines this with accuracy once a result can be keyed to a player.
 */
export type Level = 0 | 1 | 2 | 3 | 4;

export type BranchRating = {
    level: Level;
    label: string;
    tier: Difficulty | null;
    /**
     * Percentage correct across every graded question of this quiz, or null
     * when the player has answered none. QUIZ-128.
     *
     * It is accuracy over the whole bank rather than at the reached tier:
     * `answered_questions` records the outcome per question and not the tier it
     * was drawn from, so a per-tier figure is not available without storing it.
     */
    accuracy: number | null;
};

/**
 * The four rungs, named as the statistics screen already names them, so a
 * player who reads both sees one ladder rather than two.
 */
const RUNGS: Record<Difficulty, { level: Level; label: string }> = {
    easy: { level: 1, label: 'Junior' },
    medium: { level: 2, label: 'Mid-Level' },
    hard: { level: 3, label: 'Senior' },
    extreme: { level: 4, label: 'Staff' },
};

/** Level 0 is the absence of a sitting, and says so rather than reading as a score of nothing. */
export const UNPLAYED: BranchRating = { level: 0, label: 'Not started', tier: null, accuracy: null };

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

/**
 * The rating for a stored tier. An unknown tier rates as unplayed: the store
 * answers null when it cannot read, and a wrong guess would put a player
 * somewhere they never reached.
 */
export function branchRating(
    tier: Difficulty | string | null | undefined,
    record: AnswerRecord | null = null,
): BranchRating {
    if (!tier) return UNPLAYED;

    const rung = RUNGS[tier as Difficulty];
    if (!rung) return UNPLAYED;

    return {
        level: rung.level,
        label: rung.label,
        tier: tier as Difficulty,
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
export function levelHistogram(distribution: Record<string, number>): Record<number, number> {
    const histogram: Record<number, number> = {};

    for (const [tier, players] of Object.entries(distribution)) {
        const rung = RUNGS[tier as Difficulty];
        if (!rung) continue;
        histogram[rung.level] = (histogram[rung.level] ?? 0) + players;
    }

    return histogram;
}
