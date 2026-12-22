import { describe, expect, it } from 'vitest';
import { difficultItems, dueItems, isOverdue, nextReviewAfter, recalledItems, reviewSchedule, reviewsOnDays, type ReviewItem } from '../src/review-schedule';
import { answer } from './support/answers';
import absentValues from './fixtures/absent.json';

const { absent } = absentValues;

const at = (iso: string): number => Date.parse(iso);

const right = (answeredAt: string, fields = {}) => answer({ isCorrect: true, answeredAt, ...fields });
const wrong = (answeredAt: string, fields = {}) => answer({ isCorrect: false, answeredAt, ...fields });

const itemAfter = (...events: ReturnType<typeof answer>[]): ReviewItem => reviewSchedule(events).items[0]!;
const nextReviewOf = (...events: ReturnType<typeof answer>[]): string => new Date(itemAfter(...events).nextReviewAt).toISOString();

// Eight correct answers in a row, each one at the time it was due.
const ON_TIME = [
    '2026-01-01T00:00:00.000Z', '2026-01-02T00:00:00.000Z', '2026-01-05T00:00:00.000Z', '2026-01-12T00:00:00.000Z',
    '2026-01-26T00:00:00.000Z', '2026-02-25T00:00:00.000Z', '2026-04-26T00:00:00.000Z', '2026-07-25T00:00:00.000Z',
];

describe('reviewSchedule', () => {
    it('makes a wrong answer due after 10 minutes', () => {
        const next = nextReviewOf(wrong('2026-01-01T00:00:00.000Z'));
        expect(next).toBe('2026-01-01T00:10:00.000Z');
    });

    it.each([
        ['first', 1, '2026-01-02T00:00:00.000Z'],
        ['second', 2, '2026-01-05T00:00:00.000Z'],
        ['third', 3, '2026-01-12T00:00:00.000Z'],
        ['fourth', 4, '2026-01-26T00:00:00.000Z'],
        ['fifth', 5, '2026-02-25T00:00:00.000Z'],
        ['sixth', 6, '2026-04-26T00:00:00.000Z'],
        ['seventh', 7, '2026-07-25T00:00:00.000Z'],
        ['eighth', 8, '2027-01-21T00:00:00.000Z'],
    ])('sets the date after the %s correct answer in a row', (_name, count, expected) => {
        const events = ON_TIME.slice(0, count).map(time => right(time));
        const next = nextReviewOf(...events);
        expect(next).toBe(expected);
    });

    it('repeats the last interval after the eighth correct answer', () => {
        const events = [...ON_TIME, '2027-01-21T00:00:00.000Z'].map(time => right(time));
        const next = nextReviewOf(...events);
        expect(next).toBe('2027-07-20T00:00:00.000Z');
    });

    it('starts the count again after a wrong answer', () => {
        const next = nextReviewOf(
            right('2026-01-01T00:00:00.000Z'),
            right('2026-01-02T00:00:00.000Z'),
            wrong('2026-01-05T00:00:00.000Z'),
            right('2026-01-05T00:10:00.000Z'),
        );
        expect(next).toBe('2026-01-06T00:10:00.000Z');
    });

    it('keeps the date when a correct answer comes one second early', () => {
        const next = nextReviewOf(right('2026-01-01T00:00:00.000Z'), right('2026-01-01T23:59:59.000Z'));
        expect(next).toBe('2026-01-02T00:00:00.000Z');
    });

    it('counts a late correct answer from the time of the answer', () => {
        const next = nextReviewOf(right('2026-01-01T00:00:00.000Z'), right('2026-01-20T12:00:00.000Z'));
        expect(next).toBe('2026-01-23T12:00:00.000Z');
    });

    it('keeps one item for two questions on one claim', () => {
        const { items } = reviewSchedule([wrong('2026-01-01T00:00:00.000Z'), right('2026-01-02T00:00:00.000Z', { questionKey: 'question-b' })]);
        expect(items.map(item => [item.itemId, item.lastQuestionKey])).toEqual([['SEC-01', 'question-b']]);
    });

    it('remembers two topics of one quiz apart', () => {
        const { items } = reviewSchedule([answer({ questionerType: 'security', topic: 'Reviews' }), answer({ questionerType: 'security', topic: 'Risk' })]);
        expect(items[0]!.places.map(place => place.topic)).toEqual(['Reviews', 'Risk']);
    });

    it('remembers every quiz that asked about a claim', () => {
        const { items } = reviewSchedule([
            answer({ questionerType: 'code-quality', topic: 'Reviews' }), answer({ questionerType: 'security', topic: 'Risk' }), answer({ questionerType: 'security', topic: 'Risk' }),
        ]);
        expect(items[0]!.places).toEqual([{ questionerType: 'code-quality', topic: 'Reviews' }, { questionerType: 'security', topic: 'Risk' }]);
    });

    it('keeps an item for each question that cites no claim', () => {
        const { items } = reviewSchedule([answer({ claimId: absent }), answer({ claimId: absent, questionKey: 'question-b' })]);
        expect(items.map(item => item.itemId)).toEqual(['question-a', 'question-b']);
    });

    it('starts a new item when a question moves to another claim', () => {
        const { items } = reviewSchedule([right('2026-01-01T00:00:00.000Z'), right('2026-01-02T00:00:00.000Z', { claimId: 'SEC-02' })]);
        expect(items.map(item => [item.itemId, item.streak])).toEqual([['SEC-01', 1], ['SEC-02', 1]]);
    });

    it('counts a review as delayed only from the time it is due', () => {
        const early = right('2026-01-01T23:59:59.000Z', { source: 'review' });
        const onTime = right('2026-01-02T00:00:00.000Z', { source: 'review' });
        const { delayedReviews } = reviewSchedule([right('2026-01-01T00:00:00.000Z'), early, onTime]);
        expect(delayedReviews.map(event => event.answeredAt)).toEqual(['2026-01-02T00:00:00.000Z']);
    });

    it('does not count a first answer or a late practice answer as a delayed review', () => {
        const first = right('2026-01-01T00:00:00.000Z', { source: 'review' });
        const practice = right('2026-01-09T00:00:00.000Z', { source: 'practice' });
        const { delayedReviews } = reviewSchedule([first, practice]);
        expect(delayedReviews).toEqual([]);
    });
});

describe('dueItems', () => {
    const items = reviewSchedule([
        wrong('2026-01-01T00:00:00.000Z', { claimId: 'ONE-MISS' }),
        wrong('2025-12-31T23:00:00.000Z', { claimId: 'TWO-MISSES' }),
        wrong('2026-01-01T00:00:00.000Z', { claimId: 'TWO-MISSES' }),
        wrong('2025-12-30T00:00:00.000Z', { claimId: 'OLDEST' }),
    ]).items;

    it('holds nothing one second before the due time', () => {
        const due = dueItems([itemAfter(wrong('2026-01-01T00:00:00.000Z'))], at('2026-01-01T00:09:59.000Z'));
        expect(due).toEqual([]);
    });

    it.each([
        [1, '2026-01-02T00:00:00.000Z'],
        [2, '2026-01-05T00:00:00.000Z'],
        [3, '2026-01-12T00:00:00.000Z'],
        [4, '2026-01-26T00:00:00.000Z'],
        [5, '2026-02-25T00:00:00.000Z'],
        [6, '2026-04-26T00:00:00.000Z'],
        [7, '2026-07-25T00:00:00.000Z'],
        [8, '2027-01-21T00:00:00.000Z'],
    ])('holds an item with %i right answers at its due time, and not one second before', (count, dueAt) => {
        const item = itemAfter(...ON_TIME.slice(0, count).map(time => right(time)));
        const early = dueItems([item], at(dueAt) - 1000);
        const onTime = dueItems([item], at(dueAt));
        expect([early.length, onTime.length]).toEqual([0, 1]);
    });

    it('holds a missed item at its due time', () => {
        const due = dueItems([itemAfter(wrong('2026-01-01T00:00:00.000Z'))], at('2026-01-01T00:10:00.000Z'));
        expect(due).toHaveLength(1);
    });

    it('puts the most overdue first, then the one missed most often', () => {
        const due = dueItems(items, at('2026-01-01T00:10:00.000Z'));
        expect(due.map(item => item.itemId)).toEqual(['OLDEST', 'TWO-MISSES', 'ONE-MISS']);
    });
});

describe('isOverdue', () => {
    const item = itemAfter(right('2026-01-01T00:00:00.000Z'));

    it.each([
        ['2026-01-02T23:59:59.000Z', false],
        ['2026-01-03T00:00:00.000Z', true],
    ])('at %s answers %s for an item due on 2 January', (now, expected) => {
        const isLate = isOverdue(item, at(now));
        expect(isLate).toBe(expected);
    });
});

const reviews = (...results: boolean[]) => results.map(isCorrect => answer({ isCorrect, source: 'review' }));

describe('recalledItems', () => {
    it.each([
        ['five right in a row', reviews(false, true, true, true, true, true), ['SEC-01']],
        ['four right in a row', reviews(true, true, true, true), []],
        ['a miss after five', reviews(true, true, true, true, true, false), []],
    ])('decides after %s', (_name, delayedReviews, expected) => {
        const recalled = recalledItems(delayedReviews);
        expect([...recalled]).toEqual(expected);
    });
});

const misses = (claimId: string, count: number) => Array.from({ length: count }, () => wrong('2026-01-01T00:00:00.000Z', { claimId }));

describe('difficultItems', () => {
    it('holds the items missed three times or more, the worst first', () => {
        const { items } = reviewSchedule([...misses('TWO', 2), ...misses('THREE', 3), ...misses('FOUR', 4)]);
        const difficult = difficultItems(items);
        expect(difficult.map(item => item.itemId)).toEqual(['FOUR', 'THREE']);
    });
});

describe('reviewsOnDays', () => {
    it('counts what is due already today, and leaves out a later day', () => {
        const { items } = reviewSchedule([
            right('2026-01-01T00:00:00.000Z', { claimId: 'LATE' }),
            right('2026-01-09T06:00:00.000Z', { claimId: 'TODAY' }),
            right('2026-01-10T06:00:00.000Z', { claimId: 'TOMORROW' }),
            right('2026-01-11T06:00:00.000Z', { claimId: 'AFTER' }),
        ]);
        const days = reviewsOnDays(items, at('2026-01-10T07:00:00.000Z'), ['2026-01-10', '2026-01-11'], time => new Date(time).toISOString().slice(0, 10));
        expect(days).toEqual([{ day: '2026-01-10', count: 2 }, { day: '2026-01-11', count: 1 }]);
    });
});

describe('nextReviewAfter', () => {
    const { items } = reviewSchedule([right('2026-01-01T00:00:00.000Z'), wrong('2026-01-01T00:00:00.000Z', { claimId: 'SEC-02' })]);

    it('answers the earliest date that is still to come', () => {
        const next = nextReviewAfter(items, at('2026-01-01T00:10:00.000Z'));
        expect(next).toBe(at('2026-01-02T00:00:00.000Z'));
    });

    it('answers nothing when no date is to come', () => {
        const next = nextReviewAfter(items, at('2026-02-01T00:00:00.000Z'));
        expect(next).toBeUndefined();
    });
});
