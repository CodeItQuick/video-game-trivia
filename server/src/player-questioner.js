const { QuestionerFactory } = require('./domain/dist/questioner-factory');
const { TieredQuestioner } = require('./domain/dist/tiered-questioner');
const { Question } = require('./domain/dist/question');
const { questionKey } = require('./question-key');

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
function questionerForPlayer(questionerType, answeredKeys) {
    const questioner = QuestionerFactory.create(questionerType);
    if (!(questioner instanceof TieredQuestioner)) {
        return { questioner, remaining: null, exhausted: false };
    }

    let remaining = 0;
    for (const [field, value] of bankFields(questioner)) {
        questioner[field] = value.filter(question => !answeredKeys.has(questionKey(question)));
        remaining += questioner[field].length;
    }
    return { questioner, remaining, exhausted: remaining < questioner.totalQuestionsNeeded };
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

module.exports = { questionerForPlayer, bankQuestions };
