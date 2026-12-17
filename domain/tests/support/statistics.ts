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
export const record = (statistics: Statistics, over: Attempt = {}) => {
    const question = over.question ?? 'A question';
    const category = over.category ?? 'junior';
    const tags = over.tags ?? [];
    const isCorrect = over.correct ?? true;
    const mmrChange = over.mmrChange ?? 0;
    const questionMmr = over.questionMmr ?? 0;
    const recorded = statistics.recordAttempt(question, category, tags, isCorrect, mmrChange, questionMmr);
    return recorded;
};

/**
Records the same attempt `times` times.
*/
export function recordTimes(statistics: Statistics, times: number, over: Attempt): void {
    for (let attempt = 0; attempt < times; attempt++) {record(statistics, over);}
}
