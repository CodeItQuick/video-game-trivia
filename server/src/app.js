const path = require("node:path");
const crypto = require('node:crypto');

const Fastify = require('fastify');
const FastifyStatic = require('@fastify/static');
const FastifyCors = require('@fastify/cors');

const { SessionStore } = require('./session-store');
const { createResultsRepository } = require('./results-repository');
const { createSessionSnapshots } = require('./session-snapshots');
const { encodeSession, decodeSession } = require('./session-codec');
const { createAnsweredQuestions } = require('./answered-questions');
const { createPlayerTier } = require('./player-tier');
const { createBranchProgress, progressDelta } = require('./branch-progress');
const { createLessonProgress } = require('./lesson-progress');
const { openedStep, storedStep } = require('./lesson-step');
const { createTopicPasses, TOPIC_PASS_MARK } = require('./topic-pass');
const { groupAttempts, quizSummary } = require('./quiz-attempts');
const { checkSchema } = require('./schema-check');
const { createUsers } = require('./users');
const { createAnswerHistory, activeMsOf } = require('./answer-history');
const { createLearnerStore } = require('./learner-store');
const { claimOf } = require('./question-catalog');
const { registerLearningRoutes } = require('./learning-routes');
const { stripeConfig, createCheckoutUrl, createPortalUrl, didCancelSubscriptions, liveSubscriptionOf, verifiedEvent, applyEvent } = require('./stripe');
const {
    questionerForPlayer,
    roleTrackForPlayer,
    isRoleTrackType,
    bankQuestions,
    bankTags,
    reportedTags,
    topTierMmrFor,
    bankCategories,
    MAX_DRAFTED_TAGS,
} = require('./domain/dist/questioners/player-questioner');
const { questionKey } = require('./domain/dist/question-key');
const { createTokenVerifier, resolvePlayer, bearerToken, deleteAuth0User } = require('./auth');
const { masteryMap } = require('./domain/dist/mastery-map');
const { beliefAudit } = require('./domain/dist/belief-audit');
const { trackById, roleTracks } = require('./domain/dist/role-track');
const { allLessons } = require('./domain/dist/lessons/index');
const { buildLessonView, lessonSummaries, lessonCountFor, areaOf, lessonIndex, nextLessonOf, branchTopics, areAllLessonsCompleted } = require('./domain/dist/lessons/lesson-view');
const { bossQuestions, lessonBanks } = require('./domain/dist/lessons/boss-fight');
const { folkloreFor } = require('./domain/dist/folklore');
const { citationsByStem } = require('./domain/dist/generated/practice-citations');
const { branchRating, thresholdFor, doesReachThreshold } = require('./domain/dist/branch-rating');
const { trackRating } = require('./domain/dist/track-rating');
const { isPaidQuestionerType, isPaidArea } = require('./domain/dist/paid-branch');
const { absent } = require('./absent.json');

const fastify = Fastify({
    logger: true
})

// Register the @fastify/cors plugin (dev only, restricted to the local frontend)
const nodeEnvironment = process.env.NODE_ENV ?? '';
const trimmedNodeEnvironment = nodeEnvironment.trim();
const isDevelopment = trimmedNodeEnvironment === 'dev';
if (isDevelopment) {
    fastify.register(FastifyCors, {
        origin: 'http://localhost:5173',
    });
}

// Register the @fastify/static plugin
const publicRoot = path.join(__dirname, '../public');
fastify.register(FastifyStatic, {
    root: publicRoot,
    prefix: '/', // serve the static files from the root URL
});

// Session management
const store = new SessionStore({ logger: fastify.log });
store.startCleanupInterval();

// Finished sessions outlive the in-memory session above, so QUIZ-032 can link
// back to a result after the session expires.
const results = createResultsRepository({ logger: fastify.log });

// QUIZ-099. The session above is a Map in one process, and a serverless host
// serves the next request from another one, so every mutating request writes
// the session here and a process that has never seen it reads it back.
const snapshots = createSessionSnapshots({ logger: fastify.log });

// QUIZ-074. What each player has already been asked, so a second sitting is
// not a rerun of the first. Keyed by a GUID the browser keeps and nothing else.
const answered = createAnsweredQuestions({ logger: fastify.log });

// QUIZ-075. The tier each player reached, so a returning player starts there
// rather than at easy. Keyed the same way, and holding nothing else.
const tiers = createPlayerTier({ logger: fastify.log });

// QUIZ-150. The net MMR a player has earned on each branch. Moved by a delta
// per answer, never recomputed, so a reworded question cannot lower it.
const progress = createBranchProgress({ logger: fastify.log });

// QUIZ-658. Which lessons each player has completed, keyed the same way.
const lessonProgress = createLessonProgress({ logger: fastify.log });
const topicPasses = createTopicPasses({ logger: fastify.log });
// QUIZ-952. The billing state of each account, keyed by the Auth0 subject.
const users = createUsers({ logger: fastify.log });
// QUIZ-1170. Every answer a player gave. The learning loop is calculated from it.
const answerHistory = createAnswerHistory();
// E86 to E88. Practice sessions, the choices of a player, and reported questions.
const learner = createLearnerStore();

// QUIZ-135. Who a request belongs to. Without this, ?player_id= is whatever the
// caller typed, and an account would be addressable by anyone who guessed it.
const tokens = createTokenVerifier();

// QUIZ-142. Says once, loudly, when the database is behind the code. Not
// awaited: the check must never delay or fail a boot, and every repository
// already falls back per call. The one thing missing on 2026-08-31 was anybody
// being told.
checkSchema({ logger: fastify.log });

/**
What the domain calls the one player in a sitting. QUIZ-144.

`Game.add` needs a name and nothing reads this one: the Game Over screen
names nobody, and `results.player_name` is written null. It exists so the
domain keeps its shape without a name being asked for.
*/
const UNNAMED_PLAYER = 'player';

/**
Records the state a later request has to find. Call after every mutation.
*/
async function persist(sessionId, session) {
    const encodedSession = encodeSession(session);
    await snapshots.save(sessionId, encodedSession);
}

/**
The statistics the client reads, and the payload stored for a finished session.
*/
function statisticsPayload(session) {
    const stats = session.game.getStatistics();

    const statistics = {
        totalAttempts: stats.getTotalAttempts(),
        correctAnswers: stats.getCorrectAnswers(),
        incorrectAnswers: stats.getIncorrectAnswers(),
        accuracyRate: stats.getAccuracyRate(),
        totalMmrGained: stats.getTotalMmrGained(),
        // QUIZ-149. What the sitting is worth on a branch: a correct answer adds
        // the question's own MMR and a wrong one subtracts it. Not the player's
        // MMR movement above, which halves a penalty.
        netMmr: stats.getNetMmr(),
        tagPerformance: stats.getTagPerformance(),
        strongestTopics: stats.getStrongestTopics(5),
        weakestTopics: stats.getWeakestTopics(5),
        difficultyBreakdown: stats.getDifficultyBreakdown(),
        categoryBreakdown: stats.getCategoryBreakdown(),
        questionerType: session.questionerType,
        // QUIZ-051. Two fields for every quiz, rather than a pair per quiz that
        // a new Likert quiz can forget to add. A tiered questioner answers ''
        // and null, so the call is safe to make unconditionally.
        personalityType: session.game.getPersonalityType() || undefined,
        personalityScores: session.game.getPersonalityScores() || undefined,
        attempts: stats.getAttempts(),
        // QUIZ-1115. The drafted topics say which quiz a stored sitting was:
        // one topic, the whole branch, or neither.
        draftedTags: session.draftedTags ?? []
    };
    return statistics;
}

/**
Stores the result the first time a session is won. Both /api/end-turn and
/api/answer-question can flip the winner, and a won session keeps answering
requests, so the flag makes the write happen once.
*/
async function recordCompletion(sessionId, session) {
    if (!session.winner || session.recorded) {return;}
    session.recorded = true;
    const completedAt = new Date();
    const completion = {
        sessionId,
        questionerType: session.questionerType,
        // QUIZ-144. Nothing collects a name any more, so nothing is stored.
        // The column and its existing rows stay: they are history.
        playerName: absent,
        // QUIZ-110. The id was already in hand and was not written, so two
        // sittings by the same person were two unrelated rows.
        playerId: session.playerId ?? absent,
        completedAt: completedAt.toISOString(),
        statistics: statisticsPayload(session)
    };
    await results.save(completion);
    await recordTopicPass(session);
}

/**
QUIZ-890. A sitting drafted to exactly one topic passes it at TOPIC_PASS_MARK
correct. A sitting drafted to two topics passes neither, and a sitting with
no player has no one to record it for.
*/
async function recordTopicPass(session) {
    if (!session.playerId) {return;}
    const drafted = session.draftedTags ?? [];
    const isOneTopic = drafted.length === 1;
    if (!isOneTopic) {return;}
    const statistics = session.game.getStatistics();
    const correctAnswers = statistics.getCorrectAnswers();
    const isBelowPassMark = correctAnswers < TOPIC_PASS_MARK;
    if (isBelowPassMark) {return;}
    await topicPasses.markPassed(session.playerId, session.questionerType, drafted[0]);
}

function generateSessionId() {
    const sessionId = crypto.randomUUID();
    return sessionId;
}

/**
Remembers the tier this sitting has reached. QUIZ-075.

Written after every answer rather than at the end, because a sitting a
player abandons is still a sitting they learned from, and because nothing
marks the end of one for a player who simply closes the tab.
*/
const TIERS = new Set(['easy', 'medium', 'hard', 'extreme']);

/**
The quiz the question on the table belongs to. QUIZ-133.

A sitting normally draws from one bank and `session.questionerType` names it.
The role-track sitting draws from thirteen, so filing its answers under
`backend-developer` would credit none of the branches the player just played,
and a second sitting would repeat the same ten questions.

Every recorder routes through here, so a new sitting that crosses banks is
recorded correctly everywhere rather than in whichever place was patched.
*/
function sourceTypeFor(session) {
    const sourceType = session.game.getCurrentQuestionerType() ?? session.questionerType;
    return sourceType;
}

async function recordTier(session) {
    if (!session.playerId) {return;}

    // A survey answers its current dimension here, which is not a tier and
    // nothing reads: only a tiered questioner can resume.
    const tier = session.game.getCurrentCategory();
    if (!TIERS.has(tier)) {return;}

    // QUIZ-154. The sitting's own type, not `sourceTypeFor`. A tier is a
    // property of the climb, and the role test holds one climb across thirteen
    // banks. Filing it under the branch the last question came from wrote rows
    // under `databases` that the read at `/api/` looks for under
    // `backend-developer`, so the role test never resumed and a branch's own
    // tier was overwritten by a number from a different quiz.
    //
    // Which questions were seen and what they were worth still key on the
    // branch, through `sourceTypeFor`. QUIZ-133 is unchanged.
    await tiers.record(session.playerId, session.questionerType, tier);
}

/**
Remembers how the question on the table went. QUIZ-079: a wrong answer comes
back in a later sitting, and answering it right takes it out of the queue.
*/
async function recordOutcome(session, correct) {
    if (!session.playerId) {return;}

    const question = session.game.getCurrentQuestion();
    if (!question) {return;}

    const branch = sourceTypeFor(session);
    const key = questionKey(question);
    const previous = await answered.markAnswer(
        session.playerId, branch, key, correct
    );

    // QUIZ-150. A question counts once on a branch, by its latest outcome, so
    // the delta is what it contributes now less what it contributed before.
    // Answering right something previously wrong is worth twice the question's
    // MMR, and answering the same way twice is worth nothing.
    const questionMmr = question.mmr();
    const deltaInput = { correct, previous, questionMmr };
    const delta = progressDelta(deltaInput);
    const earned = await progress.add(session.playerId, branch, delta);

    // QUIZ-152. Completion is permanent, so it is stamped the first time the
    // threshold is reached and never cleared. Progress is live and may fall
    // afterwards; the branch stays finished.
    const topTierMmr = topTierMmrFor(branch);
    const threshold = thresholdFor(topTierMmr);
    const isThresholdReached = doesReachThreshold(earned, threshold);
    if (isThresholdReached) {
        await progress.markComplete(session.playerId, branch);
    }
}

/**
Remembers the question on the table, so this player is not asked it again.
*/
async function recordAnswered(session) {
    if (!session.playerId || session.winner) {return;}

    const question = session.game.getCurrentQuestion();
    if (!question) {return;}

    const sourceType = sourceTypeFor(session);
    const key = questionKey(question);
    await answered.record(session.playerId, sourceType, key);
}

// QUIZ-1170. A survey has no right answer, so its answers are not kept.
const SURVEY_TYPES = new Set(['mbti', 'work-style', 'leadership']);

/**
QUIZ-1244. Remembers that the player saw the question on the table, so a
question with no answer counts as abandoned. A write that fails is logged and
the quiz goes on.
*/
async function recordDisplay(sessionId, session) {
    const question = session.game.getCurrentQuestion();
    const questionerType = sourceTypeFor(session);
    if (!question || !session.playerId || session.winner || SURVEY_TYPES.has(questionerType)) {return;}
    try {
        await answerHistory.display(session.playerId, { sessionId, questionerType, questionKey: questionKey(question) });
    } catch (error) {
        fastify.log.error(`[history] the display was not kept: ${error.message}`);
    }
}

/**
QUIZ-1170. Keeps the answer just given, with the texts the player saw. A write
that fails is logged and the quiz goes on.
*/
async function recordHistory(sessionId, session, { answerIndex, isCorrect, activeMs }) {
    const question = session.game.getCurrentQuestion();
    const questionerType = sourceTypeFor(session);
    if (!question || !session.playerId || SURVEY_TYPES.has(questionerType)) {return;}

    const { questionText, answers, correctAnswerIndex, setup } = session.game.getLastQuestionDetails();
    // An index with no answer behind it is a bad request, not a wrong answer.
    if (answers[answerIndex] === undefined) {return;}
    const event = {
        sessionId,
        questionerType,
        questionKey: questionKey(question),
        claimId: claimOf(question),
        topic: reportedTags(questionerType, question)[0] ?? absent,
        questionText,
        setup,
        chosenAnswer: answers[answerIndex],
        correctAnswer: answers[correctAnswerIndex] ?? '',
        isCorrect,
        source: 'quiz',
        answerOrder: answers,
        activeMs
    };
    try {
        await answerHistory.record(session.playerId, event);
    } catch (error) {
        fastify.log.error(`[history] the answer was not kept: ${error.message}`);
    }
}

async function requireSession(request, reply) {
    const sessionId = request.query?.session_id;
    if (!sessionId) {
        reply.code(400);
        reply.send({ error: 'session_id is required' });
        return;
    }

    let session = store.get(sessionId);
    if (!session) {
        const snapshot = await snapshots.load(sessionId);
        // decodeSession answers null when the bank moved under the snapshot,
        // which reads as a session that is gone rather than a broken one.
        session = snapshot ? decodeSession(snapshot) : undefined;
        if (session) {store.put(sessionId, session);}
    }

    if (!session) {
        reply.code(404);
        reply.send({ error: 'Session not found' });
        return;
    }
    return session;
}

/**
The verified account of a request, or undefined. A GUID is not an account.
*/
function accountOf(request, identity) {
    const isVerified = tokens.configured && Boolean(bearerToken(request)) && !identity.refused;
    return isVerified ? identity.playerId : undefined;
}

/**
QUIZ-953. True when the account of the request has a subscription that opens
the paid branches. False with no account.
*/
async function isSubscribed(request, identity) {
    const account = accountOf(request, identity);
    const subscribed = account ? await users.isEntitled(account) : false;
    return subscribed;
}

/**
QUIZ-953. True when paid content must be refused. A deployment with no Stripe
keys locks nothing.
*/
async function isLocked(request, identity, isPaid) {
    if (!isPaid || !stripeConfig()) {return false;}
    const subscribed = await isSubscribed(request, identity);
    return !subscribed;
}

const sendSubscriptionRequired = reply => {
    reply.code(402);
    reply.send({ error: 'A subscription is required', subscriptionRequired: true });
};

// QUIZ-108. Hiding the card is not enough: a saved URL carries the type. The
// list is here as well as in the frontend registry, because this is the side a
// player cannot edit.
const HIDDEN_QUESTIONER_TYPES = new Set(['mbti']);

fastify.get('/api/', async function (request, reply) {
    const sessionId = generateSessionId();
    const questionerType = request.query?.questioner_type || 'developer';
    if (HIDDEN_QUESTIONER_TYPES.has(questionerType)) {
        reply.code(404);
        reply.send({ error: 'Quiz not available' });
        return;
    }

    // A player who sends no id is a stranger every time, which is what losing
    // the GUID has to look like: a fresh start, not an error. QUIZ-135: a
    // verified token overrides the query param, and a bad one is refused.
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401);
        reply.send({ error: 'Invalid token' });
        return;
    }
    // QUIZ-953. A later branch needs a subscription.
    const isPaid = isPaidQuestionerType(roleTracks, questionerType);
    if (await isLocked(request, identity, isPaid)) {
        sendSubscriptionRequired(reply);
        return;
    }
    const playerId = identity.playerId;
    const alreadyAnswered = playerId
        ? await answered.keysFor(playerId, questionerType)
        : new Set();

    // QUIZ-079. The questions this player got wrong come back, ahead of the
    // unseen ones in their tier and capped so they cannot fill a sitting.
    const gotWrong = playerId
        ? await answered.wrongKeysFor(playerId, questionerType)
        : new Set();

    // QUIZ-078. Up to two topics, and anything past the second is dropped
    // rather than refused: extra tags come from a URL, not from the picker.
    const tagsParameter = request.query?.tags ?? '';
    const tagsText = String(tagsParameter);
    const rawTags = tagsText.split(',');
    const trimmedTags = rawTags.map(tag => {
        const trimmedTag = tag.trim();
        return trimmedTag;
    });
    const nonEmptyTags = trimmedTags.filter(Boolean);
    const drafted = nonEmptyTags.slice(0, MAX_DRAFTED_TAGS);

    // QUIZ-133. A role sitting crosses thirteen banks, so what the player has
    // seen is thirteen sets and not one. The keys read above are for the
    // sitting's own type, which nothing is ever recorded against.
    const roleTest = isRoleTrackType(questionerType);
    let { questioner, remaining, exhausted } = roleTest
        ? await roleTrackForPlayer(questionerType, playerId, answered)
        : questionerForPlayer(questionerType, alreadyAnswered, gotWrong, drafted);

    // QUIZ-155. A spent branch recycles rather than refusing. Completion needs
    // roughly half the bank answered correctly, so a player under that line met
    // every question, stalled below the threshold and was left with a button
    // that would not start.
    //
    // Recycling grants nothing on its own: a question contributes once, by its
    // latest outcome, so meeting it again can only flip a sign. A drafted
    // selection is not a spent bank and still asks the player to pick again.
    //
    // QUIZ-163 re-asked this once a drafted topic became a category of twenty
    // rather than a tag on one question, and confirmed it. QUIZ-158 shows a
    // category that cannot fill a sitting as unpickable with its count, so the
    // refusal now happens before the pick rather than after it, and a player
    // who has spent every category recycles the whole bank by picking nothing.
    //
    // QUIZ-890. A sitting on one topic recycles that topic. A topic is passed
    // only in a sitting on it alone, so a refusal here would leave it unpassable.
    const recycled = exhausted && !roleTest && drafted.length <= 1;
    if (recycled) {
        const noneAnswered = new Set();
        ({ questioner, remaining, exhausted } =
            questionerForPlayer(questionerType, noneAnswered, gotWrong, drafted));
    }

    // QUIZ-153. This is where the two formats part. A branch sitting draws the
    // planned mix of tiers (QUIZ-1350); the role test climbs, and its thirteen branch questioners
    // must keep climbing because RoleTrackQuestioner drives them through
    // resumeAt, which a random draw ignores.
    const canDrawMix = typeof questioner.drawPlannedMix === 'function';
    const isMixDrawn = !roleTest && canDrawMix;
    if (isMixDrawn) {
        questioner.drawPlannedMix();
    }

    // QUIZ-075. A player with no stored tier, and a quiz with no tiers at all,
    // both start where they always did.
    const reachedTier = playerId ? await tiers.tierFor(playerId, questionerType) : undefined;
    const canResume = typeof questioner.resumeAt === 'function';
    const isResumed = reachedTier && canResume;
    if (isResumed) {questioner.resumeAt(reachedTier);}

    if (exhausted) {
        const refusal = {
            gameInstanceMade: false,
            // A drafted selection that cannot fill a sitting is not an
            // exhausted bank: the player picks again rather than gives up.
            bankExhausted: drafted.length === 0,
            tooFewQuestions: drafted.length > 0,
            draftedTags: drafted,
            questionsRemaining: remaining ?? absent,
            questionerType
        };
        reply.send(refusal);
        return;
    }

    const session = store.create(sessionId, questionerType, questioner);
    session.playerId = playerId;
    // QUIZ-890. A sitting drafted to one topic can pass that topic.
    session.draftedTags = drafted;
    // QUIZ-144. The sitting used to be started in two calls, the second one
    // carrying the name the player typed. With no name to carry it carried
    // nothing, so it is gone and the player is added here. That also closes
    // QUIZ-099's race: the session can no longer expire between the two.
    session.game.add(UNNAMED_PLAYER);
    await persist(sessionId, session);
    const questionsRemaining = remaining ?? absent;
    reply.send({
        gameInstanceMade: true,
        sessionId,
        questionerType,
        questionsRemaining,
        draftedTags: drafted,
        // QUIZ-155. The bank was spent and has come round again, so the player
        // is told rather than left to wonder why they are meeting repeats.
        recycled
    })
})

/**
Moves a browser's history onto the account that just logged in. QUIZ-136.

A visitor sits the role test, likes the score, and registers. Under QUIZ-135
they become a new player id at that moment, so without this the sitting they
just finished belongs to the GUID and the account starts empty. That is the
worst possible moment to lose it.

The account is the verified token and nothing else. The GUID is taken from
the request, because only that browser knows it.

There is no record of which GUIDs have been claimed, and none is needed: the
rows move, so a second claim of the same GUID finds nothing left to move.
A player who keeps playing logged out on the same browser and claims again
later moves the new rows, which is what they would want.
*/
fastify.post('/api/claim', async function (request, reply) {
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401);
        reply.send({ error: 'Invalid token' });
        return;
    }

    // Only a logged-in caller can claim, and only onto themselves. Without the
    // token this would be an endpoint for moving any history onto any id.
    const hasBearerToken = tokens.configured && bearerToken(request);
    if (!hasBearerToken) {
        reply.code(401);
        reply.send({ error: 'An account is required to claim a history' });
        return;
    }

    const account = identity.playerId;
    const browser = request.body?.playerId ?? request.query?.player_id;
    // An id with a bar is an account, and only its own token can move it.
    if (browser !== account && String(browser).includes('|')) {
        reply.code(400);
        reply.send({ error: 'Only the history of a browser can be claimed' });
        return;
    }
    const isSameAccount = browser === account;
    if (!browser || isSameAccount) {
        reply.send({ claimed: false });
        return;
    }

    // QUIZ-1131. Counted before the move: the lessons the account does not
    // hold yet, and every finished sitting of the browser.
    const lessonIds = allLessons.map(lesson => lesson.id);
    const [browserLessons, accountLessons, browserSittings] = await Promise.all([
        lessonProgress.statusesFor(browser, lessonIds),
        lessonProgress.statusesFor(account, lessonIds),
        results.findAll({ playerId: browser, limit: ATTEMPTS_READ_LIMIT, offset: 0 }),
    ]);
    const movedLessons = lessonIds.filter(id => browserLessons[id] === 'completed' && accountLessons[id] !== 'completed');

    const reassignments = [
        answered.reassign(browser, account),
        tiers.reassign(browser, account),
        // QUIZ-150. Progress is the player's, so it follows them onto the
        // account with everything else they earned anonymously.
        progress.reassign(browser, account),
        results.reassign(browser, account),
        // QUIZ-661. The lessons a guest read follow them onto the account.
        lessonProgress.reassign(browser, account),
        // QUIZ-890. So do the topics they passed.
        topicPasses.reassign(browser, account),
        // QUIZ-1170. These two throw when they fail, so the browser claims again.
        answerHistory.reassign(browser, account),
        learner.reassign(browser, account),
    ];
    await Promise.all(reassignments);

    reply.send({ claimed: true, lessons: movedLessons.length, quizzes: browserSittings.length });
});

/**
QUIZ-956. Cancels the subscription of an account, then forgets its billing
row. True when nothing is left billing. False keeps the row, so the customer
can still be cancelled. A database that fails also answers false.
With billing off nothing can be cancelled, so the deletion goes on as it did
before billing, and a failed forget is only logged (QUIZ-997).
*/
async function didEndBilling(account) {
    const config = stripeConfig();
    if (!config) {
        try {
            await users.forget(account);
        } catch (error) {
            fastify.log.error(`[billing] forget failed: ${error.message}`);
        }
        return true;
    }
    try {
        const customerId = await users.customerToCancel(account);
        const isCancelled = customerId ? await didCancelSubscriptions(config, customerId) : true;
        if (isCancelled) {await users.forget(account);}
        return isCancelled;
    } catch {
        return false;
    }
}

/**
Deletes an account and everything keyed to it. QUIZ-138.

An account that cannot be deleted is a one-way door, and QUIZ-131 promises a
name is kept "until the user is wiped", which nothing could do before this.

The local rows go first. If the Auth0 delete fails the player has still lost
their history, which is what they asked for; the other order would leave the
rows behind with no way to log in and ask again.
*/
/**
QUIZ-1170. Deletes the answers and the learning choices of an account. These
two stores throw. A failure is logged and holds nothing back, as in the other
stores. QUIZ-997.
*/
async function forgetLearning(account) {
    const outcomes = await Promise.allSettled([answerHistory.forget(account), learner.forget(account)]);
    const failures = outcomes.filter(outcome => outcome.status === 'rejected');
    for (const failure of failures) {fastify.log.error(`[history] forget failed: ${failure.reason.message}`);}
}

fastify.delete('/api/me', async function (request, reply) {
    const identity = await resolvePlayer(request, tokens);
    const isAccountMissing = identity.refused || !tokens.configured || !bearerToken(request) || !identity.playerId;
    if (isAccountMissing) {
        reply.code(401);
        reply.send({ error: 'An account is required' });
        return;
    }

    const account = identity.playerId;

    // QUIZ-956 and QUIZ-957. A deleted account must stop paying, so billing
    // ends first. When it does not, nothing is deleted: the player keeps the
    // login that is the only way to cancel the subscription.
    const billingEnded = await didEndBilling(account);
    if (!billingEnded) {
        reply.code(502);
        reply.send({ error: 'The subscription could not be cancelled', deleted: false });
        return;
    }

    const deletions = [
        answered.forget(account),
        progress.forget(account),
        tiers.forget(account),
        results.forgetPlayer(account),
        lessonProgress.forget(account),
        topicPasses.forget(account),
        forgetLearning(account),
    ];
    await Promise.all(deletions);

    // False when no management application is configured. The player is told,
    // rather than being left to believe an email can be reused when it cannot.
    const auth0Deleted = await deleteAuth0User(account);

    reply.send({ deleted: true, auth0Deleted, billingEnded });
});

/**
The topics a player can draft from, with how many questions each still holds
for them. QUIZ-158: the count is what this player can be asked, so the picker
can refuse a topic that cannot fill a sitting instead of offering it and
letting the start endpoint answer `tooFewQuestions`.
*/
fastify.get('/api/tags', async function (request, reply) {
    const questionerType = request.query?.questioner_type || 'developer';
    if (HIDDEN_QUESTIONER_TYPES.has(questionerType)) {
        reply.code(404);
        reply.send({ error: 'Quiz not available' });
        return;
    }

    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401);
        reply.send({ error: 'Invalid token' });
        return;
    }
    const alreadyAnswered = identity.playerId
        ? await answered.keysFor(identity.playerId, questionerType)
        : new Set();

    const bank = bankTags(questionerType, alreadyAnswered);
    const draftableTags = {
        questionerType,
        maxTags: MAX_DRAFTED_TAGS,
        questionsNeeded: bank?.questionsNeeded ?? 0,
        tags: bank?.tags ?? [],
    };
    reply.send(draftableTags);
})

/**
A role, its branches, and how far this player got on each. QUIZ-118, QUIZ-119.

The graph lives in the domain rather than in the component that draws it, so
a branch naming a questioner type nothing dispatches fails a domain test
instead of quietly playing the developer bank.

The rating is read, not computed: the quiz is already adaptive, and
`player_tier` already holds where each sitting landed. One batch read covers
every branch.
*/
/**
QUIZ-1121. A topic is complete when all its lessons are complete and its quiz
is passed (QUIZ-890, at TOPIC_PASS_MARK).
*/
const isTopicComplete = topic => topic.passed && topic.lessonsCompleted === topic.lessonCount;

/**
QUIZ-1121. A branch is complete when every lesson and every topic of it is
complete and its whole-branch quiz has an attempt, whatever the score. This
replaces the MMR threshold of QUIZ-891 as the rule: the MMR still drives the
adaptive quiz and the role score, and no longer decides completion.
*/
const isBranchComplete = (area, topics, branchQuiz, lessonStatuses) => {
    const areLessonsCompleted = areAllLessonsCompleted(allLessons, area, lessonStatuses);
    const areTopicsCompleted = topics.every(topic => isTopicComplete(topic));
    const isBranchQuizTaken = branchQuiz !== absent;
    return areLessonsCompleted && areTopicsCompleted && isBranchQuizTaken;
};

/**
QUIZ-1120. The first lesson of an area not yet completed: the lessons of each
topic in reading order, then any lesson no topic holds. Null when all are done.
*/
const firstUncompletedLesson = (topics, area, lessonStatuses) => {
    const groupedIds = topics.flatMap(topic => topic.lessonIds);
    const grouped = new Set(groupedIds);
    const ungroupedLessons = allLessons.filter(lesson => lesson.area === area && !grouped.has(lesson.id));
    const ungroupedIds = ungroupedLessons.map(lesson => lesson.id);
    const orderedIds = [...groupedIds, ...ungroupedIds];
    const nextId = orderedIds.find(id => lessonStatuses[id] !== 'completed');
    if (!nextId) {return absent;}
    const lesson = allLessons.find(candidate => candidate.id === nextId);
    const topic = topics.find(candidate => candidate.lessonIds.includes(nextId));
    const next = { id: nextId, title: lesson.title, topic: topic?.title ?? absent };
    return next;
};

/**
QUIZ-1115. How many finished sittings one track read takes in. A player who
sat more keeps every pass and lesson, and only the oldest attempts drop from
the lists.
*/
const ATTEMPTS_READ_LIMIT = 1000;

// QUIZ-1119. The title of each lesson, for the lesson bars of the track card.
const lessonTitles = new Map(allLessons.map(lesson => [lesson.id, lesson.title]));

/**
The whole of a track for one player: what `/api/track` sends, and what the
dashboard recommends from. QUIZ-1187.
*/
async function trackView(track, request, identity) {
    const playerId = identity.playerId;
    const questionerTypes = track.branches.map(branch => branch.questionerType);
    const built = questionerTypes.filter(Boolean);
    // QUIZ-662. Every lesson on the track, read in one go as the tiers are.
    const branchAreas = track.branches.map(branch => {
        const area = areaOf(branch.id);
        return area;
    });
    const trackAreas = new Set(branchAreas);
    const trackLessons = allLessons.filter(lesson => {
        const isOnTrack = trackAreas.has(lesson.area);
        return isOnTrack;
    });
    const trackLessonIds = trackLessons.map(lesson => lesson.id);
    const playerReads = playerId
        ? [
            tiers.tiersFor(playerId, built),
            // QUIZ-123. player_tier already holds one row per player per quiz, so
            // grouping it is the cohort. No player leaves the store with it.
            // QUIZ-128. The tier says where a player stalled, not how convincingly.
            // answered_questions has held the outcome per question since migration
            // 006, so this needed no change to the results table.
            answered.accuracyFor(playerId, built),
            // QUIZ-150. One read for thirteen branches, as the tiers are read.
            progress.progressesFor(playerId, built),
            lessonProgress.statusesFor(playerId, trackLessonIds),
            // QUIZ-890. The topics this player passed, for every branch at once.
            topicPasses.passedFor(playerId, built),
            // QUIZ-1115. Every finished sitting of this player, newest first.
            results.findAll({ playerId, limit: ATTEMPTS_READ_LIMIT, offset: 0 }),
            // QUIZ-1132. When each lesson was completed, for the activity list.
            lessonProgress.completionTimesFor(playerId, trackLessonIds)
        ]
        : [{}, {}, {}, {}, {}, [], {}];
    const [, accuracy, earned, lessonStatuses, passes, sittings, completionTimes] = await Promise.all(playerReads);
    const attempts = groupAttempts(sittings, isRoleTrackType);
    // QUIZ-953. The page shows a lock on a paid branch, and the server refuses it.
    const isBillingEnabled = Boolean(stripeConfig());
    const billingAccount = isBillingEnabled ? accountOf(request, identity) : absent;
    // QUIZ-970. A past-due account is locked, and the page offers it the portal.
    const { subscribed, paymentDue } = billingAccount
        ? await users.billingStatusOf(billingAccount)
        : { subscribed: false, paymentDue: false };

    const branches = track.branches.map(branch => {
        const area = areaOf(branch.id);
        const isBuilt = branch.questionerType !== null;
        // QUIZ-540. Lets the track page offer a Lessons link only where one exists.
        const lessonCount = lessonCountFor(allLessons, area);
        // QUIZ-662. How many of those lessons this player has completed.
        const completedLessons = allLessons.filter(lesson => lesson.area === area && lessonStatuses[lesson.id] === 'completed');
        // QUIZ-889. Each topic in reading order, so the track and the chapter
        // say how far into each one the player is.
        const categories = branch.questionerType ? bankCategories(branch.questionerType) ?? [] : [];
        const readingOrderTopics = branchTopics(allLessons, area, categories);
        const passedTopics = passes[branch.questionerType] ?? [];
        const topicAttempts = attempts.topics[branch.questionerType] ?? {};
        const topics = readingOrderTopics.map(topic => {
            const completedLessonIds = topic.lessonIds.filter(id => lessonStatuses[id] === 'completed');
            const isPassed = passedTopics.includes(topic.title);
            // QUIZ-1115. A topic quiz is taken by any attempt, whatever its
            // score. A pass stored before attempts were kept counts as taken.
            const quiz = quizSummary(topicAttempts[topic.title]);
            return {
                title: topic.title,
                lessonCount: topic.lessonIds.length,
                lessonsCompleted: completedLessonIds.length,
                passed: isPassed,
                taken: isPassed || quiz !== absent,
                quiz,
                // QUIZ-1119. One entry a lesson, in reading order, for one bar each.
                lessons: topic.lessonIds.map(id => ({ id, title: lessonTitles.get(id), completed: lessonStatuses[id] === 'completed', completedAt: completionTimes[id] ?? absent }))
            };
        });
        // QUIZ-1118. The whole-branch quiz, apart from the topic quizzes.
        const branchQuiz = quizSummary(attempts.branches[branch.questionerType]);
        // QUIZ-1120. The first lesson of the branch not yet completed, in reading order.
        const nextLesson = firstUncompletedLesson(readingOrderTopics, area, lessonStatuses);
        // An unbuilt branch has nothing to rate, which is not the same as a
        // player who has not sat one that exists.
        // QUIZ-151. The rung is where the player's progress falls between zero
        // and the branch threshold, not the tier they stalled at.
        // QUIZ-150. What the player has earned here, and whether the branch has
        // ever been finished. Null on a branch with no bank, which is not the
        // same as a branch nobody has started.
        let rating = absent;
        let branchProgress = absent;
        if (isBuilt) {
            const earnedProgress = earned[branch.questionerType]?.progress ?? 0;
            const topTierMmr = topTierMmrFor(branch.questionerType);
            const threshold = thresholdFor(topTierMmr);
            // Started is whether the player was ever asked a question here.
            // It is not progress being zero: a player who answered badly
            // sits at the floor, which is not the same as never trying.
            const answeredCount = accuracy[branch.questionerType]?.answered ?? 0;
            const isStarted = answeredCount > 0;
            rating = branchRating(earnedProgress, threshold, isStarted);
            const isComplete = isBranchComplete(area, topics, branchQuiz, lessonStatuses);
            branchProgress = { progress: earnedProgress, complete: isComplete };
        }
        return {
            id: branch.id,
            label: branch.label,
            questionerType: branch.questionerType,
            dependsOn: branch.dependsOn,
            built: isBuilt,
            lessonCount,
            lessonsCompleted: completedLessons.length,
            topics,
            branchQuiz,
            nextLesson,
            rating,
            progress: branchProgress,
            locked: isBillingEnabled && !subscribed && isPaidArea(roleTracks, area)
        };
    });

    // QUIZ-152. Summed progress over summed thresholds, so the role score
    // reports what the branch numbers actually hold rather than the mean of
    // four rungs. The threshold comes from the bank rather than from the
    // rating: an unstarted branch rates as UNPLAYED, whose threshold is
    // zero, and taking that would leave it out of the denominator and
    // flatter the score.
    const branchScores = branches.map(branch => {
        if (branch.questionerType === null) {
            return absent;
        }
        const topTierMmr = topTierMmrFor(branch.questionerType);
        const threshold = thresholdFor(topTierMmr);
        return {
            progress: branch.progress?.progress ?? 0,
            threshold,
            complete: branch.progress?.complete ?? false
        };
    });
    const rating = trackRating(branchScores);

    // QUIZ-122. The coverage travels with the score, so it cannot be read as
    // mastery of branches nobody sat.
    return {
        id: track.id,
        label: track.label,
        rating,
        branches,
        // QUIZ-1125. The role-wide test of this track, apart from every branch quiz.
        roleTest: quizSummary(attempts.roles[track.id]),
        billing: { enabled: isBillingEnabled, subscribed, paymentDue }
    };
}

fastify.get('/api/track', async function (request, reply) {
    const trackId = request.query?.track || 'backend-developer';
    const track = trackById(trackId);
    if (!track) {
        reply.code(404);
        reply.send({ error: 'Track not available' });
        return;
    }

    // QUIZ-135. The same rule as /api/: a verified token names the player, a
    // bad one is refused, and no token keeps the GUID.
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401);
        reply.send({ error: 'Invalid token' });
        return;
    }
    reply.send(await trackView(track, request, identity));
})
/**
QUIZ-994. The role tracks with the one the player came from first, so a
branch that two tracks share links back to that one. An id that names no
track leaves the order as it is.
*/
function tracksPreferring(trackId) {
    const preferred = roleTracks.filter(track => track.id === trackId);
    const others = roleTracks.filter(track => track.id !== trackId);
    return [...preferred, ...others];
}

/**
The role track with a branch in `area`, or undefined. QUIZ-994: the track
named by `trackId` wins when it holds the area.
*/
function trackOfArea(area, trackId) {
    const track = tracksPreferring(trackId).find(candidate => {
        const hasArea = candidate.branches.some(branch => {
            const isInArea = areaOf(branch.id) === area;
            return isInArea;
        });
        return hasArea;
    });
    return track;
}

/**
QUIZ-540. The lessons of one area, and the branch and track they belong to.
An unknown area gives an empty list and nulls.
*/
fastify.get('/api/lessons', async function (request, reply) {
    const areaParameter = request.query.area ?? '';
    const area = String(areaParameter);
    const track = trackOfArea(area, request.query.track);
    const branch = track?.branches.find(candidate => {
        const isInArea = areaOf(candidate.id) === area;
        return isInArea;
    });
    // QUIZ-658. The same identity rule as /api/track, so a list says what this
    // player completed. No id means a stranger, who has completed nothing.
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401);
        reply.send({ error: 'Invalid token' });
        return;
    }
    const summaries = lessonSummaries(allLessons, area, citationsByStem);
    const summaryIds = summaries.map(summary => summary.id);
    const statuses = identity.playerId
        ? await lessonProgress.statusesFor(identity.playerId, summaryIds)
        : {};
    // QUIZ-1186. The step where this player left each lesson, on any device.
    const steps = identity.playerId ? await lessonProgress.stepsFor(identity.playerId, summaryIds) : {};
    const lessonOf = new Map(allLessons.map(lesson => [lesson.id, lesson]));
    const lessons = summaries.map(summary => ({ ...summary, group: summary.group ?? absent, status: statuses[summary.id] ?? absent, step: openedStep(lessonOf.get(summary.id), steps[summary.id]) ?? absent }));
    const areaLessons = {
        lessons,
        branchId: branch?.id ?? absent,
        trackId: track?.id ?? absent
    };
    reply.send(areaLessons);
})
/**
QUIZ-492. The folklore claims of one AI area, from the ledger. No question text.
*/
fastify.get('/api/folklore', async function (request, reply) {
    const areaParameter = request.query.area ?? '';
    const area = String(areaParameter);
    const track = trackOfArea(area, request.query.track);
    const folklore = { claims: folkloreFor(area), trackId: track?.id ?? absent };
    reply.send(folklore);
})
/**
QUIZ-541. The lessons for each claim id. It names no player, so it needs no token.
*/
fastify.get('/api/lesson-index', async function (request, reply) {
    const claimLessons = lessonIndex(allLessons);
    reply.send(claimLessons);
})
/**
QUIZ-539. A lesson with its claims, grades and sources, and how many
questions the claims key.
*/
fastify.get('/api/lessons/:id', async function (request, reply) {
    const lesson = allLessons.find(candidate => candidate.id === request.params.id);
    if (!lesson) {
        reply.code(404);
        reply.send({ error: 'Lesson not available' });
        return;
    }
    // QUIZ-953. The lessons of a later branch need a subscription. QUIZ-975:
    // only those read the token, so a stale one cannot fail a free lesson.
    const isPaid = isPaidArea(roleTracks, lesson.area);
    if (isPaid && stripeConfig()) {
        const identity = await resolvePlayer(request, tokens);
        if (identity.refused) {
            reply.code(401);
            reply.send({ error: 'Invalid token' });
            return;
        }
        if (await isLocked(request, identity, isPaid)) {
            sendSubscriptionRequired(reply);
            return;
        }
    }
    // QUIZ-600, QUIZ-1419. A lesson with a boss fight, or with claims to prove, carries its bank questions.
    const areaBank = lessonBanks[lesson.area] ?? [];
    const bossFight = lesson.bossFight || lesson.prove
        ? { questions: bossQuestions(lesson, citationsByStem, areaBank) }
        : {};
    // QUIZ-657, QUIZ-676. The next lesson in the reading order, or null for the last.
    const nextLesson = nextLessonOf(allLessons, lesson) ?? absent;
    const view = buildLessonView(lesson, citationsByStem, tracksPreferring(request.query.track));
    // QUIZ-1133. When this player completed the lesson, or null. A refused
    // token answers null, as for a guest who never read it.
    const reader = await resolvePlayer(request, tokens);
    const [completionTimes, openedSteps] = reader.playerId && !reader.refused
        ? await Promise.all([lessonProgress.completionTimesFor(reader.playerId, [lesson.id]), lessonProgress.stepsFor(reader.playerId, [lesson.id])])
        : [{}, {}];
    const completedAt = completionTimes[lesson.id] ?? absent;
    // QUIZ-1186. Where a link with no step opens. A completed lesson opens at its start.
    const step = completedAt ? absent : openedStep(lesson, openedSteps[lesson.id]) ?? absent;
    const lessonPage = { ...view, branchId: view.branchId ?? absent, branchLabel: view.branchLabel ?? absent, trackId: view.trackId ?? absent, ...bossFight, nextLesson, completedAt, step };
    reply.send(lessonPage);
})
const MAX_STEP = 100;

/**
QUIZ-658, QUIZ-660. Records that a player opened a step page of a lesson,
and with `completed` that it was the last one. The flag is trusted: it
changes only this player's own list.
*/
fastify.post('/api/lessons/:id/progress', async function (request, reply) {
    const lesson = allLessons.find(candidate => candidate.id === request.params.id);
    if (!lesson) {
        reply.code(404);
        reply.send({ error: 'Lesson not available' });
        return;
    }
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401);
        reply.send({ error: 'Invalid token' });
        return;
    }
    // QUIZ-1186. The step to continue at. One that is not a step reads as none.
    const requestedStep = request.body?.step;
    const step = Number.isSafeInteger(requestedStep) && requestedStep >= 1 && requestedStep <= MAX_STEP ? requestedStep : absent;
    const kept = storedStep(lesson, step);
    if (identity.playerId) {
        await (request.body?.completed === true
            ? lessonProgress.markCompleted(identity.playerId, lesson.id, kept)
            : lessonProgress.markStarted(identity.playerId, lesson.id, kept));
    }
    const isRecorded = Boolean(identity.playerId);
    reply.send({ recorded: isRecorded });
})
fastify.get('/api/end-turn', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) {return;}

    session.winner = session.game.currentPlayerWon();
    await recordCompletion(request.query.session_id, session);

    if (!session.winner) {
        console.log('rotated')
        session.game.rotatePlayer();
    }

    const currentPlayer = session.game.currentPlayer();
    await persist(request.query.session_id, session);

    const turn = {
        currentPlayer: currentPlayer?.name,
        correctAnswer: session.correctAnswer,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000
    };
    reply.send(turn)
})
fastify.get('/api/ask-question', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) {return;}

    let question = { category: '', question: '', tags: [], setup: '' };
    if (!session.winner) {
        const [askCategory, askQuestion] = session.game.askQuestion();
        const currentQuestionTags = session.game.getCurrentQuestionTags();
        question.category = askCategory
        question.question = askQuestion;
        question.tags = currentQuestionTags || [];
        question.setup = session.game.getCurrentQuestionSetup() || '';
    }
    const currentPlayer = session.game.currentPlayer();
    await Promise.all([persist(request.query.session_id, session), recordDisplay(request.query.session_id, session)]);
    const askedQuestion = {
        ...question,
        currentPlayer: currentPlayer?.name,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        totalQuestionsNeeded: session.game.getTotalQuestionsNeeded(),
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000,
    };
    reply.send(askedQuestion)
});

fastify.get('/api/answer-question', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) {return;}
    let answerIndex = request.query?.answer_idx - 1;

    console.log(answerIndex)
    const isOutOfRange = answerIndex === undefined || answerIndex === null || answerIndex < 0 || answerIndex > 5;
    if (isOutOfRange) {
        reply.send({ error: 'Wrong Input' });
        return;
    }

    let questionReview = absent;

    // Recorded before the answer is scored, because scoring can end the sitting
    // and the question on the table is the one that was just answered either way.
    await recordAnswered(session);

    if (!session.winner) {
        const result = session.game.answerQuestion(answerIndex);
        await recordOutcome(session, result.isCorrect);
        await recordHistory(request.query.session_id, session, { answerIndex, isCorrect: result.isCorrect, activeMs: activeMsOf(request.query.active_ms) });
        // QUIZ-1178. Names the question, so the player can report it.
        const answeredQuestion = session.game.getCurrentQuestion();
        const reportName = answeredQuestion ? { questionerType: sourceTypeFor(session), questionKey: questionKey(answeredQuestion) } : {};

        if (result.isCorrect) {
            session.correctAnswer = true;
            session.game.correctAnswer();
        } else if (result.partialCredit > 0) {
            session.correctAnswer = 'partial';
            session.game.partialCreditAnswer(result.partialCredit);
        } else {
            session.correctAnswer = false;
            session.game.wrongAnswer();
        }

        session.winner = session.game.currentPlayerWon();

        // Sent for every answer, right or wrong: the explanation is worth reading either way.
        const questionDetails = session.game.getLastQuestionDetails();
        questionReview = {
            ...reportName,
            questionText: questionDetails.questionText,
            answers: questionDetails.answers,
            userAnswerIndex: answerIndex,
            correctAnswerIndex: questionDetails.correctAnswerIndex,
            partialCredit: result.partialCredit,
            explanation: questionDetails.explanation,
            // Empty unless the question traces to a researched claim.
            citations: questionDetails.citations,
            // Empty unless the bank holds the scenario apart from the stem.
            setup: questionDetails.setup
        };
        // Kept for the end of the quiz, where a bank that skips per-question
        // feedback shows every review at once.
        session.reviews.push(questionReview);
    }

    await recordCompletion(request.query.session_id, session);
    await recordTier(session);

    const currentPlayer = session.game.currentPlayer()
    await persist(request.query.session_id, session);

    const answerOutcome = {
        gameOver: session.winner,
        currentPlayer: currentPlayer?.name,
        currentPlayerCoins: currentPlayer?.correctAnswers,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered,
        currentPlayerMMR: currentPlayer?.mmr,
        correctAnswer: session.correctAnswer,
        questionReview,
        personalityType: session.game.getPersonalityType() || undefined,
        personalityScores: session.game.getPersonalityScores() || undefined
    };
    reply.send(answerOutcome)
});

/**
The per-tag mastery map for this player and this quiz. QUIZ-076.

It is built here rather than in `statisticsPayload`, because it reads the
answered-question history and the stored result of a finished session must
stay a record of that sitting alone.

A player who sends no id has no history, so every tag reads as a gap. That
is what losing the GUID looks like everywhere else as well.
*/
async function tagMasteryFor(session) {
    const bank = bankQuestions(session.questionerType);
    if (!bank) {return absent;}

    const alreadyAnswered = session.playerId
        ? await answered.keysFor(session.playerId, session.questionerType)
        : new Set();

    // QUIZ-159. The same tags the picker offers, so the map is a map of the
    // subjects a player can choose rather than of every label a question wears.
    const coverage = bank.map(question => {
        const tags = reportedTags(session.questionerType, question);
        const key = questionKey(question);
        const isCovered = alreadyAnswered.has(key);
        return { tags, covered: isCovered };
    });
    const statistics = session.game.getStatistics();
    const tagPerformance = statistics.getTagPerformance();
    const mastery = masteryMap(coverage, tagPerformance);
    return mastery;
}


/**
The wrong answers that were the widely held belief rather than the measured
one. QUIZ-082.

Read off the reviews this sitting already stores, so it costs no new
pipeline and no new record: a review carries the citations of its question,
and a citation carries the grade the ledger gave it.

Null for a sitting whose bank cites nothing, where an empty audit would
claim the player believes no folklore rather than that nothing was checked.
*/
function beliefAuditFor(session) {
    const reviewed = session.reviews.filter(review => review?.citations?.length);
    if (reviewed.length === 0) {return absent;}

    const answers = reviewed.map(review => ({
        question: review.questionText,
        correct: review.userAnswerIndex === review.correctAnswerIndex,
        citations: review.citations
    }));
    const audit = beliefAudit(answers);
    return audit;
}

fastify.get('/api/statistics', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) {return;}

    const statistics = {
        ...statisticsPayload(session),
        tagMastery: await tagMasteryFor(session),
        beliefAudit: beliefAuditFor(session)
    };
    reply.send(statistics);
});

// QUIZ-029. The list behind the HR dashboard. A single result is protected by
// its unguessable id, but a list is not, so this one needs a key. An unset
// RESULTS_API_KEY authorises nobody.
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

function requireApiKey(request, reply) {
    const configuredKey = process.env.RESULTS_API_KEY;
    const isUnauthorized = !configuredKey || request.headers['x-api-key'] !== configuredKey;
    if (isUnauthorized) {
        reply.code(401);
        reply.send({ error: 'Unauthorized' });
        return false;
    }
    return true;
}

fastify.get('/api/results', async function (request, reply) {
    if (!requireApiKey(request, reply)) {return;}

    const requestedLimit = Number(request.query?.limit) || DEFAULT_PAGE_SIZE;
    const positiveLimit = Math.max(requestedLimit, 1);
    const limit = Math.min(positiveLimit, MAX_PAGE_SIZE);
    const requestedOffset = Number(request.query?.offset) || 0;
    const offset = Math.max(requestedOffset, 0);

    const records = await results.findAll({
        questionerType: request.query?.quizType,
        playerName: request.query?.playerName,
        from: request.query?.from,
        to: request.query?.to,
        limit,
        offset
    });

    reply.send({ results: records, limit, offset });
});

// The shareable link behind QUIZ-032. The session id is the only secret, so
// this needs no authentication.
fastify.get('/api/results/:sessionId', async function (request, reply) {
    const record = await results.findById(request.params.sessionId);
    if (!record) {
        reply.code(404);
        reply.send({ error: 'Result not found' });
        return;
    }
    reply.send(record);
});

// Every review of the session, in answer order. Quizzes that advance straight
// to the next question show these at the end instead of after each answer.
fastify.get('/api/question-history', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) {return;}

    reply.send({ reviews: session.reviews });
});

registerLearningRoutes(fastify, {
    history: answerHistory,
    learner,
    lessonProgress,
    playerOf: async request => {
        const identity = await resolvePlayer(request, tokens);
        return { ...identity, isAccount: accountOf(request, identity) !== undefined };
    },
    trackView: async (track, request) => trackView(track, request, await resolvePlayer(request, tokens)),
    // QUIZ-953. A paid branch stays out of every queue until it is paid for.
    lockOf: async request => {
        if (!stripeConfig()) {return () => false;}
        const subscribed = await isSubscribed(request, await resolvePlayer(request, tokens));
        return questionerType => !subscribed && isPaidQuestionerType(roleTracks, questionerType);
    },
    /**
    QUIZ-1193. Every store tries, and any that fails makes the reset fail, so
    the player tries again. A second try deletes what is left.
    */
    resetProgress: async playerId => {
        const outcomes = await Promise.allSettled([
            answerHistory.forget(playerId),
            learner.forgetSessions(playerId),
            answered.forget(playerId),
            progress.forget(playerId),
            tiers.forget(playerId),
            results.forgetPlayer(playerId),
            lessonProgress.forget(playerId),
            topicPasses.forget(playerId),
        ]);
        const failed = outcomes.filter(outcome => outcome.status === 'rejected' || outcome.value === false);
        if (failed.length > 0) {throw new Error(`${failed.length} parts of the reset failed`);}
    },
});

/**
Where Stripe sends the player back. APP_URL wins, so a proxy cannot choose it.
QUIZ-964. A known track id in ?track= comes back with the player, so the
app opens the track that the player left.
*/
function returnUrlOf(request) {
    const configured = (process.env.APP_URL ?? '').trim();
    // QUIZ-978. A proxy chain sends "https,http", and the first value is the client's.
    const forwarded = request.headers['x-forwarded-proto'] ?? request.protocol;
    const protocol = String(forwarded).split(',', 1)[0].trim();
    const address = new URL(configured || `${protocol}://${request.headers.host ?? request.hostname}/`);
    const track = request.query?.track;
    if (typeof track === 'string' && trackById(track)) {address.searchParams.set('track', track);}
    return address.href;
}

/**
The account of a billing request, or undefined after a 401 or 404 is sent.
*/
async function requireBillingAccount(request, reply) {
    if (!stripeConfig()) {
        reply.code(404);
        reply.send({ error: 'Billing is not configured' });
        return;
    }
    const identity = await resolvePlayer(request, tokens);
    const account = accountOf(request, identity);
    if (!account) {
        reply.code(401);
        reply.send({ error: 'An account is required' });
        return;
    }
    return account;
}

/**
QUIZ-952. A Stripe Checkout for the monthly price. Only an account can pay,
because a GUID is lost with the browser and the subscription would be too.
*/
fastify.post('/api/checkout', async function (request, reply) {
    const account = await requireBillingAccount(request, reply);
    if (!account) {return;}
    let state;
    try {
        state = await users.checkoutState(account);
    } catch (error) {
        // QUIZ-968. Without the account row, a Checkout can bill a subscriber twice.
        fastify.log.error(`[billing] account read failed: ${error.message}`);
        reply.code(503);
        reply.send({ error: 'Checkout is not available. Try again.' });
        return;
    }
    // QUIZ-959, QUIZ-970. A second Checkout would make a second subscription that bills.
    if (state.isBilled) {
        reply.code(409);
        reply.send({ error: 'The account already has a subscription' });
        return;
    }
    try {
        const { customerId } = state;
        const returnUrl = returnUrlOf(request);
        const url = await createCheckoutUrl(stripeConfig(), { playerId: account, customerId, returnUrl });
        reply.send({ url });
    } catch (error) {
        fastify.log.error(`[billing] checkout failed: ${error.message}`);
        reply.code(502);
        reply.send({ error: 'Checkout could not start' });
    }
});

/**
QUIZ-954. A Stripe Customer Portal session, to cancel or change the card.
*/
fastify.post('/api/billing-portal', async function (request, reply) {
    const account = await requireBillingAccount(request, reply);
    if (!account) {return;}
    // QUIZ-1001. A read that fails is an outage, not a missing subscription.
    let customerId;
    try {
        customerId = await users.customerToCancel(account);
    } catch (error) {
        fastify.log.error(`[billing] account read failed: ${error.message}`);
        reply.code(503);
        reply.send({ error: 'The billing portal is not available. Try again.' });
        return;
    }
    if (!customerId) {
        reply.code(404);
        reply.send({ error: 'No subscription to manage' });
        return;
    }
    try {
        const returnUrl = returnUrlOf(request);
        const url = await createPortalUrl(stripeConfig(), { customerId, returnUrl });
        reply.send({ url });
    } catch (error) {
        fastify.log.error(`[billing] portal failed: ${error.message}`);
        reply.code(502);
        reply.send({ error: 'The billing portal could not open' });
    }
});

/**
QUIZ-952. Stripe events. The signature is checked on the raw body, so this
route reads its JSON as a string. The parser is scoped to this route alone.
*/
fastify.register(async function stripeWebhook(instance) {
    instance.addContentTypeParser('application/json', { parseAs: 'string' }, (request, body, done) => {
        done(absent, body);
    });
    instance.post('/api/stripe/webhook', async function (request, reply) {
        const config = stripeConfig();
        if (!config) {
            reply.code(404);
            reply.send({ error: 'Billing is not configured' });
            return;
        }
        const rawBody = typeof request.body === 'string' ? request.body : '';
        const signature = request.headers['stripe-signature'];
        const event = verifiedEvent(rawBody, signature, config.webhookSecret);
        if (!event) {
            reply.code(400);
            reply.send({ error: 'Invalid signature' });
            return;
        }
        const findLiveSubscription = customerId => liveSubscriptionOf(config, customerId);
        const applied = await applyEvent(event, users, findLiveSubscription);
        reply.send({ received: true, applied });
    });
});

const handler = async function handler(request, response) {
    await fastify.ready();
    fastify.server.emit('request', request, response);
};
handler.fastify = fastify;
handler.sessionStore = store;
handler.resultsRepository = results;
handler.sessionSnapshots = snapshots;
handler.answeredQuestions = answered;
module.exports = handler;

// called directly i.e. "node app"
if (require.main === module) {
    fastify.listen({port: 3000}, function (error, address) {
        if (!error) {
            return;
        }

        fastify.log.error(error)
        throw error;
    });
}
