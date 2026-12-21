"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isOpen = void 0;
exports.mistakesOf = mistakesOf;
exports.questionToAsk = questionToAsk;
const review_schedule_js_1 = require("./review-schedule.js");
const isOpen = (mistake) => mistake.status === 'unresolved' || mistake.status === 'reopened';
exports.isOpen = isOpen;
const mistakeKey = (event) => `${event.questionerType} ${event.questionKey}`;
const changeStatus = (mistake, status, event) => {
    if (mistake.status === status) {
        return;
    }
    mistake.status = status;
    mistake.changes.push({ status, at: event.answeredAt, sessionId: event.sessionId });
};
function applyCorrect(mistake, event, isDelayedReview) {
    if ((0, exports.isOpen)(mistake)) {
        changeStatus(mistake, 'corrected', event);
        mistake.correctedBy = event.questionKey === mistake.questionKey ? null : event.questionText;
        return;
    }
    if (isDelayedReview) {
        changeStatus(mistake, 'retained', event);
    }
}
function applyWrong(mistake, event) {
    if (!(0, exports.isOpen)(mistake)) {
        changeStatus(mistake, 'reopened', event);
    }
}
function newMistake(event) {
    return {
        questionerType: event.questionerType,
        questionKey: event.questionKey,
        claimId: event.claimId,
        topic: event.topic,
        status: 'unresolved',
        changes: [{ status: 'unresolved', at: event.answeredAt, sessionId: event.sessionId }],
        wrongCount: 0,
        lastWrong: event,
        correctedBy: null,
    };
}
/**
Every question a player ever got wrong, with its status now. The history must
be oldest first.

An answer to the question itself always counts. An answer to another question
on the same claim counts only in practice and review, where that question was
asked in its place. QUIZ-1177. In a quiz the two are separate questions.
*/
function mistakesOf(events) {
    const { delayedReviews } = (0, review_schedule_js_1.reviewSchedule)(events);
    const delayed = new Set(delayedReviews);
    const mistakes = new Map();
    const byClaim = new Map();
    for (const event of events) {
        const key = mistakeKey(event);
        const own = mistakes.get(key);
        const standsForClaim = event.claimId !== null && (event.source === 'practice' || event.source === 'review');
        const siblings = standsForClaim ? (byClaim.get(event.claimId) ?? []).filter(mistake => mistake !== own) : [];
        const affected = own ? [own, ...siblings] : siblings;
        for (const mistake of affected) {
            if (event.isCorrect) {
                applyCorrect(mistake, event, delayed.has(event));
            }
            else {
                applyWrong(mistake, event);
            }
        }
        if (event.isCorrect) {
            continue;
        }
        const mistake = own ?? newMistake(event);
        mistake.wrongCount += 1;
        mistake.lastWrong = event;
        if (own) {
            continue;
        }
        mistakes.set(key, mistake);
        if (event.claimId !== null) {
            byClaim.set(event.claimId, [...(byClaim.get(event.claimId) ?? []), mistake]);
        }
    }
    return [...mistakes.values()];
}
/**
The question to ask about a claim: one the player never saw, then the one seen
longest ago, and the last one asked only when there is no other. QUIZ-1177.
`lastSeen` holds the time each question was last answered.
*/
function questionToAsk(candidates, lastAskedKey, lastSeen) {
    const others = candidates.filter(candidate => candidate.key !== lastAskedKey);
    if (others.length === 0) {
        return candidates[0];
    }
    const seenAt = (candidate) => lastSeen.get(candidate.key) ?? 0;
    const oldest = Math.min(...others.map(candidate => seenAt(candidate)));
    return others.find(candidate => seenAt(candidate) === oldest);
}
