"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPaidQuestionerType = isPaidQuestionerType;
exports.isPaidArea = isPaidArea;
const lesson_view_js_1 = require("./lessons/lesson-view.js");
/**
QUIZ-951. The first branch of each track is free, with its quiz and its
lessons. Every other branch needs a subscription.

A bank that no track places is not a branch, so it is free. A bank that is
the first branch of one track is free on every track.
*/
function isPaidWhere(tracks, isMatch) {
    const isFirstSomewhere = tracks.some(track => track.branches.slice(0, 1).some(branch => isMatch(branch)));
    if (isFirstSomewhere) {
        return false;
    }
    const isLaterBranch = tracks.some(track => track.branches.some(branch => isMatch(branch)));
    return isLaterBranch;
}
/**
True when a sitting of this bank needs a subscription.
*/
function isPaidQuestionerType(tracks, questionerType) {
    const isPaid = isPaidWhere(tracks, branch => branch.questionerType === questionerType);
    return isPaid;
}
/**
True when the lessons of this area need a subscription. An area is a branch id in snake case.
*/
function isPaidArea(tracks, area) {
    const isPaid = isPaidWhere(tracks, branch => (0, lesson_view_js_1.areaOf)(branch.id) === area);
    return isPaid;
}
