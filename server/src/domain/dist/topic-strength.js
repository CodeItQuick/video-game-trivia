"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RETENTION_WINDOWS = exports.shareOf = exports.WEAK_BELOW = exports.ENOUGH_ANSWERS = void 0;
exports.topicStrengths = topicStrengths;
exports.quizAccuracy = quizAccuracy;
exports.retentionWindows = retentionWindows;
const answer_history_js_1 = require("./answer-history.js");
/**
QUIZ-1188. A topic needs this many answers before it is called weak or known,
and the last this many decide it, so a topic can recover.
*/
exports.ENOUGH_ANSWERS = 10;
/**
The share below which a topic is weak. The same 7 of 10 that passes a topic quiz.
*/
exports.WEAK_BELOW = 0.7;
const tallyOf = (events) => ({
    answered: events.length,
    correct: events.filter(event => event.isCorrect).length,
});
const shareOf = (tally) => tally.correct / tally.answered;
exports.shareOf = shareOf;
const groupBy = (events, keyOf) => {
    const groups = new Map();
    for (const event of events) {
        const key = keyOf(event);
        const group = groups.get(key);
        if (group) {
            group.push(event);
        }
        else {
            groups.set(key, [event]);
        }
    }
    return groups;
};
function stateOf(recent) {
    if (recent.answered < exports.ENOUGH_ANSWERS) {
        return 'unsure';
    }
    return (0, exports.shareOf)(recent) < exports.WEAK_BELOW ? 'weak' : 'known';
}
/**
How well a player answers each topic they answered, the weakest first. An
`earlier` row is left out: only wrong answers were copied, so it would make
every topic weak. QUIZ-1188.
*/
function topicStrengths(events) {
    const graded = events.filter(event => event.source !== 'earlier' && event.topic !== null);
    const groups = groupBy(graded, event => JSON.stringify([event.questionerType, event.topic]));
    const strengths = Array.from(groups.values(), group => {
        const { questionerType, topic } = group[0];
        const recent = tallyOf(group.slice(-exports.ENOUGH_ANSWERS));
        return { questionerType, topic: topic, all: tallyOf(group), recent, state: stateOf(recent) };
    });
    strengths.sort((first, second) => (0, exports.shareOf)(first.recent) - (0, exports.shareOf)(second.recent) || second.all.answered - first.all.answered);
    return strengths;
}
/**
The share of quiz answers that are right, for each quiz and each of its
topics. Practice and review are left out. QUIZ-1192.
*/
function quizAccuracy(events) {
    const quizAnswers = events.filter(event => event.source === 'quiz');
    const byType = groupBy(quizAnswers, event => event.questionerType);
    const entries = [...byType].map(([questionerType, answers]) => {
        const byTopic = groupBy(answers.filter(event => event.topic !== null), event => event.topic);
        const topics = Object.fromEntries([...byTopic].map(([topic, group]) => [topic, tallyOf(group)]));
        return [questionerType, { ...tallyOf(answers), topics }];
    });
    return Object.fromEntries(entries);
}
const DAY = 86_400_000;
exports.RETENTION_WINDOWS = [7, 30, 90];
/**
The delayed reviews of the last 7, 30 and 90 days. QUIZ-1184.
*/
function retentionWindows(delayedReviews, now) {
    return exports.RETENTION_WINDOWS.map(days => {
        const inWindow = delayedReviews.filter(event => now - (0, answer_history_js_1.timeOf)(event) <= days * DAY);
        return { days, ...tallyOf(inWindow) };
    });
}
