const {join} = require("node:path");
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
const { createTopicPasses, TOPIC_PASS_MARK } = require('./topic-pass');
const { checkSchema } = require('./schema-check');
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

const fastify = Fastify({
    logger: true
})

// Register the @fastify/cors plugin (dev only, restricted to the local frontend)
if ((process.env.NODE_ENV ?? '').trim() === 'dev') {
    fastify.register(FastifyCors, {
        origin: 'http://localhost:5173',
    });
}

// Register the @fastify/static plugin
fastify.register(FastifyStatic, {
    root: join(__dirname, '../public'),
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

// QUIZ-135. Who a request belongs to. Without this, ?player_id= is whatever the
// caller typed, and an account would be addressable by anyone who guessed it.
const tokens = createTokenVerifier();

// QUIZ-142. Says once, loudly, when the database is behind the code. Not
// awaited: the check must never delay or fail a boot, and every repository
// already falls back per call. The one thing missing on 2026-08-31 was anybody
// being told.
checkSchema({ logger: fastify.log });

/**
 * What the domain calls the one player in a sitting. QUIZ-144.
 *
 * `Game.add` needs a name and nothing reads this one: the Game Over screen
 * names nobody, and `results.player_name` is written null. It exists so the
 * domain keeps its shape without a name being asked for.
 */
const UNNAMED_PLAYER = 'player';

/** Records the state a later request has to find. Call after every mutation. */
async function persist(sessionId, session) {
    await snapshots.save(sessionId, encodeSession(session));
}

/** The statistics the client reads, and the payload stored for a finished session. */
function statisticsPayload(session) {
    const stats = session.game.getStatistics();

    return {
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
        attempts: stats.getAttempts()
    };
}

/**
 * Stores the result the first time a session is won. Both /api/end-turn and
 * /api/answer-question can flip the winner, and a won session keeps answering
 * requests, so the flag makes the write happen once.
 */
async function recordCompletion(sessionId, session) {
    if (!session.winner || session.recorded) return;
    session.recorded = true;
    await results.save({
        sessionId,
        questionerType: session.questionerType,
        // QUIZ-144. Nothing collects a name any more, so nothing is stored.
        // The column and its existing rows stay: they are history.
        playerName: null,
        // QUIZ-110. The id was already in hand and was not written, so two
        // sittings by the same person were two unrelated rows.
        playerId: session.playerId ?? null,
        completedAt: new Date().toISOString(),
        statistics: statisticsPayload(session)
    });
    await recordTopicPass(session);
}

/**
 * QUIZ-890. A sitting drafted to exactly one topic passes it at TOPIC_PASS_MARK
 * correct. A sitting drafted to two topics passes neither, and a sitting with
 * no player has no one to record it for.
 */
async function recordTopicPass(session) {
    const drafted = session.draftedTags ?? [];
    if (!session.playerId || drafted.length !== 1) return;
    if (session.game.getStatistics().getCorrectAnswers() < TOPIC_PASS_MARK) return;
    await topicPasses.markPassed(session.playerId, session.questionerType, drafted[0]);
}

function generateSessionId() {
    return crypto.randomUUID();
}

/**
 * Remembers the tier this sitting has reached. QUIZ-075.
 *
 * Written after every answer rather than at the end, because a sitting a
 * player abandons is still a sitting they learned from, and because nothing
 * marks the end of one for a player who simply closes the tab.
 */
const TIERS = new Set(['easy', 'medium', 'hard', 'extreme']);

/**
 * The quiz the question on the table belongs to. QUIZ-133.
 *
 * A sitting normally draws from one bank and `session.questionerType` names it.
 * The role-track sitting draws from thirteen, so filing its answers under
 * `backend-developer` would credit none of the branches the player just played,
 * and a second sitting would repeat the same ten questions.
 *
 * Every recorder routes through here, so a new sitting that crosses banks is
 * recorded correctly everywhere rather than in whichever place was patched.
 */
function sourceTypeFor(session) {
    return session.game.getCurrentQuestionerType() ?? session.questionerType;
}

async function recordTier(session) {
    if (!session.playerId) return;

    // A survey answers its current dimension here, which is not a tier and
    // nothing reads: only a tiered questioner can resume.
    const tier = session.game.getCurrentCategory();
    if (!TIERS.has(tier)) return;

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
 * Remembers how the question on the table went. QUIZ-079: a wrong answer comes
 * back in a later sitting, and answering it right takes it out of the queue.
 */
async function recordOutcome(session, correct) {
    if (!session.playerId) return;

    const question = session.game.getCurrentQuestion();
    if (!question) return;

    const branch = sourceTypeFor(session);
    const previous = await answered.markAnswer(
        session.playerId, branch, questionKey(question), correct
    );

    // QUIZ-150. A question counts once on a branch, by its latest outcome, so
    // the delta is what it contributes now less what it contributed before.
    // Answering right something previously wrong is worth twice the question's
    // MMR, and answering the same way twice is worth nothing.
    const earned = await progress.add(session.playerId, branch, progressDelta({
        correct,
        previous,
        questionMmr: question.mmr()
    }));

    // QUIZ-152. Completion is permanent, so it is stamped the first time the
    // threshold is reached and never cleared. Progress is live and may fall
    // afterwards; the branch stays finished.
    if (doesReachThreshold(earned, thresholdFor(topTierMmrFor(branch)))) {
        await progress.markComplete(session.playerId, branch);
    }
}

/** Remembers the question on the table, so this player is not asked it again. */
async function recordAnswered(session) {
    if (!session.playerId || session.winner) return;

    const question = session.game.getCurrentQuestion();
    if (!question) return;

    await answered.record(session.playerId, sourceTypeFor(session), questionKey(question));
}

async function requireSession(request, reply) {
    const sessionId = request.query?.session_id;
    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return null;
    }

    let session = store.get(sessionId);
    if (!session) {
        const snapshot = await snapshots.load(sessionId);
        // decodeSession answers null when the bank moved under the snapshot,
        // which reads as a session that is gone rather than a broken one.
        session = snapshot ? decodeSession(snapshot) : null;
        if (session) store.put(sessionId, session);
    }

    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return null;
    }
    return session;
}

// QUIZ-108. Hiding the card is not enough: a saved URL carries the type. The
// list is here as well as in the frontend registry, because this is the side a
// player cannot edit.
const HIDDEN_QUESTIONER_TYPES = new Set(['mbti']);

fastify.get('/api/', async function (request, reply) {
    const sessionId = generateSessionId();
    const questionerType = request.query?.questioner_type || 'developer';
    if (HIDDEN_QUESTIONER_TYPES.has(questionerType)) {
        reply.code(404).send({ error: 'Quiz not available' });
        return;
    }

    // A player who sends no id is a stranger every time, which is what losing
    // the GUID has to look like: a fresh start, not an error. QUIZ-135: a
    // verified token overrides the query param, and a bad one is refused.
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401).send({ error: 'Invalid token' });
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
    const drafted = String(request.query?.tags ?? '')
        .split(',')
        .map(tag => tag.trim())
        .filter(Boolean)
        .slice(0, MAX_DRAFTED_TAGS);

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
        ({ questioner, remaining, exhausted } =
            questionerForPlayer(questionerType, new Set(), gotWrong, drafted));
    }

    // QUIZ-153. This is where the two formats part. A branch sitting samples
    // the whole bank; the role test climbs, and its thirteen branch questioners
    // must keep climbing because RoleTrackQuestioner drives them through
    // resumeAt, which a random draw ignores.
    if (!roleTest && typeof questioner.drawEveryTierAtRandom === 'function') {
        questioner.drawEveryTierAtRandom();
    }

    // QUIZ-075. A player with no stored tier, and a quiz with no tiers at all,
    // both start where they always did.
    const reachedTier = playerId ? await tiers.tierFor(playerId, questionerType) : null;
    if (reachedTier && typeof questioner.resumeAt === 'function') questioner.resumeAt(reachedTier);

    if (exhausted) {
        reply.send({
            gameInstanceMade: false,
            // A drafted selection that cannot fill a sitting is not an
            // exhausted bank: the player picks again rather than gives up.
            bankExhausted: drafted.length === 0,
            tooFewQuestions: drafted.length > 0,
            draftedTags: drafted,
            questionsRemaining: remaining ?? null,
            questionerType
        });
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
    reply.send({
        gameInstanceMade: true,
        sessionId,
        questionerType,
        questionsRemaining: remaining ?? null,
        draftedTags: drafted,
        // QUIZ-155. The bank was spent and has come round again, so the player
        // is told rather than left to wonder why they are meeting repeats.
        recycled
    })
})

/**
 * Moves a browser's history onto the account that just logged in. QUIZ-136.
 *
 * A visitor sits the role test, likes the score, and registers. Under QUIZ-135
 * they become a new player id at that moment, so without this the sitting they
 * just finished belongs to the GUID and the account starts empty. That is the
 * worst possible moment to lose it.
 *
 * The account is the verified token and nothing else. The GUID is taken from
 * the request, because only that browser knows it.
 *
 * There is no record of which GUIDs have been claimed, and none is needed: the
 * rows move, so a second claim of the same GUID finds nothing left to move.
 * A player who keeps playing logged out on the same browser and claims again
 * later moves the new rows, which is what they would want.
 */
fastify.post('/api/claim', async function (request, reply) {
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401).send({ error: 'Invalid token' });
        return;
    }

    // Only a logged-in caller can claim, and only onto themselves. Without the
    // token this would be an endpoint for moving any history onto any id.
    if (!tokens.configured || !bearerToken(request)) {
        reply.code(401).send({ error: 'An account is required to claim a history' });
        return;
    }

    const account = identity.playerId;
    const browser = request.body?.playerId ?? request.query?.player_id ?? null;
    if (!browser || browser === account) {
        reply.send({ claimed: false });
        return;
    }

    await Promise.all([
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
    ]);

    reply.send({ claimed: true });
});

/**
 * Deletes an account and everything keyed to it. QUIZ-138.
 *
 * An account that cannot be deleted is a one-way door, and QUIZ-131 promises a
 * name is kept "until the user is wiped", which nothing could do before this.
 *
 * The local rows go first. If the Auth0 delete fails the player has still lost
 * their history, which is what they asked for; the other order would leave the
 * rows behind with no way to log in and ask again.
 */
fastify.delete('/api/me', async function (request, reply) {
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused || !tokens.configured || !bearerToken(request) || !identity.playerId) {
        reply.code(401).send({ error: 'An account is required' });
        return;
    }

    const account = identity.playerId;
    await Promise.all([
        answered.forget(account),
        progress.forget(account),
        tiers.forget(account),
        results.forgetPlayer(account),
        lessonProgress.forget(account),
        topicPasses.forget(account),
    ]);

    // False when no management application is configured. The player is told,
    // rather than being left to believe an email can be reused when it cannot.
    const auth0Deleted = await deleteAuth0User(account);

    reply.send({ deleted: true, auth0Deleted });
});

/**
 * The topics a player can draft from, with how many questions each still holds
 * for them. QUIZ-158: the count is what this player can be asked, so the picker
 * can refuse a topic that cannot fill a sitting instead of offering it and
 * letting the start endpoint answer `tooFewQuestions`.
 */
fastify.get('/api/tags', async function (request, reply) {
    const questionerType = request.query?.questioner_type || 'developer';
    if (HIDDEN_QUESTIONER_TYPES.has(questionerType)) {
        reply.code(404).send({ error: 'Quiz not available' });
        return;
    }

    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401).send({ error: 'Invalid token' });
        return;
    }
    const alreadyAnswered = identity.playerId
        ? await answered.keysFor(identity.playerId, questionerType)
        : new Set();

    const bank = bankTags(questionerType, alreadyAnswered);
    reply.send({
        questionerType,
        maxTags: MAX_DRAFTED_TAGS,
        questionsNeeded: bank?.questionsNeeded ?? 0,
        tags: bank?.tags ?? [],
    });
})

/**
 * A role, its branches, and how far this player got on each. QUIZ-118, QUIZ-119.
 *
 * The graph lives in the domain rather than in the component that draws it, so
 * a branch naming a questioner type nothing dispatches fails a domain test
 * instead of quietly playing the developer bank.
 *
 * The rating is read, not computed: the quiz is already adaptive, and
 * `player_tier` already holds where each sitting landed. One batch read covers
 * every branch.
 */
/**
 * QUIZ-891. A branch is complete when its quiz reached the threshold and every
 * lesson of the branch is complete. The stored completion stays permanent; the
 * lessons are a second gate on top of it. A branch with no lessons keeps the
 * quiz rule alone.
 */
const lessonGated = (earned, branchId, lessonStatuses) => ({
    ...earned,
    complete: earned.complete && areAllLessonsCompleted(allLessons, areaOf(branchId), lessonStatuses)
});

fastify.get('/api/track', async function (request, reply) {
    const track = trackById(request.query?.track || 'backend-developer');
    if (!track) {
        reply.code(404).send({ error: 'Track not available' });
        return;
    }

    // QUIZ-135. The same rule as /api/: a verified token names the player, a
    // bad one is refused, and no token keeps the GUID.
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401).send({ error: 'Invalid token' });
        return;
    }
    const playerId = identity.playerId;
    const built = track.branches.map(branch => branch.questionerType).filter(Boolean);
    // QUIZ-662. Every lesson on the track, read in one go as the tiers are.
    const trackLessonIds = allLessons
        .filter(lesson => track.branches.some(branch => areaOf(branch.id) === lesson.area))
        .map(lesson => lesson.id);
    const [reached, accuracy, earned, lessonStatuses, passes] = await Promise.all([
        playerId ? tiers.tiersFor(playerId, built) : Promise.resolve({}),
        // QUIZ-123. player_tier already holds one row per player per quiz, so
        // grouping it is the cohort. No player leaves the store with it.
        // QUIZ-128. The tier says where a player stalled, not how convincingly.
        // answered_questions has held the outcome per question since migration
        // 006, so this needed no change to the results table.
        playerId ? answered.accuracyFor(playerId, built) : Promise.resolve({}),
        // QUIZ-150. One read for thirteen branches, as the tiers are read.
        playerId ? progress.progressesFor(playerId, built) : Promise.resolve({}),
        playerId ? lessonProgress.statusesFor(playerId, trackLessonIds) : Promise.resolve({}),
        // QUIZ-890. The topics this player passed, for every branch at once.
        playerId ? topicPasses.passedFor(playerId, built) : Promise.resolve({})
    ]);

    const branches = track.branches.map(branch => ({
        id: branch.id,
        label: branch.label,
        questionerType: branch.questionerType,
        dependsOn: branch.dependsOn,
        built: branch.questionerType !== null,
        // QUIZ-540. Lets the track page offer a Lessons link only where one exists.
        lessonCount: lessonCountFor(allLessons, areaOf(branch.id)),
        // QUIZ-662. How many of those lessons this player has completed.
        lessonsCompleted: allLessons
            .filter(lesson => lesson.area === areaOf(branch.id) && lessonStatuses[lesson.id] === 'completed')
            .length,
        // QUIZ-889. Each topic in reading order, so the track and the chapter
        // say how far into each one the player is.
        topics: branchTopics(allLessons, areaOf(branch.id), branch.questionerType ? bankCategories(branch.questionerType) ?? [] : [])
            .map(topic => ({
                title: topic.title,
                lessonCount: topic.lessonIds.length,
                lessonsCompleted: topic.lessonIds.filter(id => lessonStatuses[id] === 'completed').length,
                passed: (passes[branch.questionerType] ?? []).includes(topic.title)
            })),
        // An unbuilt branch has nothing to rate, which is not the same as a
        // player who has not sat one that exists.
        // QUIZ-151. The rung is where the player's progress falls between zero
        // and the branch threshold, not the tier they stalled at.
        rating: branch.questionerType === null
            ? null
            : branchRating(
                earned[branch.questionerType]?.progress ?? 0,
                thresholdFor(topTierMmrFor(branch.questionerType)),
                // Started is whether the player was ever asked a question here.
                // It is not progress being zero: a player who answered badly
                // sits at the floor, which is not the same as never trying.
                (accuracy[branch.questionerType]?.answered ?? 0) > 0
            ),
        // QUIZ-150. What the player has earned here, and whether the branch has
        // ever been finished. Null on a branch with no bank, which is not the
        // same as a branch nobody has started.
        progress: branch.questionerType === null
            ? null
            : lessonGated(earned[branch.questionerType] ?? { progress: 0, complete: false }, branch.id, lessonStatuses)
    }));

    // QUIZ-122. The coverage travels with the score, so it cannot be read as
    // mastery of branches nobody sat.
    reply.send({
        id: track.id,
        label: track.label,
        // QUIZ-152. Summed progress over summed thresholds, so the role score
        // reports what the branch numbers actually hold rather than the mean of
        // four rungs. The threshold comes from the bank rather than from the
        // rating: an unstarted branch rates as UNPLAYED, whose threshold is
        // zero, and taking that would leave it out of the denominator and
        // flatter the score.
        rating: trackRating(branches.map(branch => branch.questionerType === null ? null : {
            progress: branch.progress?.progress ?? 0,
            threshold: thresholdFor(topTierMmrFor(branch.questionerType)),
            complete: branch.progress?.complete ?? false
        })),
        branches
    });
})
/**
 * QUIZ-540. The lessons of one area, and the branch and track they belong to.
 * An unknown area gives an empty list and nulls.
 */
fastify.get('/api/lessons', async function (request, reply) {
    const area = String(request.query.area ?? '');
    const track = roleTracks.find(candidate => candidate.branches.some(b => areaOf(b.id) === area));
    const branch = track?.branches.find(b => areaOf(b.id) === area);
    // QUIZ-658. The same identity rule as /api/track, so a list says what this
    // player completed. No id means a stranger, who has completed nothing.
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401).send({ error: 'Invalid token' });
        return;
    }
    const summaries = lessonSummaries(allLessons, area, citationsByStem);
    const statuses = identity.playerId
        ? await lessonProgress.statusesFor(identity.playerId, summaries.map(summary => summary.id))
        : {};
    reply.send({
        lessons: summaries.map(summary => ({ ...summary, group: summary.group ?? null, status: statuses[summary.id] ?? null })),
        branchId: branch?.id ?? null,
        trackId: track?.id ?? null
    });
})
/**
 * QUIZ-492. The folklore claims of one AI area, from the ledger. No question text.
 */
fastify.get('/api/folklore', async function (request, reply) {
    const area = String(request.query.area ?? '');
    const track = roleTracks.find(candidate => candidate.branches.some(b => areaOf(b.id) === area));
    reply.send({ claims: folkloreFor(area), trackId: track?.id ?? null });
})
/**
 * QUIZ-541. The lessons for each claim id. It names no player, so it needs no token.
 */
fastify.get('/api/lesson-index', async function (request, reply) {
    reply.send(lessonIndex(allLessons));
})
/**
 * QUIZ-539. A lesson with its claims, grades and sources, and how many
 * questions the claims key.
 */
fastify.get('/api/lessons/:id', async function (request, reply) {
    const lesson = allLessons.find(candidate => candidate.id === request.params.id);
    if (!lesson) {
        reply.code(404).send({ error: 'Lesson not available' });
        return;
    }
    // QUIZ-600. A lesson with a boss fight carries its bank questions.
    const bossFight = lesson.bossFight
        ? { questions: bossQuestions(lesson, citationsByStem, lessonBanks[lesson.area] ?? []) }
        : {};
    // QUIZ-657, QUIZ-676. The next lesson in the reading order, or null for the last.
    const nextLesson = nextLessonOf(allLessons, lesson) ?? null;
    const view = buildLessonView(lesson, citationsByStem, roleTracks);
    reply.send({ ...view, branchId: view.branchId ?? null, trackId: view.trackId ?? null, ...bossFight, nextLesson });
})
/**
 * QUIZ-658, QUIZ-660. Records that a player opened a step page of a lesson,
 * and with `completed` that it was the last one. The flag is trusted: it
 * changes only this player's own list.
 */
fastify.post('/api/lessons/:id/progress', async function (request, reply) {
    const lesson = allLessons.find(candidate => candidate.id === request.params.id);
    if (!lesson) {
        reply.code(404).send({ error: 'Lesson not available' });
        return;
    }
    const identity = await resolvePlayer(request, tokens);
    if (identity.refused) {
        reply.code(401).send({ error: 'Invalid token' });
        return;
    }
    if (identity.playerId) {
        await (request.body?.completed === true
            ? lessonProgress.markCompleted(identity.playerId, lesson.id)
            : lessonProgress.markStarted(identity.playerId, lesson.id));
    }
    reply.send({ recorded: Boolean(identity.playerId) });
})
fastify.get('/api/end-turn', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) return;

    session.winner = session.game.currentPlayerWon();
    await recordCompletion(request.query.session_id, session);

    if (!session.winner) {
        console.log('rotated')
        session.game.rotatePlayer();
    }

    const currentPlayer = session.game.currentPlayer();
    await persist(request.query.session_id, session);

    reply.send({
        currentPlayer: currentPlayer?.name,
        correctAnswer: session.correctAnswer,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000
    })
})
fastify.get('/api/ask-question', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) return;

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
    await persist(request.query.session_id, session);
    reply.send({
        ...question,
        currentPlayer: currentPlayer?.name,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        totalQuestionsNeeded: session.game.getTotalQuestionsNeeded(),
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000,
    })
});

fastify.get('/api/answer-question', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) return;
    let answerIdx = request.query?.answer_idx - 1;

    console.log(answerIdx)
    if (answerIdx === undefined || answerIdx === null || answerIdx < 0 || answerIdx > 5) {
        reply.send({ error: 'Wrong Input' });
        return;
    }

    let questionReview = null;

    // Recorded before the answer is scored, because scoring can end the sitting
    // and the question on the table is the one that was just answered either way.
    await recordAnswered(session);

    if (!session.winner) {
        const result = session.game.answerQuestion(answerIdx);
        await recordOutcome(session, result.isCorrect);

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
            questionText: questionDetails.questionText,
            answers: questionDetails.answers,
            userAnswerIndex: answerIdx,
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

    reply.send({
        gameOver: session.winner,
        currentPlayer: currentPlayer?.name,
        currentPlayerCoins: currentPlayer?.correctAnswers,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered,
        currentPlayerMMR: currentPlayer?.mmr,
        correctAnswer: session.correctAnswer,
        questionReview,
        personalityType: session.game.getPersonalityType() || undefined,
        personalityScores: session.game.getPersonalityScores() || undefined
    })
});

/**
 * The per-tag mastery map for this player and this quiz. QUIZ-076.
 *
 * It is built here rather than in `statisticsPayload`, because it reads the
 * answered-question history and the stored result of a finished session must
 * stay a record of that sitting alone.
 *
 * A player who sends no id has no history, so every tag reads as a gap. That
 * is what losing the GUID looks like everywhere else as well.
 */
async function tagMasteryFor(session) {
    const bank = bankQuestions(session.questionerType);
    if (!bank) return null;

    const alreadyAnswered = session.playerId
        ? await answered.keysFor(session.playerId, session.questionerType)
        : new Set();

    // QUIZ-159. The same tags the picker offers, so the map is a map of the
    // subjects a player can choose rather than of every label a question wears.
    return masteryMap(
        bank.map(question => ({
            tags: reportedTags(session.questionerType, question),
            covered: alreadyAnswered.has(questionKey(question))
        })),
        session.game.getStatistics().getTagPerformance()
    );
}


/**
 * The wrong answers that were the widely held belief rather than the measured
 * one. QUIZ-082.
 *
 * Read off the reviews this sitting already stores, so it costs no new
 * pipeline and no new record: a review carries the citations of its question,
 * and a citation carries the grade the ledger gave it.
 *
 * Null for a sitting whose bank cites nothing, where an empty audit would
 * claim the player believes no folklore rather than that nothing was checked.
 */
function beliefAuditFor(session) {
    const reviewed = session.reviews.filter(review => review?.citations?.length);
    if (reviewed.length === 0) return null;

    return beliefAudit(reviewed.map(review => ({
        question: review.questionText,
        correct: review.userAnswerIndex === review.correctAnswerIndex,
        citations: review.citations
    })));
}

fastify.get('/api/statistics', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) return;

    reply.send({
        ...statisticsPayload(session),
        tagMastery: await tagMasteryFor(session),
        beliefAudit: beliefAuditFor(session)
    });
});

// QUIZ-029. The list behind the HR dashboard. A single result is protected by
// its unguessable id, but a list is not, so this one needs a key. An unset
// RESULTS_API_KEY authorises nobody.
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

function requireApiKey(request, reply) {
    const configuredKey = process.env.RESULTS_API_KEY;
    if (!configuredKey || request.headers['x-api-key'] !== configuredKey) {
        reply.code(401).send({ error: 'Unauthorized' });
        return false;
    }
    return true;
}

fastify.get('/api/results', async function (request, reply) {
    if (!requireApiKey(request, reply)) return;

    const requestedLimit = Number(request.query?.limit) || DEFAULT_PAGE_SIZE;
    const limit = Math.min(Math.max(requestedLimit, 1), MAX_PAGE_SIZE);
    const offset = Math.max(Number(request.query?.offset) || 0, 0);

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
        reply.code(404).send({ error: 'Result not found' });
        return;
    }
    reply.send(record);
});

// Every review of the session, in answer order. Quizzes that advance straight
// to the next question show these at the end instead of after each answer.
fastify.get('/api/question-history', async function (request, reply) {
    const session = await requireSession(request, reply);
    if (!session) return;

    reply.send({ reviews: session.reviews });
});

const handler = async function handler(req, res) {
    await fastify.ready();
    fastify.server.emit('request', req, res);
};
handler.fastify = fastify;
handler.sessionStore = store;
handler.resultsRepository = results;
handler.sessionSnapshots = snapshots;
handler.answeredQuestions = answered;
module.exports = handler;

// called directly i.e. "node app"
if (require.main === module) {
    fastify.listen({port: 3000}, function (err, address) {
        if (err) {
            fastify.log.error(err)
            process.exit(1)
        }
    });
}
