import { workStyleBank } from '../../src/work-style-questions/index.js';
import { WORK_STYLE_FACTORS } from '../../src/work-style-questions/work-style-question.js';

/**
Counting the bank.

Each of these reduces the bank to something a test asserts in one go, so a
failure names every factor that is wrong rather than the first.
*/

/**
How many questions each factor holds.
*/
export function questionsPerFactor(): Record<string, number> {
    const counts = WORK_STYLE_FACTORS.map(factor => {
        const inFactor = workStyleBank.filter(q => q.factor === factor);
        return [factor, inFactor.length] as const;
    });
    return Object.fromEntries(counts);
}

/**
The same count for every factor, for comparing against.
*/
export function everyFactorHolding(count: number): Record<string, number> {
    const counts = WORK_STYLE_FACTORS.map(factor => [factor, count] as const);
    return Object.fromEntries(counts);
}

/**
Factor tags in the bank that are not one of the nine.
*/
export function unknownFactorTags(): string[] {
    const factorTags = new Set(workStyleBank.map(q => q.factor));
    return [...factorTags].filter(factor => !WORK_STYLE_FACTORS.includes(factor));
}

/**
How many reverse-scored questions each factor holds.
*/
export function reverseScoredPerFactor(): Record<string, number> {
    const counts = WORK_STYLE_FACTORS.map(factor => {
        const reverseScored = workStyleBank.filter(q => q.factor === factor && q.reverseScored);
        return [factor, reverseScored.length] as const;
    });
    return Object.fromEntries(counts);
}

/**
Factors with one or two reverse-scored questions.

Zero is valid and so is three or more; one or two is the failure. The old
test expressed that with a `continue`, which skipped the zero case silently —
naming the offenders instead means the assertion is `toEqual([])` and the
message lists every factor that broke the rule.
*/
export function factorsWithTooFewReverseScored(): string[] {
    const tooFew = Object.entries(reverseScoredPerFactor())
        .filter(([, count]) => count > 0 && count < 3);
    return tooFew.map(([factor, count]) => `${factor} (${count})`);
}
