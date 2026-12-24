"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.itemIdOf = exports.timeOf = void 0;
exports.firstTries = firstTries;
const timeOf = (event) => Date.parse(event.answeredAt);
exports.timeOf = timeOf;
/**
What a review is about: the claim, or the question itself when it cites none.
*/
const itemIdOf = (event) => event.claimId ?? event.questionKey;
exports.itemIdOf = itemIdOf;
/**
The first answer of a player to each question. Every other answer is a repeat.
A question with an `earlier` row was answered before the history began, so none
of its answers is a first try. Takes the events oldest first. QUIZ-1244.
*/
function firstTries(events) {
    const seen = new Set(events.filter(event => event.source === 'earlier').map(event => event.questionKey));
    return events.filter(event => {
        const isFirst = !seen.has(event.questionKey);
        seen.add(event.questionKey);
        return isFirst;
    });
}
