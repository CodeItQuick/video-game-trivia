"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isOverdue = exports.SUCCESS_INTERVALS = exports.RETRY_INTERVAL = void 0;
exports.reviewSchedule = reviewSchedule;
exports.dueItems = dueItems;
exports.recalledItems = recalledItems;
exports.difficultItems = difficultItems;
exports.reviewsOnDays = reviewsOnDays;
exports.nextReviewAfter = nextReviewAfter;
const answer_history_js_1 = require("./answer-history.js");
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
/**
How long after a wrong answer the item is due again. QUIZ-1179.
*/
exports.RETRY_INTERVAL = 10 * MINUTE;
/**
The interval after the first, second, third... correct answer in a row. The
last one repeats. The one list of intervals. QUIZ-1179.
*/
exports.SUCCESS_INTERVALS = [1, 3, 7, 14, 30, 60, 90, 180].map(days => days * DAY);
const intervalFor = (streak) => {
    const lastIndex = exports.SUCCESS_INTERVALS.length - 1;
    const index = Math.min(streak - 1, lastIndex);
    return exports.SUCCESS_INTERVALS[index];
};
function placesWith(places, { questionerType, topic }) {
    const isKnown = places.some(place => place.questionerType === questionerType && place.topic === topic);
    return isKnown ? [...places] : [...places, { questionerType, topic }];
}
/**
The item after one more answer. A wrong answer starts the count again. A
correct answer moves the date only when the item was due, or is new.
*/
function answeredOnce(previous, event) {
    const at = (0, answer_history_js_1.timeOf)(event);
    const item = {
        itemId: (0, answer_history_js_1.itemIdOf)(event),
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
        return { ...item, streak: 0, interval: exports.RETRY_INTERVAL, nextReviewAt: at + exports.RETRY_INTERVAL };
    }
    const isEarly = previous !== undefined && at < previous.nextReviewAt;
    if (isEarly) {
        return item;
    }
    const streak = item.streak + 1;
    const interval = intervalFor(streak);
    return { ...item, streak, interval, nextReviewAt: at + interval };
}
/**
The schedule of every item in a history, which must be oldest first. The same
history always gives the same schedule. QUIZ-1179.
*/
function reviewSchedule(events) {
    const items = new Map();
    const delayedReviews = [];
    for (const event of events) {
        const itemId = (0, answer_history_js_1.itemIdOf)(event);
        const previous = items.get(itemId);
        const isDelayedReview = event.source === 'review' && previous !== undefined && (0, answer_history_js_1.timeOf)(event) >= previous.nextReviewAt;
        if (isDelayedReview) {
            delayedReviews.push(event);
        }
        items.set(itemId, answeredOnce(previous, event));
    }
    return { items: Array.from(items, ([, item]) => item), delayedReviews };
}
/**
The items due at `now`: the most overdue first, then the one missed most often.
*/
function dueItems(items, now) {
    const due = items.filter(item => item.nextReviewAt <= now);
    due.sort((first, second) => first.nextReviewAt - second.nextReviewAt
        || second.failures - first.failures
        || first.itemId.localeCompare(second.itemId));
    return due;
}
/**
True when a due item has waited a day or more.
*/
const isOverdue = (item, now) => now - item.nextReviewAt >= DAY;
exports.isOverdue = isOverdue;
const RECALLED_STREAK = 5;
const DIFFICULT_MISSES = 3;
/**
The items whose last five delayed reviews, or more, were all right. QUIZ-1184.
*/
function recalledItems(delayedReviews) {
    const streaks = new Map();
    for (const event of delayedReviews) {
        const itemId = (0, answer_history_js_1.itemIdOf)(event);
        streaks.set(itemId, event.isCorrect ? (streaks.get(itemId) ?? 0) + 1 : 0);
    }
    const itemIds = Array.from(streaks, ([itemId]) => itemId);
    const recalled = itemIds.filter(itemId => streaks.get(itemId) >= RECALLED_STREAK);
    return new Set(recalled);
}
/**
The items missed three times or more, the one missed most often first. QUIZ-1184.
*/
function difficultItems(items) {
    const difficult = items.filter(item => item.failures >= DIFFICULT_MISSES);
    difficult.sort((first, second) => second.failures - first.failures);
    return difficult;
}
/**
How many items are due on each of `days`, the first of which is today. What is
due already counts today. `dayOf` names the day of a time where the player is.
*/
function reviewsOnDays(items, now, days, dayOf) {
    const dueDays = items.map(item => dayOf(Math.max(item.nextReviewAt, now)));
    return days.map(day => ({ day, count: dueDays.filter(dueDay => dueDay === day).length }));
}
/**
When the next item becomes due after `now`, or undefined when none is waiting.
*/
function nextReviewAfter(items, now) {
    const later = items.map(item => item.nextReviewAt).filter(time => time > now);
    return later.length > 0 ? Math.min(...later) : undefined;
}
