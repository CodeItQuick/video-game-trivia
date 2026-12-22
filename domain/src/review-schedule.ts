import { itemIdOf, timeOf, type AnswerEvent } from './answer-history.js';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/**
How long after a wrong answer the item is due again. QUIZ-1179.
*/
export const RETRY_INTERVAL = 10 * MINUTE;

/**
The interval after the first, second, third... correct answer in a row. The
last one repeats. The one list of intervals. QUIZ-1179.
*/
export const SUCCESS_INTERVALS: readonly number[] = [1, 3, 7, 14, 30, 60, 90, 180].map(days => days * DAY);

export type ReviewPlace = { questionerType: string; topic: string | null };

/**
One claim a player answered, with its next review. A question that cites no
claim is an item by its own key.
*/
export type ReviewItem = {
    itemId: string;
    // The claim, or null when the item is a single question.
    claimId: string | null;
    // The quiz, the topic and the question of the last answer.
    questionerType: string;
    topic: string | null;
    lastQuestionKey: string;
    // Every quiz and topic that asked about it. Some claims are in two banks.
    places: ReviewPlace[];
    lastReviewAt: number;
    nextReviewAt: number;
    interval: number;
    // Correct answers in a row that counted, so an early one does not.
    streak: number;
    failures: number;
};

export type ReviewSchedule = {
    items: ReviewItem[];
    /**
    The answers given in a review session when the item was due. Only these say
    what a player retained: a first answer, a practice answer and an early
    answer do not. QUIZ-1176, QUIZ-1184.
    */
    delayedReviews: AnswerEvent[];
};

const intervalFor = (streak: number): number => {
    const lastIndex = SUCCESS_INTERVALS.length - 1;
    const index = Math.min(streak - 1, lastIndex);
    return SUCCESS_INTERVALS[index];
};

function placesWith(places: readonly ReviewPlace[], { questionerType, topic }: AnswerEvent): ReviewPlace[] {
    const isKnown = places.some(place => place.questionerType === questionerType && place.topic === topic);
    return isKnown ? [...places] : [...places, { questionerType, topic }];
}

/**
The item after one more answer. A wrong answer starts the count again. A
correct answer moves the date only when the item was due, or is new.
*/
function answeredOnce(previous: ReviewItem | undefined, event: AnswerEvent): ReviewItem {
    const at = timeOf(event);
    const item: ReviewItem = {
        itemId: itemIdOf(event),
        claimId: event.claimId,
        questionerType: event.questionerType,
        topic: event.topic,
        lastQuestionKey: event.questionKey,
        places: placesWith(previous?.places ?? [], event),
        lastReviewAt: at,
        nextReviewAt: previous?.nextReviewAt ?? at,
        interval: previous?.interval ?? 0,
        streak: previous?.streak ?? 0,
        failures: (previous?.failures ?? 0) + (event.isCorrect ? 0 : 1),
    };
    if (!event.isCorrect) {
        return { ...item, streak: 0, interval: RETRY_INTERVAL, nextReviewAt: at + RETRY_INTERVAL };
    }
    const isEarly = previous !== undefined && at < previous.nextReviewAt;
    if (isEarly) {return item;}
    const streak = item.streak + 1;
    const interval = intervalFor(streak);
    return { ...item, streak, interval, nextReviewAt: at + interval };
}

/**
The schedule of every item in a history, which must be oldest first. The same
history always gives the same schedule. QUIZ-1179.
*/
export function reviewSchedule(events: readonly AnswerEvent[]): ReviewSchedule {
    const items = new Map<string, ReviewItem>();
    const delayedReviews: AnswerEvent[] = [];
    for (const event of events) {
        const itemId = itemIdOf(event);
        const previous = items.get(itemId);
        const isDelayedReview = event.source === 'review' && previous !== undefined && timeOf(event) >= previous.nextReviewAt;
        if (isDelayedReview) {delayedReviews.push(event);}
        items.set(itemId, answeredOnce(previous, event));
    }
    return { items: Array.from(items, ([, item]) => item), delayedReviews };
}

/**
The items due at `now`: the most overdue first, then the one missed most often.
*/
export function dueItems(items: readonly ReviewItem[], now: number): ReviewItem[] {
    const due = items.filter(item => item.nextReviewAt <= now);
    due.sort((first, second) =>
        first.nextReviewAt - second.nextReviewAt
        || second.failures - first.failures
        || first.itemId.localeCompare(second.itemId));
    return due;
}

/**
True when a due item has waited a day or more.
*/
export const isOverdue = (item: ReviewItem, now: number): boolean => now - item.nextReviewAt >= DAY;

const RECALLED_STREAK = 5;
const DIFFICULT_MISSES = 3;

/**
The items whose last five delayed reviews, or more, were all right. QUIZ-1184.
*/
export function recalledItems(delayedReviews: readonly AnswerEvent[]): Set<string> {
    const streaks = new Map<string, number>();
    for (const event of delayedReviews) {
        const itemId = itemIdOf(event);
        streaks.set(itemId, event.isCorrect ? (streaks.get(itemId) ?? 0) + 1 : 0);
    }
    const itemIds = Array.from(streaks, ([itemId]) => itemId);
    const recalled = itemIds.filter(itemId => streaks.get(itemId)! >= RECALLED_STREAK);
    return new Set(recalled);
}

/**
The items missed three times or more, the one missed most often first. QUIZ-1184.
*/
export function difficultItems(items: readonly ReviewItem[]): ReviewItem[] {
    const difficult = items.filter(item => item.failures >= DIFFICULT_MISSES);
    difficult.sort((first, second) => second.failures - first.failures);
    return difficult;
}

/**
How many items are due on each of `days`, the first of which is today. What is
due already counts today. `dayOf` names the day of a time where the player is.
*/
export function reviewsOnDays(items: readonly ReviewItem[], now: number, days: readonly string[], dayOf: (time: number) => string): { day: string; count: number }[] {
    const dueDays = items.map(item => dayOf(Math.max(item.nextReviewAt, now)));
    return days.map(day => ({ day, count: dueDays.filter(dueDay => dueDay === day).length }));
}

/**
When the next item becomes due after `now`, or undefined when none is waiting.
*/
export function nextReviewAfter(items: readonly ReviewItem[], now: number): number | undefined {
    const later = items.map(item => item.nextReviewAt).filter(time => time > now);
    return later.length > 0 ? Math.min(...later) : undefined;
}
