import { interleaveByFactor } from '../../src/questioners/work-style-questioner.js';
import { workStyleBank } from '../../src/work-style-questions/index.js';

/**
Measuring what `interleaveByFactor` produced.

Each of these reduces an ordering to a value a test can assert in one go, so
a failure names the window or the collision rather than stopping at the first
of ninety-nine comparisons.
*/

const FACTORS = 9;

/**
Distinct factors in each consecutive window of nine, in order.
*/
export function factorsPerWindow(ordered: ReadonlyArray<{ factor: string }>): number[] {
    const counts: number[] = [];

    for (let start = 0; start < ordered.length; start += FACTORS) {
        const windowQuestions = ordered.slice(start, start + FACTORS);
        const windowFactors = windowQuestions.map(q => q.factor);
        counts.push(new Set(windowFactors).size);
    }
    return counts;
}

/**
Where a factor repeats back to back, as `index: factor`, across N orderings.
*/
export function adjacentRepeatsAcross(attempts: number): string[] {
    const repeats: string[] = [];

    for (let attempt = 0; attempt < attempts; attempt++) {
        const ordered = interleaveByFactor(workStyleBank);
        for (let index = 1; index < ordered.length; index++) {
            const previous = ordered[index - 1]?.factor;
            const current = ordered[index]?.factor;
            repeats.push(...(current === previous ? [`attempt ${attempt}, index ${index}: ${current}`] : []));
        }
    }
    return repeats;
}

/**
Distinct question orderings produced by N calls.
*/
export function distinctOrderings(calls: number): number {
    const signatures = new Set<string>();

    for (let call = 0; call < calls; call++) {
        const ordering = interleaveByFactor(workStyleBank);
        const stems = ordering.map(q => q.question);
        signatures.add(stems.join('|'));
    }
    return signatures.size;
}
