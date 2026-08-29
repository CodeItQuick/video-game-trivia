import { workStyleBank } from '../../src/work_style_questions/index.js';
import { WORK_STYLE_FACTORS } from '../../src/work_style_questions/work-style-question.js';

/**
 * Counting the bank.
 *
 * Each of these reduces the bank to something a test asserts in one go, so a
 * failure names every factor that is wrong rather than the first.
 */

/** How many questions each factor holds. */
export function questionsPerFactor(): Record<string, number> {
    return Object.fromEntries(
        WORK_STYLE_FACTORS.map(factor => [factor, workStyleBank.filter(q => q.factor === factor).length]),
    );
}

/** The same count for every factor, for comparing against. */
export function everyFactorHolding(count: number): Record<string, number> {
    return Object.fromEntries(WORK_STYLE_FACTORS.map(factor => [factor, count]));
}

/** Factor tags in the bank that are not one of the nine. */
export function unknownFactorTags(): string[] {
    return [...new Set(workStyleBank.map(q => q.factor))]
        .filter(factor => !WORK_STYLE_FACTORS.includes(factor));
}

/** How many reverse-scored questions each factor holds. */
export function reverseScoredPerFactor(): Record<string, number> {
    return Object.fromEntries(
        WORK_STYLE_FACTORS.map(factor => [
            factor,
            workStyleBank.filter(q => q.factor === factor && q.reverseScored).length,
        ]),
    );
}

/**
 * Factors with one or two reverse-scored questions.
 *
 * Zero is valid and so is three or more; one or two is the failure. The old
 * test expressed that with a `continue`, which skipped the zero case silently —
 * naming the offenders instead means the assertion is `toEqual([])` and the
 * message lists every factor that broke the rule.
 */
export function factorsWithTooFewReverseScored(): string[] {
    return Object.entries(reverseScoredPerFactor())
        .filter(([, count]) => count > 0 && count < 3)
        .map(([factor, count]) => `${factor} (${count})`);
}
