import type { Statistics } from '../../src/statistics.js';

/**
The fields of one attempt. A test names only the field it is about.
*/
export type Attempt = {
    question?: string; category?: string; tags?: string[];
    correct?: boolean; mmrChange?: number; questionMmr?: number;
};

// The five positional arguments of recordAttempt read as noise at every call
// site, so each test names only the field it is about.
export const record = (statistics: Statistics, over: Attempt = {}) => statistics.recordAttempt(
    over.question ?? 'A question',
    over.category ?? 'junior',
    over.tags ?? [],
    over.correct ?? true,
    over.mmrChange ?? 0,
    over.questionMmr ?? 0,
);

/**
Records the same attempt `times` times.
*/
export function recordTimes(statistics: Statistics, times: number, over: Attempt): void {
    for (let attempt = 0; attempt < times; attempt++) record(statistics, over);
}
