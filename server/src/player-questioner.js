const { QuestionerFactory, REGISTERED_QUESTIONER_TYPES } = require('./domain/dist/questioners/questioner-factory');
const { TieredQuestioner } = require('./domain/dist/questioners/tiered-questioner');
const { RoleTrackQuestioner } = require('./domain/dist/questioners/role-track-questioner');
const { Question } = require('./domain/dist/question');
const { questionKey } = require('./domain/dist/question-key');

/**
 * A questioner with the questions this player has already answered taken out.
 * QUIZ-074.
 *
 * Returns `{ questioner, remaining, exhausted }`. `remaining` is how many
 * questions the player has never seen, or null when the quiz does not filter.
 *
 * `exhausted` is what is left being too small to fill a sitting. An empty tier
 * is not the test: QUIZ-074 taught `TieredQuestioner` to draw from the nearest
 * stocked tier, because a tier can empty inside a single sitting and a blank
 * question was reachable in normal play.
 *
 * **Only a tiered quiz filters.** A Likert survey measures the person rather
 * than teaching them, so re-asking it is the point; and its questioners hold a
 * fixed number of items per factor, an invariant
 * `work-style-questioner.ts:interleaveByFactor` relies on. Removing items would
 * break the draw rather than shorten it.
 */
function questionerForPlayer(questionerType, answeredKeys, wrongKeys = new Set(), tags = []) {
    const questioner = QuestionerFactory.create(questionerType);
    if (!(questioner instanceof TieredQuestioner)) {
        return { questioner, remaining: null, exhausted: false };
    }

    const requeued = [...wrongKeys].slice(0, REQUEUE_LIMIT);
    const requeuedKeys = new Set(requeued);
    const requeuedQuestions = [];

    let remaining = 0;
    for (const [field, value] of bankFields(questioner)) {
        questioner[field] = value.filter(question => {
            // QUIZ-078. A drafted topic narrows the bank before anything else
            // does, because a player asked for these questions and not others.
            if (tags.length && !question.tags().some(tag => tags.includes(tag))) return false;

            const key = questionKey(question);
            // A requeued question is not filtered as "already seen": that
            // exclusion is QUIZ-074's, and this is the one case it must not
            // apply to.
            if (requeuedKeys.has(key)) {
                requeuedQuestions.push(question);
                return true;
            }
            return !answeredKeys.has(key);
        });
        // Counted as what the player has never met, so a requeued question
        // does not read as bank left to explore.
        remaining += questioner[field].filter(question => !answeredKeys.has(questionKey(question))).length;
    }

    questioner.prioritise(requeuedQuestions);
    // The draw is deliberately not chosen here. `roleTrackForPlayer` builds its
    // thirteen branch questioners through this function, and those must keep
    // the climb: `RoleTrackQuestioner` drives them through `resumeAt`, which a
    // random draw ignores. QUIZ-153 turns the random draw on in `app.js`, where
    // the two formats actually part.
    return { questioner, remaining, exhausted: remaining < questioner.totalQuestionsNeeded };
}

/**
 * The role-track sitting, with each branch filtered by what this player has
 * already answered *on that branch*. QUIZ-133.
 *
 * `questionerForPlayer` filters one bank against one set of keys, and the role
 * sitting crosses thirteen. Rather than teach it about thirteen, this calls it
 * once per branch and rebuilds the sampler out of the filtered questioners, so
 * the requeue, the drafted-tag rule and the counting all stay in one place.
 *
 * The store is passed in rather than imported, because this file knows nothing
 * about Postgres and must not start.
 */
async function roleTrackForPlayer(questionerType, playerId, answeredStore) {
    const branches = QuestionerFactory.create(questionerType).branches();

    let remaining = 0;
    const filtered = [];
    for (const branch of branches) {
        const answeredKeys = playerId ? await answeredStore.keysFor(playerId, branch.questionerType) : new Set();
        const wrongKeys = playerId ? await answeredStore.wrongKeysFor(playerId, branch.questionerType) : new Set();

        const perBranch = questionerForPlayer(branch.questionerType, answeredKeys, wrongKeys);
        remaining += perBranch.remaining ?? 0;
        filtered.push({ questionerType: branch.questionerType, questioner: perBranch.questioner });
    }

    const questioner = new RoleTrackQuestioner(filtered);
    // A branch that runs dry is not the test running dry: the rotation moves on
    // to the next branch. Only the whole role having too little left is.
    return { questioner, remaining, exhausted: remaining < questioner.totalQuestionsNeeded };
}

/** True when this sitting draws from more than one bank. */
function isRoleTrackType(questionerType) {
    return QuestionerFactory.create(questionerType) instanceof RoleTrackQuestioner;
}

/**
 * How many of a player's wrong answers one sitting may bring back. QUIZ-079.
 *
 * A sitting serves 10, so at most three of them are questions the player has
 * already met and seven are unseen. The queue therefore cannot crowd out the
 * bank, which is what would turn a quiz into a drill of the same four
 * questions until they are memorised.
 */
const REQUEUE_LIMIT = 3;

/**
 * How many topics a player may draft. QUIZ-078.
 *
 * QUIZ-161 cut it from three to two. A bank carries five or six categories, so
 * three of them is half the bank: that is a filter rather than a choice, and
 * the narrower the pick the more the sitting measures what the player asked
 * for. Two of six is forty questions once each category holds twenty.
 */
const MAX_DRAFTED_TAGS = 2;

/**
 * The tier arrays a questioner holds, by field name. A tiered questioner keeps
 * one per difficulty and names them itself, so the fields are found by what
 * they hold rather than by a list this file would have to keep in step.
 */
/**
 * The MMR of the hardest question in a bank. QUIZ-151.
 *
 * The maximum over the whole bank rather than the field named `extreme`, so it
 * does not depend on a private property keeping its name through a refactor.
 * The top tier holds the highest MMR in every bank by construction.
 *
 * Cached per questioner type: a bank is fixed for the life of the process, and
 * building one means constructing every Question in it.
 */
const topTierMmrCache = new Map();

function topTierMmrFor(questionerType) {
    if (topTierMmrCache.has(questionerType)) return topTierMmrCache.get(questionerType);

    let top = 0;
    // `QuestionerFactory.create` cannot report a miss: an unknown type falls
    // back to a real quiz, so a typo would silently take the developer bank's
    // top tier as this branch's threshold. The registry is what knows whether a
    // type exists, which is what the factory's own comment says to ask.
    if (REGISTERED_QUESTIONER_TYPES.includes(questionerType)) {
        const questioner = QuestionerFactory.create(questionerType);
        for (const [, questions] of bankFields(questioner)) {
            for (const question of questions) top = Math.max(top, question.mmr());
        }
    }

    // Zero reads as "cannot be rated", which `branchRating` answers as
    // not started rather than as the bottom rung.
    topTierMmrCache.set(questionerType, top);
    return top;
}

function* bankFields(questioner) {
    for (const [field, value] of Object.entries(questioner)) {
        if (!Array.isArray(value) || value.length === 0) continue;
        if (!value.every(item => item instanceof Question)) continue;
        yield [field, value];
    }
}

/**
 * The tags a quiz's bank carries, each with how many questions this player can
 * still be asked, most answerable first. QUIZ-078: a player drafts from this
 * list, so it names what can actually be asked rather than what a question
 * happens to be tagged with once.
 *
 * QUIZ-158: the count is the bank count less what the player already answered,
 * because `questionerForPlayer` narrows the bank before the seen-question
 * filter. A tag counted across the whole bank offers a topic that then refuses
 * the sitting it was picked for. An anonymous caller passes no keys and sees
 * the whole-bank counts.
 *
 * QUIZ-159: a bank that declares categories offers those and nothing else, so
 * the player chooses between six subjects rather than thirty labels. A bank
 * with no categories yet falls back to its tags, because the banks are
 * converted one at a time and the picker must keep working meanwhile.
 *
 * Returns `{ questionsNeeded, tags }`, or null when the quiz has no bank. The
 * sitting size travels with the counts because a count alone does not say
 * whether it is enough.
 */
function bankTags(questionerType, answeredKeys = new Set()) {
    const bank = bankQuestions(questionerType);
    if (!bank) return null;

    const counts = new Map();
    for (const question of bank) {
        const answered = answeredKeys.has(questionKey(question));
        // A tag every one of whose questions is answered still appears, at
        // zero: the picker shows it as unpickable rather than hiding it.
        for (const tag of reportedTags(questionerType, question)) {
            counts.set(tag, (counts.get(tag) ?? 0) + (answered ? 0 : 1));
        }
    }

    return {
        questionsNeeded: questionsNeededFor(questionerType),
        tags: [...counts.entries()]
            .map(([tag, questions]) => ({ tag, questions }))
            .sort((first, second) => second.questions - first.questions || first.tag.localeCompare(second.tag)),
    };
}

/**
 * The tags a bank reports about one of its questions. QUIZ-159.
 *
 * A bank that declares categories reports the category alone, because the
 * category is what a player picks and what the mastery map is a map of. The
 * second tag is descriptive, and a bank does not police its tag vocabulary, so
 * reporting it would put a singleton beside a subject and call them peers.
 */
function reportedTags(questionerType, question) {
    return bankCategories(questionerType) ? question.tags().slice(0, 1) : question.tags();
}

/**
 * The categories a bank declares, or null when it has none yet. QUIZ-159.
 *
 * Memoised by QUIZ-176. `reportedTags` asks per question, and every miss built
 * a whole questioner: `/api/tags` on a 121-question bank constructed the bank
 * 121 times to read one static field off it, and the mastery map did the same.
 * The field cannot change while the process lives, which is the same reasoning
 * `topTierMmrCache` above already records.
 */
const categoriesCache = new Map();
function bankCategories(questionerType) {
    if (!categoriesCache.has(questionerType)) {
        categoriesCache.set(questionerType, QuestionerFactory.create(questionerType).categories ?? null);
    }
    return categoriesCache.get(questionerType);
}

/** How many questions one sitting asks. Static per quiz, so memoised with it. */
const questionsNeededCache = new Map();
function questionsNeededFor(questionerType) {
    if (!questionsNeededCache.has(questionerType)) {
        questionsNeededCache.set(questionerType, QuestionerFactory.create(questionerType).totalQuestionsNeeded);
    }
    return questionsNeededCache.get(questionerType);
}

/**
 * Every question of an unfiltered bank, or null when the quiz has no tiers.
 * QUIZ-076 needs the whole bank rather than what is left of it: a tag the
 * player has covered is missing from a filtered questioner, and a map built
 * from one would lose exactly the tags it is meant to report.
 */
function bankQuestions(questionerType) {
    const questioner = QuestionerFactory.create(questionerType);
    if (!(questioner instanceof TieredQuestioner)) return null;

    return [...bankFields(questioner)].flatMap(([, questions]) => questions);
}

module.exports = {
    questionerForPlayer,
    roleTrackForPlayer,
    isRoleTrackType,
    bankQuestions,
    bankTags,
    reportedTags,
    REQUEUE_LIMIT,
    topTierMmrFor,
    MAX_DRAFTED_TAGS,
};
