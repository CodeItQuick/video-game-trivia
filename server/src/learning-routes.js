const crypto = require('node:crypto');
const { mistakesOf, isOpen, questionToAsk } = require('./domain/dist/mistakes');
const { reviewSchedule, dueItems, isOverdue, nextReviewAfter, recalledItems, difficultItems, reviewsOnDays } = require('./domain/dist/review-schedule');
const { topicStrengths, quizAccuracy, retentionWindows } = require('./domain/dist/topic-strength');
const { recommendedActivities, curriculumActivities, openLessonActivity, personalPath, reviewsToOffer, DEFAULT_SESSION, MINUTES_PER_QUESTION } = require('./domain/dist/recommendation');
const { itemIdOf, timeOf } = require('./domain/dist/answer-history');
const { trackById, roleTracks } = require('./domain/dist/role-track');
const { allLessons } = require('./domain/dist/lessons/index');
const { activeMsOf } = require('./answer-history');
const { areaOf } = require('./domain/dist/lessons/lesson-view');
const { readMinutes } = require('./domain/dist/lessons/lesson-text');
const { ANSWER_SLOTS, RIGHT_SLOT, entryFor, questionsFor } = require('./question-catalog');
const { openedStep } = require('./lesson-step');
const { absent } = require('./absent.json');

const PAGE_SIZE = 20;
const MODES = new Set(['practice', 'review', 'mixed']);
const SESSION_LENGTHS = new Set([5, 10, 20]);
const MAX_DAILY_TARGET = 200;
// QUIZ-1243. The categories of `QuestionReport.vue`. `unclear` is the old one for
// both wordings, and a page that was open during a deploy still sends it.
const REPORT_REASONS = new Set([
    'clear', 'question-wording', 'answer-wording', 'missing-information', 'several-correct', 'none-correct',
    'wrong-answer', 'explanation-unclear', 'outdated', 'too-easy', 'other', 'unclear'
]);
const MAX_COMMENT = 1000;
const ENOUGH_REVIEWS = 10;
const HISTORY_LIMIT = 50;
const UPCOMING_DAYS = 7;
const DAY = 86_400_000;

const isoOrNull = time => (time === undefined ? absent : new Date(time).toISOString());

/**
The calendar day of a time where the player is, as YYYY-MM-DD. The browser
names its time zone, so a day of 23 or 25 hours is still one day.
*/
function localDay(time, timeZone) {
    return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(time);
}

function timeZoneOf(value = 'UTC') {
    try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: value }).resolvedOptions().timeZone;
    } catch {
        return 'UTC';
    }
}

/**
The day `count` days after a calendar day. Noon keeps it clear of a clock change.
*/
const dayAfter = (day, count) => new Date(Date.parse(`${day}T12:00:00Z`) + count * DAY).toISOString().slice(0, 10);

const isReadable = event => event.source !== 'earlier' || entryFor(event.questionerType, event.questionKey) !== undefined;

/**
An `earlier` row holds no text, so the bank supplies it. One whose question
left the bank says nothing a player can read, and is left out.
*/
function withTexts(events) {
    const readable = events.filter(event => isReadable(event));
    return readable.map(event => {
        if (event.source !== 'earlier') {return event;}
        const { claimId, topic, question } = entryFor(event.questionerType, event.questionKey);
        return { ...event, claimId, topic, questionText: question.message(), setup: question.setup(), correctAnswer: question.answer(RIGHT_SLOT) };
    });
}

/**
What `QuestionReview` draws for one answer. `answers` is the order to show. When
the question left the bank, or an `id` kept its key while an answer was reworded,
the review shows the texts that the player saw, and no other answer.
*/
function reviewOf(event, answers) {
    const entry = entryFor(event.questionerType, event.questionKey);
    const stored = new Set([event.chosenAnswer, event.correctAnswer].filter(Boolean));
    const inBank = new Set(entry ? ANSWER_SLOTS.map(slot => entry.question.answer(slot)) : []);
    const isInBank = stored.isSubsetOf(inBank);
    // Sorted, because the bank keeps the right answer in one place.
    const sorted = [...(isInBank ? inBank : stored)].toSorted((first, second) => first.localeCompare(second));
    const shown = isInBank && answers ? answers : sorted;
    return {
        questionerType: event.questionerType,
        questionKey: event.questionKey,
        questionText: event.questionText,
        setup: event.setup,
        answers: shown,
        userAnswerIndex: event.chosenAnswer === null ? -1 : shown.indexOf(event.chosenAnswer),
        correctAnswerIndex: shown.indexOf(event.correctAnswer),
        partialCredit: event.isCorrect ? 1 : 0,
        explanation: entry?.question.explanation() ?? '',
        citations: entry?.question.citations() ?? []
    };
}

function shuffledSlots() {
    const slots = [...ANSWER_SLOTS];
    for (let last = slots.length - 1; last > 0; last--) {
        const other = crypto.randomInt(last + 1);
        const moved = slots[last];
        slots[last] = slots[other];
        slots[other] = moved;
    }
    return slots;
}

const branchLabels = new Map(roleTracks.flatMap(track => track.branches).map(branch => [branch.questionerType, branch.label]));
const labelOf = questionerType => branchLabels.get(questionerType) ?? questionerType;

/**
Each topic of a list once, with its quiz, for the filters of a page.
*/
const topicsOf = rows => {
    const withTopic = rows.filter(row => row.topic);
    const byName = new Map(withTopic.map(({ questionerType, topic }) => [`${questionerType} ${topic}`, { questionerType, topic }]));
    return byName.values().toArray();
};

const typesOfTrack = trackId => new Set((trackById(trackId)?.branches ?? []).map(branch => branch.questionerType).filter(Boolean));

/**
True when an answer or an item is inside the role, the branch and the topic asked for.
*/
function scopeFilter({ track, type, topic }) {
    const trackTypes = track ? typesOfTrack(track) : undefined;
    return ({ questionerType, topic: itemTopic }) =>
        (!trackTypes || trackTypes.has(questionerType)) && (!type || questionerType === type) && (!topic || itemTopic === topic);
}

/**
How far a session is. Its progress is the answers in the history. A
question that left the bank or was locked since is skipped.
*/
const sessionProgress = (session, { events, isLocked }) => {
    const answers = new Map(events.filter(event => event.sessionId === session.id).map(event => [event.questionKey, event]));
    const items = session.items.filter(item =>
        answers.has(item.questionKey) || (!isLocked(item.questionerType) && entryFor(item.questionerType, item.questionKey)));
    const next = items.find(item => !answers.has(item.questionKey));
    return { answers, total: items.length, answered: answers.size, left: items.length - answers.size, next };
};

const wrongInSitting = (events, sessionId) =>
    new Set(events.filter(event => event.sessionId === sessionId && !event.isCorrect).map(event => event.questionKey));

const newestFirst = (first, second) => timeOf(second.lastWrong) - timeOf(first.lastWrong);

/**
One row of the list. `shown` is the wrong answer to draw: the last one, or the
one of the sitting that the page is about.
*/
const mistakeRow = (mistake, shown = mistake.lastWrong) => ({
    questionerType: mistake.questionerType,
    questionKey: mistake.questionKey,
    branch: labelOf(mistake.questionerType),
    topic: mistake.topic,
    status: mistake.status,
    changes: mistake.changes,
    wrongCount: mistake.wrongCount,
    lastWrongAt: mistake.lastWrong.answeredAt,
    correctedBy: mistake.correctedBy ?? absent,
    isAnswerKnown: shown.chosenAnswer !== null,
    review: reviewOf(shown)
});

/**
The questions that can test an item now: first from the open quizzes that asked
about it, then from every other open quiz that cites its claim. None when each
quiz that asked about it is locked or out of scope.
*/
const candidatesFor = (item, isLocked, scope = {}) => {
    const inScope = scopeFilter(scope);
    const places = (item.places ?? [item]).filter(place => !isLocked(place.questionerType) && inScope(place));
    if (places.length === 0) {return [];}
    const isQuizInScope = scopeFilter({ track: scope.track, type: scope.type });
    const others = item.claimId ? branchLabels.keys().filter(questionerType => questionerType && !isLocked(questionerType) && isQuizInScope({ questionerType })) : [];
    const types = new Set([...places.map(place => place.questionerType), ...others]);
    return [...types].flatMap(questionerType => questionsFor({ ...item, questionerType }));
};

const isItemInScope = (item, inScope) => item.places.some(place => inScope(place));

/**
One question for each item, never the same one twice.
*/
const chooseQuestions = (wanted, scope, { events, isLocked }) => {
    const lastSeen = new Map(events.map(event => [event.questionKey, timeOf(event)]));
    const used = new Set();
    const chosen = [];
    for (const { item, lastAskedKey } of wanted) {
        const free = candidatesFor(item, isLocked, scope).filter(entry => !used.has(entry.key));
        const entry = questionToAsk(free, lastAskedKey, lastSeen);
        if (!entry) {continue;}
        used.add(entry.key);
        chosen.push({ questionerType: entry.questionerType, questionKey: entry.key, order: shuffledSlots() });
    }
    return chosen;
};

const wantedItems = (mode, scope, { events, mistakes, askable, canAsk }, now) => {
    const inScope = scopeFilter(scope);
    if (mode === 'practice') {
        const sittingKeys = scope.sitting ? wrongInSitting(events, scope.sitting) : undefined;
        const open = mistakes.filter(mistake => isOpen(mistake) && canAsk(mistake) && inScope(mistake) && (!sittingKeys || sittingKeys.has(mistake.questionKey)));
        open.sort(newestFirst);
        return open.map(mistake => ({ item: mistake, lastAskedKey: mistake.questionKey }));
    }
    const items = askable.filter(item => isItemInScope(item, inScope));
    const ordered = mode === 'review'
        ? dueItems(items, now)
        : items.toSorted((first, second) => first.lastReviewAt - second.lastReviewAt);
    return ordered.map(item => ({ item: { ...item, questionKey: item.lastQuestionKey }, lastAskedKey: item.lastQuestionKey }));
};

const shownAnswers = ({ questionerType, questionKey }, orders) => {
    const entry = entryFor(questionerType, questionKey);
    const order = orders.get(questionKey);
    return entry && order ? order.map(slot => entry.question.answer(slot)) : undefined;
};

/**
What a session changed. A mistake counts once, and only while it stays corrected.
*/
const sessionResults = (session, progress, { events, mistakes, askable, canAsk }) => {
    const answers = progress.answers.values().toArray();
    const correct = answers.filter(event => event.isCorrect);
    const corrected = mistakes.filter(mistake => !isOpen(mistake)
        && mistake.changes.some(change => change.sessionId === session.id && (change.status === 'corrected' || change.status === 'retained')));
    const now = Date.now();
    const orders = new Map(session.items.map(item => [item.questionKey, item.order]));
    const claimsKept = new Set(correct.map(event => itemIdOf(event)));
    const missed = new Set(answers.filter(event => !event.isCorrect).map(event => itemIdOf(event)));
    return {
        answered: answers.length,
        correct: correct.length,
        corrected: corrected.length,
        open: mistakes.filter(mistake => isOpen(mistake) && canAsk(mistake)).length,
        claimsKept: claimsKept.size,
        claimsMissed: missed.size,
        due: dueItems(askable, now).length,
        nextReviewAt: isoOrNull(nextReviewAfter(askable, now)),
        wrong: events.filter(event => event.sessionId === session.id && !event.isCorrect).map(event => reviewOf(event, shownAnswers(event, orders)))
    };
};

const answerEvent = (session, item, slot, activeMs) => {
    const { question, claimId, topic } = entryFor(item.questionerType, item.questionKey);
    return {
        sessionId: session.id,
        questionerType: item.questionerType,
        questionKey: item.questionKey,
        claimId,
        topic,
        questionText: question.message(),
        setup: question.setup(),
        chosenAnswer: question.answer(slot),
        correctAnswer: question.answer(RIGHT_SLOT),
        isCorrect: slot === RIGHT_SLOT,
        source: session.mode === 'review' ? 'review' : 'practice',
        answerOrder: item.order.map(shown => question.answer(shown)),
        activeMs
    };
};

const lessonMinutes = id => readMinutes(allLessons.find(lesson => lesson.id === id));
// A finding is a page of its own, as in `lesson-steps.ts` of the frontend.
const stepCount = lesson => lesson.order.length + (lesson.order.includes('findings') ? lesson.findings.length - 1 : 0);

const studyBranches = branches => branches.map(branch => ({
    id: branch.id,
    label: branch.label,
    questionerType: branch.questionerType,
    dependsOn: branch.dependsOn,
    locked: branch.locked,
    complete: branch.progress?.complete === true,
    branchQuizTaken: branch.branchQuiz !== absent,
    topics: branch.topics.map(topic => ({
        title: topic.title,
        passed: topic.passed,
        lessons: topic.lessons.map(({ id, title, completed }) => ({ id, title, completed, minutes: lessonMinutes(id) }))
    })),
    nextLesson: branch.nextLesson ? { id: branch.nextLesson.id, title: branch.nextLesson.title, minutes: lessonMinutes(branch.nextLesson.id) } : absent
}));

/**
True when the player completed a lesson of the role.
*/
const hasReadLesson = branches => branches.flatMap(branch => branch.topics).flatMap(topic => topic.lessons).some(lesson => lesson.completed);

/**
True when a score of the role is older than the history, or beside it.
*/
const hasQuizProgress = branches =>
    branches.some(branch => branch.branchQuiz || branch.progress?.progress > 0 || branch.topics.some(topic => topic.taken));

const isTarget = value => value === null || (Number.isSafeInteger(value) && value >= 1 && value <= MAX_DAILY_TARGET);
const SETTING_RULES = {
    dailyTarget: isTarget,
    sessionLength: value => SESSION_LENGTHS.has(value),
    reviewsOff: value => typeof value === 'boolean',
    path: value => value === 'recommended' || value === 'personal'
};

const claimText = (item, isLocked) => {
    const [entry] = candidatesFor({ ...item, questionKey: item.lastQuestionKey }, isLocked);
    const citation = entry?.question.citations().find(candidate => candidate.claimId === item.claimId);
    return citation?.claim ?? entry?.question.message() ?? '';
};

/**
Every route of the learning loop: mistakes, practice, reviews, retention, the
dashboard, the choices of a player and the reset. E86 to E88.

A store that fails throws, and the one error handler answers 503. The page
then says so and offers another try, and nothing half-saved is reported as saved.
*/
function registerLearningRoutes(fastify, { history, learner, lessonProgress, playerOf, trackView, lockOf, resetProgress }) {
    /**
    The player of a request, or undefined after a refusal is sent.
    */
    const requirePlayer = async (request, reply) => {
        const identity = await playerOf(request);
        // An id with a bar is an account. Only a token proves one.
        const isAccountId = String(identity.playerId ?? '').includes('|');
        const isForged = !identity.isAccount && isAccountId;
        if (isForged || identity.refused) {
            reply.code(401).send({ error: 'Invalid token' });
            return;
        }
        if (!identity.playerId) {
            reply.code(400).send({ error: 'player_id is required' });
            return;
        }
        return identity.playerId;
    };

    /**
    Everything the pages read about one player, from one read of the history.
    */
    const learnerOf = async (request, playerId) => {
        const [rows, isLocked] = await Promise.all([history.eventsFor(playerId), lockOf(request)]);
        const events = withTexts(rows);
        const { items, delayedReviews } = reviewSchedule(events);
        // A claim with no question left, or in a locked branch, waits in the history.
        const canAsk = item => candidatesFor(item, isLocked).length > 0;
        const askable = items.filter(item => canAsk({ ...item, questionKey: item.lastQuestionKey }));
        return { events, items, askable, delayedReviews, mistakes: mistakesOf(events), canAsk, isLocked };
    };

    const unfinishedSession = async (playerId, mode, learnerState) => {
        const session = await learner.latestSession(playerId, mode);
        if (!session) {return;}
        const { left, total } = sessionProgress(session, learnerState);
        return left > 0 ? { id: session.id, mode, left, total } : undefined;
    };

    const sizeOf = async (requested, playerId) => {
        if (requested === 'all') {return Infinity;}
        if (Number.isSafeInteger(requested) && requested > 0) {return requested;}
        const { sessionLength } = await learner.settingsFor(playerId);
        return sessionLength ?? DEFAULT_SESSION;
    };

    /**
    The session of a request with its owner's state, or undefined after a 404.
    */
    const requireSession = async (request, reply) => {
        const playerId = await requirePlayer(request, reply);
        if (!playerId) {return;}
        const session = await learner.sessionById(request.params.id);
        if (!session || session.playerId !== playerId) {
            reply.code(404).send({ error: 'Session not found' });
            return;
        }
        return { playerId, session, learnerState: await learnerOf(request, playerId) };
    };

    /**
    QUIZ-1186. The lesson of this role visited last and not complete, with the read time left.
    */
    const openLessonOf = async (playerId, branches) => {
        const open = branches.filter(branch => !branch.locked);
        const branchOfArea = new Map(open.map(branch => [areaOf(branch.id), branch]));
        const lessons = allLessons.filter(lesson => branchOfArea.has(lesson.area));
        const visit = await lessonProgress.lastVisit(playerId, lessons.map(lesson => lesson.id));
        if (!visit) {return absent;}
        const lesson = lessons.find(candidate => candidate.id === visit.lessonId);
        const branch = branchOfArea.get(lesson.area);
        const steps = stepCount(lesson);
        const step = Math.min(openedStep(lesson, visit.step), steps);
        const minutes = Math.max(Math.ceil(readMinutes(lesson) * (steps - step + 1) / steps), 1);
        const topic = branch.topics.find(candidate => candidate.lessons.some(({ id }) => id === lesson.id));
        return { id: lesson.id, title: lesson.title, topic: topic?.title ?? absent, branch: branch.label, step, minutes };
    };

    fastify.register(async routes => {
        routes.setErrorHandler((error, request, reply) => {
            if (error.statusCode && error.statusCode < 500) {
                reply.code(error.statusCode).send({ error: error.message });
                return;
            }
            request.log.error(error);
            reply.code(503).send({ error: 'This did not work. Try again.' });
        });

        // ── Mistakes. QUIZ-1171, QUIZ-1172 ──
        routes.get('/api/mistakes', async (request, reply) => {
            const playerId = await requirePlayer(request, reply);
            if (!playerId) {return reply;}
            const learnerState = await learnerOf(request, playerId);
            const { events, mistakes, canAsk } = learnerState;
            const { status, type, topic, track, sort, q = '', sitting } = request.query;

            const inScope = scopeFilter({ track, type, topic });
            const sittingKeys = sitting ? wrongInSitting(events, sitting) : undefined;
            const search = String(q).trim().toLowerCase();
            const isStatus = mistake => {
                if (!status) {return true;}
                return status === 'open' ? isOpen(mistake) : mistake.status === status;
            };
            const found = mistakes.filter(mistake =>
                inScope(mistake) && isStatus(mistake)
                && (!sittingKeys || sittingKeys.has(mistake.questionKey))
                && (!search || `${mistake.lastWrong.setup} ${mistake.lastWrong.questionText}`.toLowerCase().includes(search)));
            found.sort((first, second) => (sort === 'frequent' ? second.wrongCount - first.wrongCount : 0) || newestFirst(first, second));

            const offset = Math.max(Math.trunc(Number(request.query.offset)) || 0, 0);
            const page = sitting ? found : found.slice(offset, offset + PAGE_SIZE);
            const countOf = wanted => mistakes.filter(mistake => mistake.status === wanted).length;
            const branches = [...new Set(mistakes.map(mistake => mistake.questionerType))];
            return {
                totals: {
                    all: mistakes.length,
                    unresolved: countOf('unresolved') + countOf('reopened'),
                    corrected: countOf('corrected'),
                    retained: countOf('retained')
                },
                found: found.length,
                practicable: found.filter(mistake => isOpen(mistake) && canAsk(mistake)).length,
                sessionLength: await sizeOf(undefined, playerId),
                mistakes: page.map(mistake => mistakeRow(mistake, sitting ? events.find(event => event.sessionId === sitting && event.questionKey === mistake.questionKey) : undefined)),
                filters: {
                    roles: roleTracks.map(({ id, label }) => ({ id, label })),
                    branches: branches.map(questionerType => ({ questionerType, label: labelOf(questionerType) })),
                    topics: topicsOf(mistakes)
                },
                unfinished: await unfinishedSession(playerId, 'practice', learnerState) ?? absent
            };
        });

        // ── Practice and review sessions. QUIZ-1173 to QUIZ-1181 ──
        routes.post('/api/practice', async (request, reply) => {
            const playerId = await requirePlayer(request, reply);
            if (!playerId) {return reply;}
            const { mode, size, scope, replace } = request.body ?? {};
            if (!MODES.has(mode)) {return reply.code(400).send({ error: 'Unknown mode' });}

            const learnerState = await learnerOf(request, playerId);
            const unfinished = await unfinishedSession(playerId, mode, learnerState);
            if (unfinished && replace !== true) {return reply.code(409).send({ error: 'A session is not finished', unfinished });}

            const limit = await sizeOf(size, playerId);
            const wanted = wantedItems(mode, scope ?? {}, learnerState, Date.now()).slice(0, limit);
            const items = chooseQuestions(wanted, scope ?? {}, learnerState);
            if (items.length === 0) {return reply.code(404).send({ error: 'There is nothing to practice here now' });}

            const id = `${mode}-${crypto.randomUUID()}`;
            await learner.saveSession({ id, playerId, mode, items });
            return { id, mode, total: items.length };
        });

        routes.get('/api/practice/:id', async (request, reply) => {
            const found = await requireSession(request, reply);
            if (!found) {return reply;}
            const { playerId, session, learnerState } = found;
            const progress = sessionProgress(session, learnerState);
            const { next } = progress;
            const entry = next && entryFor(next.questionerType, next.questionKey);
            // QUIZ-1244. The question matters more than the count of its displays.
            if (entry) {
                try {
                    await history.display(playerId, { sessionId: session.id, questionerType: next.questionerType, questionKey: next.questionKey });
                } catch (error) {
                    request.log.error(`[history] the display was not kept: ${error.message}`);
                }
            }
            return {
                id: session.id,
                mode: session.mode,
                total: progress.total,
                answered: progress.answered,
                question: entry ? {
                    key: entry.key,
                    text: entry.question.message(),
                    setup: entry.question.setup(),
                    answers: next.order.map(slot => entry.question.answer(slot))
                } : absent,
                results: entry ? absent : sessionResults(session, progress, learnerState)
            };
        });

        routes.post('/api/practice/:id/answers', async (request, reply) => {
            const found = await requireSession(request, reply);
            if (!found) {return reply;}
            const { playerId, session, learnerState } = found;
            const { questionKey, answerIndex, activeMs } = request.body ?? {};
            const item = session.items.find(candidate => candidate.questionKey === questionKey);
            const slot = Number.isSafeInteger(answerIndex) ? item?.order[answerIndex] : undefined;
            const progress = sessionProgress(session, learnerState);
            const answered = progress.answers.get(questionKey);
            const isAskable = item && !learnerState.isLocked(item.questionerType) && entryFor(item.questionerType, questionKey);
            if (slot === undefined || (!isAskable && !answered)) {return reply.code(400).send({ error: 'Unknown question or answer' });}

            // A repeated request answers with the answer that was kept.
            const kept = answered ?? await history.record(playerId, answerEvent(session, item, slot, activeMsOf(activeMs)));
            const orders = new Map([[questionKey, item.order]]);
            const left = progress.left - (answered ? 0 : 1);
            return { isCorrect: kept.isCorrect, review: reviewOf(kept, shownAnswers(kept, orders)), answered: progress.total - left, total: progress.total, finished: left === 0 };
        });

        // ── The dashboard of one role. QUIZ-1179, QUIZ-1186 to QUIZ-1192 ──
        routes.get('/api/learning', async (request, reply) => {
            const playerId = await requirePlayer(request, reply);
            if (!playerId) {return reply;}
            const track = trackById(request.query.track);
            if (!track) {return reply.code(404).send({ error: 'Track not available' });}

            const [learnerState, settings, view] = await Promise.all([learnerOf(request, playerId), learner.settingsFor(playerId), trackView(track, request)]);
            const { events, askable, mistakes, canAsk } = learnerState;
            const branches = studyBranches(view.branches);
            const [openLesson, ...sessions] = await Promise.all([
                openLessonOf(playerId, branches),
                settings.reviewsOff ? undefined : unfinishedSession(playerId, 'review', learnerState),
                unfinishedSession(playerId, 'practice', learnerState),
                unfinishedSession(playerId, 'mixed', learnerState)
            ]);

            const now = Date.now();
            const timeZone = timeZoneOf(request.query.tz);
            const today = localDay(now, timeZone);
            const due = dueItems(askable, now);
            const reviewedToday = events.filter(event => event.source === 'review' && localDay(timeOf(event), timeZone) === today).length;
            const openMistakes = mistakes.filter(mistake => isOpen(mistake) && canAsk(mistake)).length;
            const trackTypes = typesOfTrack(track.id);
            const strengths = topicStrengths(events).filter(strength => trackTypes.has(strength.questionerType));
            const wanted = reviewsToOffer(due.length, reviewedToday, settings);
            const facts = {
                branches,
                openSessions: sessions.filter(Boolean),
                openLesson,
                reviewsWanted: wanted,
                openMistakes,
                strengths,
                studiedClaims: askable.length,
                path: settings.path ?? 'recommended'
            };
            const dismissed = settings.dismissed?.day === today ? settings.dismissed.ids : [];
            const activities = recommendedActivities(facts);
            const [next] = curriculumActivities(facts);
            const continueWith = openLesson ? openLessonActivity(openLesson) : next;
            const branchIdOf = new Map(track.branches.map(branch => [branch.questionerType, branch.id]));
            return {
                isNew: events.length === 0 && !openLesson && !hasReadLesson(branches) && !hasQuizProgress(view.branches),
                role: track.label,
                activities: activities.filter(activity => !dismissed.includes(activity.id)),
                dismissed: activities.filter(activity => dismissed.includes(activity.id)).length,
                continueWith: continueWith && !dismissed.includes(continueWith.id) ? continueWith : absent,
                reviews: {
                    due: due.length,
                    overdue: due.filter(item => isOverdue(item, now)).length,
                    nextReviewAt: isoOrNull(nextReviewAfter(askable, now)),
                    reviewedToday,
                    minutes: due.length * MINUTES_PER_QUESTION
                },
                openMistakes,
                settings: {
                    dailyTarget: settings.dailyTarget ?? absent,
                    sessionLength: settings.sessionLength ?? DEFAULT_SESSION,
                    reviewsOff: settings.reviewsOff === true,
                    path: facts.path
                },
                strengths: strengths.map(strength => ({ ...strength, branchId: branchIdOf.get(strength.questionerType), branch: labelOf(strength.questionerType) })),
                path: facts.path === 'personal' ? personalPath(branches, strengths) : [],
                accuracy: quizAccuracy(events)
            };
        });

        // ── Choices. QUIZ-1181, QUIZ-1185, QUIZ-1190, QUIZ-1191 ──
        routes.post('/api/learning-settings', async (request, reply) => {
            const playerId = await requirePlayer(request, reply);
            if (!playerId) {return reply;}
            const { dismiss, showDismissed, tz, ...changes } = request.body ?? {};
            const isValid = Object.entries(changes).every(([name, value]) => Object.hasOwn(SETTING_RULES, name) && SETTING_RULES[name](value));
            const isDismissal = dismiss === undefined || (typeof dismiss === 'string' && dismiss.length <= 200);
            if (!isValid || !isDismissal) {return reply.code(400).send({ error: 'Unknown setting or value' });}

            if (showDismissed === true) {changes.dismissed = absent;}
            if (dismiss) {
                const today = localDay(Date.now(), timeZoneOf(tz));
                const { dismissed } = await learner.settingsFor(playerId);
                const ids = dismissed?.day === today ? dismissed.ids : [];
                changes.dismissed = { day: today, ids: [...new Set([...ids, dismiss])] };
            }
            await learner.changeSettings(playerId, changes);
            return { saved: true };
        });

        // ── Retention. QUIZ-1184 ──
        routes.get('/api/retention', async (request, reply) => {
            const playerId = await requirePlayer(request, reply);
            if (!playerId) {return reply;}
            const learnerState = await learnerOf(request, playerId);
            const inScope = scopeFilter(request.query);
            const items = learnerState.askable.filter(item => isItemInScope(item, inScope));
            const delayedReviews = learnerState.delayedReviews.filter(event => inScope(event));
            const now = Date.now();
            const timeZone = timeZoneOf(request.query.tz);
            const today = localDay(now, timeZone);
            const week = Array.from({ length: UPCOMING_DAYS }, (_, index) => dayAfter(today, index));
            const recalled = recalledItems(delayedReviews);
            const reviewPlaces = learnerState.items.flatMap(item => item.places);

            const groups = new Map();
            for (const event of delayedReviews) {
                const key = `${event.questionerType} ${event.topic}`;
                const group = groups.get(key) ?? { questionerType: event.questionerType, branch: labelOf(event.questionerType), topic: event.topic, answered: 0, correct: 0 };
                groups.set(key, { ...group, answered: group.answered + 1, correct: group.correct + (event.isCorrect ? 1 : 0) });
            }

            const sessions = new Map();
            const unfinished = await unfinishedSession(playerId, 'review', learnerState);
            const reviewAnswers = learnerState.events.filter(candidate => candidate.source === 'review' && candidate.sessionId !== unfinished?.id && inScope(candidate));
            for (const event of reviewAnswers) {
                const session = sessions.get(event.sessionId) ?? { id: event.sessionId, answered: 0, correct: 0 };
                // Set again, so the review that ended last is the last one.
                sessions.delete(event.sessionId);
                sessions.set(event.sessionId, { ...session, at: event.answeredAt, answered: session.answered + 1, correct: session.correct + (event.isCorrect ? 1 : 0) });
            }

            return {
                enough: ENOUGH_REVIEWS,
                sessionLength: await sizeOf(undefined, playerId),
                due: dueItems(items, now).length,
                nextReviewAt: isoOrNull(nextReviewAfter(items, now)),
                unfinished: unfinished ?? absent,
                windows: retentionWindows(delayedReviews, now),
                topics: groups.values().toArray(),
                inReview: items.length,
                recalled: items.filter(item => recalled.has(item.itemId)).length,
                difficult: difficultItems(items).map(item => ({ claim: claimText(item, learnerState.isLocked), misses: item.failures, branch: labelOf(item.questionerType), topic: item.topic })),
                upcoming: reviewsOnDays(items, now, week, time => localDay(time, timeZone)),
                history: sessions.values().toArray().toReversed().slice(0, HISTORY_LIMIT),
                filters: {
                    roles: roleTracks.map(({ id, label }) => ({ id, label })),
                    branches: [...new Set(reviewPlaces.map(place => place.questionerType))].map(questionerType => ({ questionerType, label: labelOf(questionerType) })),
                    topics: topicsOf(reviewPlaces)
                }
            };
        });

        // ── Reports. QUIZ-1178 ──
        routes.post('/api/question-reports', async (request, reply) => {
            const playerId = await requirePlayer(request, reply);
            if (!playerId) {return reply;}
            const { questionerType, questionKey, reason, comment = '' } = request.body ?? {};
            if (typeof comment !== 'string' || !REPORT_REASONS.has(reason)) {return reply.code(400).send({ error: 'Unknown reason' });}
            const entry = entryFor(questionerType, questionKey);
            const events = entry ? [] : await history.eventsFor(playerId);
            const seen = events.find(event => event.questionKey === questionKey && event.questionerType === questionerType);
            const questionText = entry?.question.message() ?? seen?.questionText;
            if (!questionText) {return reply.code(404).send({ error: 'Question not found' });}
            await learner.report(playerId, { questionerType, questionKey, topic: entry?.topic ?? seen?.topic ?? absent, questionText, reason, comment: comment.trim().slice(0, MAX_COMMENT) });
            return { received: true };
        });

        // ── Reset. QUIZ-1193 ──
        routes.post('/api/progress/reset', async (request, reply) => {
            const playerId = await requirePlayer(request, reply);
            if (!playerId) {return reply;}
            if (request.body?.confirm !== true) {return reply.code(400).send({ error: 'The reset was not confirmed' });}
            await resetProgress(playerId);
            return { reset: true };
        });
    });
}

module.exports = { registerLearningRoutes, localDay };
