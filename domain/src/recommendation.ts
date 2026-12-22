import { shareOf, type TopicStrength } from './topic-strength.js';

/**
A topic of a branch, with its lessons in reading order.
*/
export type StudyTopic = {
    title: string;
    passed: boolean;
    lessons: { id: string; title: string; completed: boolean; minutes: number }[];
};

/**
A branch as the track page reads it, in the recommended order of the role.
*/
export type StudyBranch = {
    id: string;
    label: string;
    questionerType: string | null;
    dependsOn: string[];
    locked: boolean;
    complete: boolean;
    branchQuizTaken: boolean;
    topics: StudyTopic[];
    // The first lesson not completed, which can be one that no topic holds.
    nextLesson: { id: string; title: string; minutes: number } | null;
};

export type OpenLesson = { id: string; title: string; topic: string | null; branch: string; step: number; minutes: number };
export type OpenSession = { id: string; mode: 'practice' | 'review' | 'mixed'; left: number; total: number };

/**
What the page can start. `id` is stable, so a dismissal can name it.
*/
export type Activity = {
    id: string;
    kind: 'session' | 'lesson' | 'review' | 'practice' | 'study' | 'topic-quiz' | 'branch-quiz' | 'mixed';
    title: string;
    reason: string;
    minutes: number;
    branch?: string;
    branchId?: string;
    questionerType?: string;
    topic?: string;
    lessonId?: string;
    step?: number;
    sessionId?: string;
    count?: number;
};

export type LearnerFacts = {
    branches: StudyBranch[];
    openSessions: OpenSession[];
    openLesson: OpenLesson | null;
    // Zero when the player turned review recommendations off, or met the target of the day.
    reviewsWanted: number;
    openMistakes: number;
    strengths: TopicStrength[];
    studiedClaims: number;
    path: 'recommended' | 'personal';
};

/**
One fixed time a question, for every estimate. The page calls it an estimate.
*/
export const MINUTES_PER_QUESTION = 1;
export const QUIZ_QUESTIONS = 10;
export const DEFAULT_SESSION = 10;

export type ReviewChoices = { reviewsOff?: boolean; dailyTarget?: number | null; sessionLength?: number };

/**
How many reviews to offer now: the due ones, up to one session and up to what
is left of the daily target. None when the player turned reviews off. QUIZ-1185.
*/
export function reviewsToOffer(due: number, reviewedToday: number, { reviewsOff, dailyTarget, sessionLength = DEFAULT_SESSION }: ReviewChoices): number {
    if (reviewsOff) {return 0;}
    const underTarget = dailyTarget ? Math.max(dailyTarget - reviewedToday, 0) : Infinity;
    return Math.min(due, underTarget, sessionLength);
}

const plural = (count: number, noun: string): string => `${count} ${noun}${count === 1 ? '' : 's'}`;

/**
True for a branch that must be complete before the ones that depend on it. A
branch that is locked or has no quiz cannot be completed, so nothing waits for it.
*/
const isWaitedFor = (branch: StudyBranch | undefined): boolean =>
    branch !== undefined && branch.questionerType !== null && !branch.locked && !branch.complete;

const holdingBack = (branches: readonly StudyBranch[], branch: StudyBranch): StudyBranch[] =>
    branches.filter(other => branch.dependsOn.includes(other.id) && isWaitedFor(other));

/**
The branches a player can be sent to: built, open, and after every branch that
each one depends on. QUIZ-1189.
*/
export function openBranches(branches: readonly StudyBranch[]): StudyBranch[] {
    return branches.filter(branch => branch.questionerType !== null && !branch.locked && holdingBack(branches, branch).length === 0);
}

const isRead = (topic: StudyTopic): boolean => topic.lessons.every(lesson => lesson.completed);
const isTopicDone = (topic: StudyTopic): boolean => topic.passed && isRead(topic);

export type PathTopic = {
    branch: string;
    branchId: string;
    questionerType: string;
    topic: string;
    state: 'weak' | 'known' | 'next' | 'later';
    reason: string;
    lessonsCompleted: number;
    lessonCount: number;
    passed: boolean;
};

const strengthOf = (strengths: readonly TopicStrength[], questionerType: string | null, topic: string): TopicStrength | undefined =>
    strengths.find(strength => strength.questionerType === questionerType && strength.topic === topic);

const recentText = (strength: TopicStrength): string => `${strength.recent.correct} of your last ${strength.recent.answered} answers were right`;

const PATH_ORDER: Record<PathTopic['state'], number> = { weak: 0, next: 1, later: 2, known: 3 };

function pathTopic(branch: StudyBranch, topic: StudyTopic, isBranchOpen: boolean, strength: TopicStrength | undefined, waiting: string): PathTopic {
    const shared = {
        branch: branch.label,
        branchId: branch.id,
        questionerType: branch.questionerType!,
        topic: topic.title,
        lessonsCompleted: topic.lessons.filter(lesson => lesson.completed).length,
        lessonCount: topic.lessons.length,
        passed: topic.passed,
    };
    if (strength?.state === 'known') {return { ...shared, state: 'known', reason: `You know this: ${recentText(strength)}.` };}
    if (!isBranchOpen) {return { ...shared, state: 'later', reason: `Comes after ${waiting}.` };}
    if (strength?.state === 'weak') {return { ...shared, state: 'weak', reason: `Needs work: ${recentText(strength)}.` };}
    const reason = strength ? 'Not enough answers yet to say how well you know it.' : 'You have not answered a question on it yet.';
    return { ...shared, state: 'next', reason };
}

/**
QUIZ-1191. Every open topic of the role that is not finished, the weak ones
first, and the known ones last. A branch still waits for the branches that it
depends on.
*/
export function personalPath(branches: readonly StudyBranch[], strengths: readonly TopicStrength[]): PathTopic[] {
    const open = new Set(openBranches(branches));
    const reachable = branches.filter(branch => branch.questionerType !== null && !branch.locked);
    const topics = reachable.flatMap(branch => {
        const waiting = holdingBack(branches, branch).map(other => other.label).join(' and ');
        return branch.topics.map(topic => pathTopic(branch, topic, open.has(branch), strengthOf(strengths, branch.questionerType, topic.title), waiting));
    });
    // A finished topic leaves the path, unless later answers made it weak.
    const isDone = (topic: PathTopic): boolean => topic.passed && topic.lessonsCompleted === topic.lessonCount;
    const listed = topics.filter(topic => topic.state === 'weak' || topic.state === 'known' || !isDone(topic));
    const weakness = (topic: PathTopic): number => {
        const strength = strengthOf(strengths, topic.questionerType, topic.topic);
        return strength && topic.state === 'weak' ? shareOf(strength.recent) : 0;
    };
    // The sort is stable, so equal topics keep the order of the track.
    listed.sort((first, second) => PATH_ORDER[first.state] - PATH_ORDER[second.state] || weakness(first) - weakness(second));
    return listed;
}

type Place = { branch: StudyBranch; topic: StudyTopic };

/**
The unfinished topics to study, in the order of the path the player chose.
*/
function studyPlaces(facts: LearnerFacts): Place[] {
    const open = openBranches(facts.branches);
    const inTrackOrder = open.flatMap(branch => branch.topics.filter(topic => !isTopicDone(topic)).map(topic => ({ branch, topic })));
    if (facts.path === 'recommended') {return inTrackOrder;}
    const order = personalPath(facts.branches, facts.strengths);
    const rank = (place: Place): number => order.findIndex(entry => entry.branchId === place.branch.id && entry.topic === place.topic.title);
    // A topic the player knows is skipped on this path. It is not marked complete.
    // Once only known topics are left, they are offered: their quizzes open the next branches.
    const unknown = inTrackOrder.filter(place => strengthOf(facts.strengths, place.branch.questionerType, place.topic.title)?.state !== 'known');
    if (unknown.length === 0) {return inTrackOrder;}
    unknown.sort((first, second) => rank(first) - rank(second));
    return unknown;
}

const topicQuiz = ({ branch, topic }: Place, reason: string): Activity => ({
    id: `topic-quiz:${branch.id}:${topic.title}`,
    kind: 'topic-quiz',
    title: `Topic quiz: ${topic.title}`,
    reason,
    minutes: QUIZ_QUESTIONS * MINUTES_PER_QUESTION,
    branch: branch.label,
    branchId: branch.id,
    questionerType: branch.questionerType!,
    topic: topic.title,
});

const lessonActivity = (branch: StudyBranch, lesson: { id: string; title: string; minutes: number }, topic: string | undefined): Activity => ({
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

const branchQuiz = (branch: StudyBranch): Activity => ({
    id: `branch-quiz:${branch.id}`,
    kind: 'branch-quiz',
    title: `Whole-branch quiz: ${branch.label}`,
    reason: branch.topics.length > 0 ? 'Every topic of this branch is complete.' : 'The next quiz of your track.',
    minutes: QUIZ_QUESTIONS * MINUTES_PER_QUESTION,
    branch: branch.label,
    branchId: branch.id,
    questionerType: branch.questionerType!,
});

/**
The next lesson of a branch: in one of its topics to study, then one that no topic holds.
*/
function nextLesson(branch: StudyBranch, places: readonly Place[]): Activity | undefined {
    const unread = places.find(({ topic }) => !isRead(topic));
    if (unread) {
        const lesson = unread.topic.lessons.find(candidate => !candidate.completed)!;
        return lessonActivity(branch, lesson, unread.topic.title);
    }
    const isLoose = branch.nextLesson !== null && branch.topics.every(topic => isRead(topic));
    return isLoose ? lessonActivity(branch, branch.nextLesson!, undefined) : undefined;
}

/**
What one branch offers next: the quiz of a topic whose lessons are read, the
next lesson, a topic with a quiz only, then the whole-branch quiz.
*/
function branchActivities(branch: StudyBranch, places: readonly Place[]): Activity[] {
    const activities: Activity[] = [];
    const readTopic = places.find(({ topic }) => topic.lessons.length > 0 && isRead(topic));
    if (readTopic) {activities.push(topicQuiz(readTopic, 'You read every lesson of this topic.'));}
    const lesson = nextLesson(branch, places);
    if (lesson) {activities.push(lesson);}
    const quizOnlyTopic = places.find(({ topic }) => topic.lessons.length === 0);
    if (quizOnlyTopic) {activities.push(topicQuiz(quizOnlyTopic, `The next topic in ${branch.label}.`));}
    const isQuizNext = !branch.branchQuizTaken && branch.nextLesson === null && branch.topics.every(topic => topic.passed);
    if (isQuizNext) {activities.push(branchQuiz(branch));}
    return activities;
}

/**
What the curriculum offers next: the first activity of each kind, one branch
after the other, so a branch is finished before the next one starts. The personal path takes the branch of
the weakest topic first. QUIZ-1186, QUIZ-1191.
*/
export function curriculumActivities(facts: LearnerFacts): Activity[] {
    const places = studyPlaces(facts);
    const open = openBranches(facts.branches);
    const inOrder = facts.path === 'personal' ? new Set([...places.map(place => place.branch), ...open]) : open;
    const activities = [...inOrder].flatMap(branch => branchActivities(branch, places.filter(place => place.branch === branch)));
    return activities.filter((activity, index) => activities.findIndex(other => other.kind === activity.kind) === index);
}

function weakTopicActivity(facts: LearnerFacts): Activity | undefined {
    const open = openBranches(facts.branches);
    for (const strength of facts.strengths) {
        if (strength.state !== 'weak') {continue;}
        const branch = open.find(candidate => candidate.questionerType === strength.questionerType);
        const topic = branch?.topics.find(candidate => candidate.title === strength.topic);
        if (!branch || !topic) {continue;}
        const reason = `Only ${recentText(strength)}.`;
        const quiz = topicQuiz({ branch, topic }, reason);
        if (isRead(topic)) {return quiz;}
        const minutes = topic.lessons.filter(lesson => !lesson.completed).reduce((sum, lesson) => sum + lesson.minutes, 0);
        return { ...quiz, id: `study:${branch.id}:${topic.title}`, kind: 'study', title: `Study ${topic.title}`, minutes };
    }
    return undefined;
}

export const openLessonActivity = (lesson: OpenLesson): Activity => ({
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

const SESSION_TITLES: Record<OpenSession['mode'], string> = { practice: 'Finish your practice', review: 'Finish your review', mixed: 'Finish your mixed review' };

const sessionActivity = (session: OpenSession): Activity => ({
    id: `session:${session.id}`,
    kind: 'session',
    title: SESSION_TITLES[session.mode],
    reason: `${plural(session.left, 'question')} left of ${session.total}.`,
    minutes: session.left * MINUTES_PER_QUESTION,
    sessionId: session.id,
    count: session.left,
});

/**
QUIZ-1189. What to do next, the most useful first: finish what is open, review
what is due, practice open mistakes, work on a weak topic, then the
curriculum, then a mixed review. The same facts always give the same list.
*/
export function recommendedActivities(facts: LearnerFacts): Activity[] {
    const activities: Activity[] = facts.openSessions.map(session => sessionActivity(session));
    if (facts.openLesson) {activities.push(openLessonActivity(facts.openLesson));}
    if (facts.reviewsWanted > 0) {
        const count = facts.reviewsWanted;
        activities.push({ id: 'review', kind: 'review', title: `Review ${plural(count, 'claim')}`, reason: count === 1 ? 'It is due, and a review now helps you to remember it.' : 'They are due, and a review now helps you to remember them.', minutes: count * MINUTES_PER_QUESTION, count });
    }
    if (facts.openMistakes > 0) {
        const count = Math.min(facts.openMistakes, DEFAULT_SESSION);
        activities.push({ id: 'practice', kind: 'practice', title: `Practice ${plural(count, 'mistake')}`, reason: `You have ${plural(facts.openMistakes, 'open mistake')}.`, minutes: count * MINUTES_PER_QUESTION, count });
    }
    const weak = weakTopicActivity(facts);
    if (weak) {activities.push(weak);}
    activities.push(...curriculumActivities(facts));
    if (facts.studiedClaims > 0) {
        const count = Math.min(facts.studiedClaims, DEFAULT_SESSION);
        activities.push({ id: 'mixed', kind: 'mixed', title: 'Mixed review', reason: 'It keeps what you studied fresh.', minutes: count * MINUTES_PER_QUESTION, count });
    }
    // Two rules can name one activity. The first keeps its place.
    return activities.filter((activity, index) => activities.findIndex(other => other.id === activity.id) === index);
}
