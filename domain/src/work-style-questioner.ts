import {
    WorkStyleRawQuestion,
    WorkStyleFactorTag,
    WORK_STYLE_FACTORS,
    QUESTIONS_PER_FACTOR,
} from './work_style_questions/work-style-question.js';

/**
 * Returns a shuffled copy of the input, leaving the input untouched.
 */
function shuffled<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
    }
    return copy;
}

/**
 * Draws QUESTIONS_PER_FACTOR questions at random from each of the nine factor
 * banks. The result is grouped by factor — call interleaveByFactor to spread
 * the factors out before presenting them.
 */
export function drawThreePerFactor(bank: WorkStyleRawQuestion[]): WorkStyleRawQuestion[] {
    const drawn: WorkStyleRawQuestion[] = [];
    for (const factor of WORK_STYLE_FACTORS) {
        const forFactor = bank.filter(question => question.factor === factor);
        drawn.push(...shuffled(forFactor).slice(0, QUESTIONS_PER_FACTOR));
    }
    return drawn;
}

/**
 * Reorders a grouped draw into round-robin factor order, so a candidate never
 * sees two questions from the same factor in a row and cannot pattern-match a
 * factor and answer to a perceived ideal. The factor order is reshuffled each
 * round so the sequence is not identical between sittings.
 *
 * Consecutive-factor collisions can only occur at a round boundary, so a round
 * whose first factor equals the previous round's last factor is rotated by one.
 */
export function interleaveByFactor(drawn: WorkStyleRawQuestion[]): WorkStyleRawQuestion[] {
    const remaining = new Map<WorkStyleFactorTag, WorkStyleRawQuestion[]>();
    for (const factor of WORK_STYLE_FACTORS) {
        remaining.set(factor, drawn.filter(question => question.factor === factor));
    }

    const ordered: WorkStyleRawQuestion[] = [];
    for (let round = 0; round < QUESTIONS_PER_FACTOR; round++) {
        const factorOrder = shuffled(WORK_STYLE_FACTORS);
        const previousFactor = ordered[ordered.length - 1]?.factor;
        if (factorOrder[0] === previousFactor) {
            factorOrder.push(factorOrder.shift() as WorkStyleFactorTag);
        }

        for (const factor of factorOrder) {
            const next = remaining.get(factor)?.shift();
            if (next) ordered.push(next);
        }
    }

    return ordered;
}