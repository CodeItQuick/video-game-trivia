import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { groupAttempts, quizSummary } = require('../src/quiz-attempts.js');

/**
QUIZ-1115, QUIZ-1118, QUIZ-1125. The quiz attempts of one player, grouped from
the finished sittings in `results`.
*/
const isRoleTest = type => type === 'ai-assisted-developer';

const sitting = (questionerType, draftedTags, correctAnswers, completedAt) => ({
    questionerType,
    completedAt,
    statistics: { correctAnswers, totalAttempts: 10, draftedTags }
});

describe('groupAttempts', () => {
    it('groups a sitting drafted to one topic under that topic', () => {
        const records = [sitting('prompting', ['Personas & Tone'], 4, '2026-12-21T10:00:00.000Z')];

        const grouped = groupAttempts(records, isRoleTest);

        expect(grouped).toEqual({
            topics: { prompting: { 'Personas & Tone': [{ correct: 4, total: 10, finishedAt: '2026-12-21T10:00:00.000Z' }] } },
            branches: {},
            roles: {}
        });
    });

    it('groups a sitting drafted to no topic as a whole-branch quiz', () => {
        const records = [sitting('prompting', [], 6, '2026-12-21T10:00:00.000Z')];

        const grouped = groupAttempts(records, isRoleTest);

        expect(grouped.branches).toEqual({ prompting: [{ correct: 6, total: 10, finishedAt: '2026-12-21T10:00:00.000Z' }] });
    });

    it('groups a role test as a role test, whatever it was drafted to', () => {
        const records = [sitting('ai-assisted-developer', ['Personas & Tone'], 5, '2026-12-21T10:00:00.000Z')];

        const grouped = groupAttempts(records, isRoleTest);

        expect(grouped).toEqual({
            topics: {},
            branches: {},
            roles: { 'ai-assisted-developer': [{ correct: 5, total: 10, finishedAt: '2026-12-21T10:00:00.000Z' }] }
        });
    });

    it('leaves out a sitting drafted to two topics', () => {
        const records = [sitting('prompting', ['Personas & Tone', 'Multi-Turn & Long Runs'], 9, '2026-12-21T10:00:00.000Z')];

        const grouped = groupAttempts(records, isRoleTest);

        expect(grouped).toEqual({ topics: {}, branches: {}, roles: {} });
    });

    // QUIZ-1140.
    it('counts a sitting stored before drafted topics were kept as a whole-branch attempt', () => {
        const records = [sitting('prompting', undefined, 9, '2026-12-21T10:00:00.000Z')];

        const grouped = groupAttempts(records, isRoleTest);

        expect(grouped).toEqual({
            topics: {},
            branches: { prompting: [{ correct: 9, total: 10, finishedAt: '2026-12-21T10:00:00.000Z' }] },
            roles: {},
        });
    });

    it('keeps two attempts on one topic in the order they arrive', () => {
        const records = [
            sitting('prompting', ['Personas & Tone'], 5, '2026-12-21T11:00:00.000Z'),
            sitting('prompting', ['Personas & Tone'], 7, '2026-12-21T10:00:00.000Z')
        ];

        const grouped = groupAttempts(records, isRoleTest);

        const personasAttempts = grouped.topics.prompting['Personas & Tone'];
        expect(personasAttempts).toEqual([
            { correct: 5, total: 10, finishedAt: '2026-12-21T11:00:00.000Z' },
            { correct: 7, total: 10, finishedAt: '2026-12-21T10:00:00.000Z' }
        ]);
    });
});

describe('quizSummary', () => {
    it('is null with no attempt', () => {
        const summary = quizSummary([]);

        expect(summary).toBeNull();
    });

    it('is null for a quiz with no list of attempts', () => {
        const summary = quizSummary();

        expect(summary).toBeNull();
    });

    it('keeps a better earlier score as best when the latest is lower', () => {
        const latest = { correct: 5, total: 10, finishedAt: '2026-12-21T11:00:00.000Z' };
        const earlier = { correct: 7, total: 10, finishedAt: '2026-12-21T10:00:00.000Z' };

        const summary = quizSummary([latest, earlier]);

        expect(summary).toEqual({ attempts: 2, latest, best: earlier, history: [latest, earlier] });
    });

    it('names the later of two equal scores as best', () => {
        const latest = { correct: 7, total: 10, finishedAt: '2026-12-21T11:00:00.000Z' };
        const earlier = { correct: 7, total: 10, finishedAt: '2026-12-21T10:00:00.000Z' };

        const summary = quizSummary([latest, earlier]);

        expect(summary.best).toBe(latest);
    });

    it('compares sittings of different lengths by their share', () => {
        const latest = { correct: 6, total: 10, finishedAt: '2026-12-21T11:00:00.000Z' };
        const earlier = { correct: 4, total: 5, finishedAt: '2026-12-21T10:00:00.000Z' };

        const summary = quizSummary([latest, earlier]);

        expect(summary.best).toBe(earlier);
    });
});
