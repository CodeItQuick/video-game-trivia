import { describe, expect, it } from 'vitest';
import { quizAccuracy, retentionWindows, topicStrengths } from '../src/topic-strength';
import { answer } from './support/answers';
import absentValues from './fixtures/absent.json';

const { absent } = absentValues;

const answers = (count: number, fields = {}) => Array.from({ length: count }, () => answer(fields));
const right = (count: number, fields = {}) => answers(count, { isCorrect: true, ...fields });
const wrong = (count: number, fields = {}) => answers(count, fields);

describe('topicStrengths', () => {
    it.each([
        ['weak', 6, 4],
        ['known', 7, 3],
        ['unsure', 0, 9],
    ])('calls a topic %s after %i right and %i wrong', (state, rightCount, wrongCount) => {
        const [strength] = topicStrengths([...right(rightCount), ...wrong(wrongCount)]);
        expect(strength!.state).toBe(state);
    });

    it('lets the last 10 answers decide, and keeps the count of all', () => {
        const [strength] = topicStrengths([...wrong(20), ...right(10)]);
        expect([strength!.state, strength!.all]).toEqual(['known', { answered: 30, correct: 10 }]);
    });

    it('leaves out the rows copied from before the history', () => {
        const strengths = topicStrengths(wrong(10, { source: 'earlier' }));
        expect(strengths).toEqual([]);
    });

    it('leaves out an answer with no topic', () => {
        const strengths = topicStrengths(wrong(10, { topic: absent }));
        expect(strengths).toEqual([]);
    });

    it('puts the weakest topic first', () => {
        const strengths = topicStrengths([...right(10, { topic: 'Known' }), ...wrong(10, { topic: 'Lost' }), ...right(5, { topic: 'Half' }), ...wrong(5, { topic: 'Half' })]);
        expect(strengths.map(strength => strength.topic)).toEqual(['Lost', 'Half', 'Known']);
    });
});

describe('quizAccuracy', () => {
    it('counts quiz answers for the quiz and for each topic', () => {
        const accuracy = quizAccuracy([...right(3), ...wrong(1), ...right(1, { topic: 'Secrets' })]);
        expect(accuracy).toEqual({
            security: { answered: 5, correct: 4, topics: { Injection: { answered: 4, correct: 3 }, Secrets: { answered: 1, correct: 1 } } },
        });
    });

    it('leaves out practice, review and earlier rows', () => {
        const accuracy = quizAccuracy([...right(1, { source: 'practice' }), ...right(1, { source: 'review' }), ...wrong(1, { source: 'earlier' })]);
        expect(accuracy).toEqual({});
    });
});

describe('retentionWindows', () => {
    it('counts the reviews of the last 7, 30 and 90 days', () => {
        const reviews = [
            answer({ isCorrect: true, answeredAt: '2026-06-24T00:00:00.000Z' }),
            answer({ answeredAt: '2026-06-23T23:59:59.000Z' }),
            answer({ isCorrect: true, answeredAt: '2026-04-20T00:00:00.000Z' }),
            answer({ answeredAt: '2026-01-01T00:00:00.000Z' }),
        ];
        const windows = retentionWindows(reviews, Date.parse('2026-07-01T00:00:00.000Z'));
        expect(windows).toEqual([
            { days: 7, answered: 1, correct: 1 },
            { days: 30, answered: 2, correct: 1 },
            { days: 90, answered: 3, correct: 2 },
        ]);
    });
});
