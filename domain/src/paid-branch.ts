import type { Branch, RoleTrack } from './role-track.js';
import { areaOf } from './lessons/lesson-view.js';

/**
QUIZ-951. The first branch of each track is free, with its quiz and its
lessons. Every other branch needs a subscription.

A bank that no track places is not a branch, so it is free. A bank that is
the first branch of one track is free on every track.
*/
function isPaidWhere(tracks: readonly RoleTrack[], isMatch: (branch: Branch) => boolean): boolean {
    const isFirstSomewhere = tracks.some(track => track.branches.slice(0, 1).some(branch => isMatch(branch)));
    if (isFirstSomewhere) {return false;}
    const isLaterBranch = tracks.some(track => track.branches.some(branch => isMatch(branch)));
    return isLaterBranch;
}

/**
True when a sitting of this bank needs a subscription.
*/
export function isPaidQuestionerType(tracks: readonly RoleTrack[], questionerType: string): boolean {
    const isPaid = isPaidWhere(tracks, branch => branch.questionerType === questionerType);
    return isPaid;
}

/**
True when the lessons of this area need a subscription. An area is a branch id in snake case.
*/
export function isPaidArea(tracks: readonly RoleTrack[], area: string): boolean {
    const isPaid = isPaidWhere(tracks, branch => areaOf(branch.id) === area);
    return isPaid;
}
