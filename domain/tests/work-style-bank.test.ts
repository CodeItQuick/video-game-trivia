import { describe, it, expect } from 'vitest';
import { workStyleBank } from '../src/work_style_questions/index.js';
import {
    WORK_STYLE_FACTORS,
    WORK_STYLE_BANK_SIZES,
    QUESTIONS_PER_FACTOR,
} from '../src/work_style_questions/work-style-question.js';

describe('Work Style question bank', () => {
    it('holds exactly 95 questions', () => {
        expect(workStyleBank).toHaveLength(95);
    });

    it('matches the specified bank size for every factor', () => {
        for (const factor of WORK_STYLE_FACTORS) {
            const count = workStyleBank.filter(q => q.factor === factor).length;
            expect(count, `factor ${factor}`).toBe(WORK_STYLE_BANK_SIZES[factor]);
        }
    });

    it('gives every factor enough questions to satisfy a draw', () => {
        for (const factor of WORK_STYLE_FACTORS) {
            const count = workStyleBank.filter(q => q.factor === factor).length;
            expect(count, `factor ${factor}`).toBeGreaterThanOrEqual(QUESTIONS_PER_FACTOR);
        }
    });

    it('tags every question with a known factor', () => {
        for (const question of workStyleBank) {
            expect(WORK_STYLE_FACTORS).toContain(question.factor);
        }
    });

    it('has no duplicate question text', () => {
        const texts = workStyleBank.map(q => q.question);
        expect(new Set(texts).size).toBe(texts.length);
    });

    it('includes at least one reverse-scored question in every factor', () => {
        for (const factor of WORK_STYLE_FACTORS) {
            const reversed = workStyleBank.filter(q => q.factor === factor && q.reverseScored);
            expect(reversed.length, `factor ${factor}`).toBeGreaterThan(0);
        }
    });
});