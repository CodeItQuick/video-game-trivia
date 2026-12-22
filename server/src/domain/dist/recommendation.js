"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openLessonActivity = exports.DEFAULT_SESSION = exports.QUIZ_QUESTIONS = exports.MINUTES_PER_QUESTION = void 0;
exports.openBranches = openBranches;
exports.personalPath = personalPath;
exports.curriculumActivities = curriculumActivities;
exports.recommendedActivities = recommendedActivities;
const topic_strength_js_1 = require("./topic-strength.js");
/**
One fixed time a question, for every estimate. The page calls it an estimate.
*/
exports.MINUTES_PER_QUESTION = 1;
exports.QUIZ_QUESTIONS = 10;
exports.DEFAULT_SESSION = 10;
const plural = (count, noun) => `${count} ${noun}${count === 1 ? '' : 's'}`;
/**
The branches a player can be sent to: built, open, and after every branch that
each one depends on. QUIZ-1189. A dependency that is locked or has no quiz
cannot be completed, so it does not hold a branch back.
*/
function openBranches(branches) {
    const isWaitingFor = (id) => {
        const dependency = branches.find(branch => branch.id === id);
        return dependency !== undefined && dependency.questionerType !== null && !dependency.locked && !dependency.complete;
    };
    return branches.filter(branch => branch.questionerType !== null && !branch.locked && branch.dependsOn.every(id => !isWaitingFor(id)));
}
const isRead = (topic) => topic.lessons.every(lesson => lesson.completed);
const isTopicDone = (topic) => topic.passed && isRead(topic);
const strengthOf = (strengths, questionerType, topic) => strengths.find(strength => strength.questionerType === questionerType && strength.topic === topic);
const recentText = (strength) => `${strength.recent.correct} of your last ${strength.recent.answered} answers were right`;
const PATH_ORDER = { weak: 0, next: 1, later: 2, known: 3 };
function pathTopic(branch, topic, isBranchOpen, strength, waiting) {
    const shared = {
        branch: branch.label,
        branchId: branch.id,
        questionerType: branch.questionerType,
        topic: topic.title,
        lessonsCompleted: topic.lessons.filter(lesson => lesson.completed).length,
        lessonCount: topic.lessons.length,
        passed: topic.passed,
    };
    if (strength?.state === 'known') {
        return { ...shared, state: 'known', reason: `You know this: ${recentText(strength)}.` };
    }
    if (!isBranchOpen) {
        return { ...shared, state: 'later', reason: `Comes after ${waiting}.` };
    }
    if (strength?.state === 'weak') {
        return { ...shared, state: 'weak', reason: `Needs work: ${recentText(strength)}.` };
    }
    const reason = strength ? 'Not enough answers yet to say how well you know it.' : 'You have not answered a question on it yet.';
    return { ...shared, state: 'next', reason };
}
/**
QUIZ-1191. Every open topic of the role that is not finished, the weak ones
first, and the known ones last. A branch still waits for the branches that it
depends on.
*/
function personalPath(branches, strengths) {
    const open = new Set(openBranches(branches));
    const labelOf = (id) => branches.find(branch => branch.id === id)?.label ?? id;
    const reachable = branches.filter(branch => branch.questionerType !== null && !branch.locked);
    const topics = reachable.flatMap(branch => {
        const waiting = branch.dependsOn.map(id => labelOf(id)).join(' and ');
        return branch.topics.map(topic => pathTopic(branch, topic, open.has(branch), strengthOf(strengths, branch.questionerType, topic.title), waiting));
    });
    // A finished topic leaves the path, unless later answers made it weak.
    const isDone = (topic) => topic.passed && topic.lessonsCompleted === topic.lessonCount;
    const listed = topics.filter(topic => topic.state === 'weak' || topic.state === 'known' || !isDone(topic));
    const weakness = (topic) => {
        const strength = strengthOf(strengths, topic.questionerType, topic.topic);
        return strength && topic.state === 'weak' ? (0, topic_strength_js_1.shareOf)(strength.recent) : 0;
    };
    // The sort is stable, so equal topics keep the order of the track.
    listed.sort((first, second) => PATH_ORDER[first.state] - PATH_ORDER[second.state] || weakness(first) - weakness(second));
    return listed;
}
/**
The unfinished topics to study, in the order of the path the player chose.
*/
function studyPlaces(facts) {
    const open = openBranches(facts.branches);
    const inTrackOrder = open.flatMap(branch => branch.topics.filter(topic => !isTopicDone(topic)).map(topic => ({ branch, topic })));
    if (facts.path === 'recommended') {
        return inTrackOrder;
    }
    const order = personalPath(facts.branches, facts.strengths);
    const rank = (place) => order.findIndex(entry => entry.branchId === place.branch.id && entry.topic === place.topic.title);
    // A topic the player knows is skipped on this path. It is not marked complete.
    const unknown = inTrackOrder.filter(place => strengthOf(facts.strengths, place.branch.questionerType, place.topic.title)?.state !== 'known');
    unknown.sort((first, second) => rank(first) - rank(second));
    return unknown;
}
const topicQuiz = ({ branch, topic }, reason) => ({
    id: `topic-quiz:${branch.id}:${topic.title}`,
    kind: 'topic-quiz',
    title: `Topic quiz: ${topic.title}`,
    reason,
    minutes: exports.QUIZ_QUESTIONS * exports.MINUTES_PER_QUESTION,
    branch: branch.label,
    branchId: branch.id,
    questionerType: branch.questionerType,
    topic: topic.title,
});
const lessonActivity = (branch, lesson, topic) => ({
    id: `lesson:${lesson.id}`,
    kind: 'lesson',
    title: lesson.title,
    reason: `The next lesson in ${branch.label}.`,
    minutes: lesson.minutes,
    branch: branch.label,
    branchId: branch.id,
    topic,
    lessonId: lesson.id,
    step: 1,
});
/**
What the curriculum offers next: the quiz of a topic whose lessons are read,
the next lesson, a topic with a quiz only, then the whole-branch quiz. QUIZ-1186.
*/
function curriculumActivities(facts) {
    const places = studyPlaces(facts);
    const readTopic = places.find(({ topic }) => topic.lessons.length > 0 && isRead(topic));
    const unreadTopic = places.find(({ topic }) => !isRead(topic));
    const quizOnlyTopic = places.find(({ topic }) => topic.lessons.length === 0);
    const open = openBranches(facts.branches);
    const loose = open.find(branch => branch.nextLesson !== null && branch.topics.every(topic => isRead(topic)));
    const branchQuiz = open.find(branch => !branch.branchQuizTaken && branch.nextLesson === null && branch.topics.every(topic => topic.passed));
    const activities = [];
    if (readTopic) {
        activities.push(topicQuiz(readTopic, 'You read every lesson of this topic.'));
    }
    if (unreadTopic) {
        const lesson = unreadTopic.topic.lessons.find(candidate => !candidate.completed);
        activities.push(lessonActivity(unreadTopic.branch, lesson, unreadTopic.topic.title));
    }
    else if (loose) {
        activities.push(lessonActivity(loose, loose.nextLesson, undefined));
    }
    if (quizOnlyTopic) {
        activities.push(topicQuiz(quizOnlyTopic, `The next topic in ${quizOnlyTopic.branch.label}.`));
    }
    if (branchQuiz) {
        activities.push({
            id: `branch-quiz:${branchQuiz.id}`,
            kind: 'branch-quiz',
            title: `Whole-branch quiz: ${branchQuiz.label}`,
            reason: 'Every topic of this branch is complete.',
            minutes: exports.QUIZ_QUESTIONS * exports.MINUTES_PER_QUESTION,
            branch: branchQuiz.label,
            branchId: branchQuiz.id,
            questionerType: branchQuiz.questionerType,
        });
    }
    return activities;
}
function weakTopicActivity(facts) {
    const open = openBranches(facts.branches);
    for (const strength of facts.strengths) {
        if (strength.state !== 'weak') {
            continue;
        }
        const branch = open.find(candidate => candidate.questionerType === strength.questionerType);
        const topic = branch?.topics.find(candidate => candidate.title === strength.topic);
        if (!branch || !topic) {
            continue;
        }
        const reason = `Only ${recentText(strength)}.`;
        const quiz = topicQuiz({ branch, topic }, reason);
        if (isRead(topic)) {
            return quiz;
        }
        const minutes = topic.lessons.filter(lesson => !lesson.completed).reduce((sum, lesson) => sum + lesson.minutes, 0);
        return { ...quiz, id: `study:${branch.id}:${topic.title}`, kind: 'study', title: `Study ${topic.title}`, minutes };
    }
    return undefined;
}
const openLessonActivity = (lesson) => ({
    id: `lesson:${lesson.id}`,
    kind: 'lesson',
    title: lesson.title,
    reason: `You stopped at step ${lesson.step}.`,
    minutes: lesson.minutes,
    branch: lesson.branch,
    topic: lesson.topic ?? undefined,
    lessonId: lesson.id,
    step: lesson.step,
});
exports.openLessonActivity = openLessonActivity;
const sessionActivity = (session) => ({
    id: `session:${session.id}`,
    kind: 'session',
    title: session.mode === 'review' ? 'Finish your review' : 'Finish your practice',
    reason: `${plural(session.left, 'question')} left of ${session.total}.`,
    minutes: session.left * exports.MINUTES_PER_QUESTION,
    sessionId: session.id,
    count: session.left,
});
/**
QUIZ-1189. What to do next, the most useful first: finish what is open, review
what is due, practice open mistakes, work on a weak topic, then the
curriculum, then a mixed review. The same facts always give the same list.
*/
function recommendedActivities(facts) {
    const activities = facts.openSessions.map(session => sessionActivity(session));
    if (facts.openLesson) {
        activities.push((0, exports.openLessonActivity)(facts.openLesson));
    }
    if (facts.reviewsWanted > 0) {
        const count = facts.reviewsWanted;
        activities.push({ id: 'review', kind: 'review', title: `Review ${plural(count, 'claim')}`, reason: 'They are due, and a review now helps you to remember them.', minutes: count * exports.MINUTES_PER_QUESTION, count });
    }
    if (facts.openMistakes > 0) {
        const count = Math.min(facts.openMistakes, exports.DEFAULT_SESSION);
        activities.push({ id: 'practice', kind: 'practice', title: `Practice ${plural(count, 'mistake')}`, reason: `You have ${plural(facts.openMistakes, 'open mistake')}.`, minutes: count * exports.MINUTES_PER_QUESTION, count });
    }
    const weak = weakTopicActivity(facts);
    if (weak) {
        activities.push(weak);
    }
    activities.push(...curriculumActivities(facts));
    if (facts.studiedClaims > 0) {
        const count = Math.min(facts.studiedClaims, exports.DEFAULT_SESSION);
        activities.push({ id: 'mixed', kind: 'mixed', title: 'Mixed review', reason: 'It keeps what you studied fresh.', minutes: count * exports.MINUTES_PER_QUESTION, count });
    }
    // Two rules can name one activity. The first keeps its place.
    return activities.filter((activity, index) => activities.findIndex(other => other.id === activity.id) === index);
}
