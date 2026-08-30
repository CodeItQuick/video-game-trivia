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
    for (const [field, value] of Object.entries(questioner)) {
        if (!Array.isArray(value) || value.length === 0) continue;
        if (!value.every(item => item instanceof Question)) continue;

        questioner[field] = value.filter(question => !answeredKeys.has(questionKey(question)));
        remaining += questioner[field].length;
    }
    return { questioner, remaining, exhausted: remaining < questioner.totalQuestionsNeeded };
}

module.exports = { questionerForPlayer };
