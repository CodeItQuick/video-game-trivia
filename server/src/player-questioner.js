const { QuestionerFactory } = require('./domain/dist/questioner-factory');
const { TieredQuestioner } = require('./domain/dist/tiered-questioner');
const { RoleTrackQuestioner } = require('./domain/dist/role-track-questioner');
const { Question } = require('./domain/dist/question');
const { questionKey } = require('./question-key');
const { QUESTION_CAP } = require('./domain/dist/role-track');
const { createHash } = require('node:crypto');

/**
 * A questioner with the questions this player has already answered correctly
 * taken out. QUIZ-074, narrowed by QUIZ-146.
 *
 * Returns `{ questioner, remaining, exhausted }`. `remaining` is how many
 * questions the player has yet to answer correctly, or null when the quiz does
 * not filter.
 *
 * A question the player got wrong is not retired. It comes back, ahead of the
 * unseen ones in its tier, until it is answered correctly. A bank that only
 * sampled a player now teaches one, and finishing it means every question in
 * it has been answered right at least once.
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
 *
 * `draw` is `RANDOM_DRAW` or `ADAPTIVE_DRAW`, and is required. QUIZ-145: this
 * function serves both a bank sitting and, through `roleTrackForPlayer`, the
 * role test, and the two want opposite draws. A default would silently be the
 * wrong one for whichever call site forgot to pass it.
 */
function questionerForPlayer(questionerType, draw, correctKeys, wrongKeys = new Set(), tags = [], playerId = '') {
    const questioner = QuestionerFactory.create(questionerType);
    if (!(questioner instanceof TieredQuestioner)) {
        return { questioner, remaining: null, exhausted: false };
    }
    if (draw === RANDOM_DRAW) questioner.drawAtRandom();

    // QUIZ-148. The cap is applied before the correct-answer filter, so the
    // denominator QUIZ-147 divides by is the same forty on every visit rather
    // than shrinking as the player retires questions.
    const capped = cappedKeys(questioner, playerId);

    // QUIZ-146. Every wrong answer comes back, not the first three. The cap
    // existed to stop a sitting becoming a drill of four memorised questions;
    // under this model that drill is the point, and it ends when they are right.
    const requeuedKeys = new Set(wrongKeys);
    const requeuedQuestions = [];

    let remaining = 0;
    for (const [field, value] of bankFields(questioner)) {
        questioner[field] = value.filter(question => {
            // QUIZ-078. A drafted topic narrows the bank before anything else
            // does, because a player asked for these questions and not others.
            if (tags.length && !question.tags().some(tag => tags.includes(tag))) return false;

            const key = questionKey(question);
            if (requeuedKeys.has(key)) {
                requeuedQuestions.push(question);
                return true;
            }
            if (!capped.has(key)) return false;
            return !correctKeys.has(key);
        });
        remaining += questioner[field].length;
    }

    questioner.prioritise(requeuedQuestions);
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
        const correctKeys = playerId ? await answeredStore.correctKeysFor(playerId, branch.questionerType) : new Set();
        const wrongKeys = playerId ? await answeredStore.wrongKeysFor(playerId, branch.questionerType) : new Set();

        // The role test converges on a tier across thirteen banks in ten
        // questions, so it keeps the adaptive draw. QUIZ-145.
        const perBranch = questionerForPlayer(
            branch.questionerType, ADAPTIVE_DRAW, correctKeys, wrongKeys, [], playerId ?? ''
        );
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

/** How many topics a player may draft. QUIZ-078. */
const MAX_DRAFTED_TAGS = 3;

/**
 * The two draws. QUIZ-145.
 *
 * A bank is the thing a player works through, so it draws at random difficulty
 * and a sitting spreads across all four tiers. A test measures a player and has
 * to converge, so it climbs and drops the way it always did.
 */
const RANDOM_DRAW = 'random';
const ADAPTIVE_DRAW = 'adaptive';

/**
 * The `QUESTION_CAP` questions of this bank that this player is ever asked, by
 * key. QUIZ-148.
 *
 * The order is a hash of the player and the question, so it is the same forty
 * on every visit and a different forty for the next player. All 550
 * `dev_questions` therefore stay in use across the population instead of 510
 * going dark, and every player still faces forty, which is what keeps the
 * cohort comparison fair.
 *
 * A bank at or under the cap is returned whole.
 */
function cappedKeys(questioner, playerId) {
    const keys = [...bankFields(questioner)]
        .flatMap(([, questions]) => questions)
        .map(question => questionKey(question));
    if (keys.length <= QUESTION_CAP) return new Set(keys);

    const seeded = key => createHash('sha1').update(`${playerId} ${key}`).digest('hex');
    return new Set(
        keys.sort((first, second) => seeded(first).localeCompare(seeded(second))).slice(0, QUESTION_CAP)
    );
}

/**
 * How many questions of this bank one player is ever asked. QUIZ-147 divides by
 * it, so a bank smaller than the cap is its own size.
 */
function bankSize(questionerType) {
    const bank = bankQuestions(questionerType);
    return bank === null ? null : Math.min(bank.length, QUESTION_CAP);
}

/**
 * The tier arrays a questioner holds, by field name. A tiered questioner keeps
 * one per difficulty and names them itself, so the fields are found by what
 * they hold rather than by a list this file would have to keep in step.
 */
function* bankFields(questioner) {
    for (const [field, value] of Object.entries(questioner)) {
        if (!Array.isArray(value) || value.length === 0) continue;
        if (!value.every(item => item instanceof Question)) continue;
        yield [field, value];
    }
}

/**
 * The tags a quiz's bank carries, each with how many questions hold it, most
 * common first. QUIZ-078: a player drafts from this list, so it names what can
 * actually be asked rather than what a question happens to be tagged with once.
 */
function bankTags(questionerType) {
    const bank = bankQuestions(questionerType);
    if (!bank) return null;

    const counts = new Map();
    for (const question of bank) {
        for (const tag of question.tags()) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }

    return [...counts.entries()]
        .map(([tag, questions]) => ({ tag, questions }))
        .sort((first, second) => second.questions - first.questions || first.tag.localeCompare(second.tag));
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
    bankSize,
    bankTags,
    MAX_DRAFTED_TAGS,
    RANDOM_DRAW,
    ADAPTIVE_DRAW,
};
