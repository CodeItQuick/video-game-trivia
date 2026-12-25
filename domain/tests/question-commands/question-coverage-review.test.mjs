import { expect, it } from 'vitest';
import { reviewOf } from '../../scripts/question-coverage/coverage.mjs';

it('lists each question that a review sent back, and counts a pending question apart', () => {
    const rows = [
        { question: 'mid.ts #1', status: 'approved', why: 'no defect', isReviewed: true },
        { question: 'mid.ts #2', status: 'revision', why: 'two tasks', critical: [], isReviewed: true },
        { question: 'mid.ts #3', status: 'pending', why: 'no blind review of it is finished', isReviewed: false },
    ];

    expect(reviewOf(rows)).toEqual({
        questions: 3, reviewed: 2, pending: 1, findings: [{ question: 'mid.ts #2', status: 'revision', why: 'two tasks', critical: [] }],
    });
});
