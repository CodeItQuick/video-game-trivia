import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';

// The app reaches its stores through require, and this file is a module, so an
// import here would build a second in-memory store and read an empty one.
const require = createRequire(import.meta.url);
const answeredStore = require('../src/answered-questions.js').createAnsweredQuestions();

/**
 * QUIZ-074. A topic bank holds 40 questions and a sitting serves 10, so a
 * player with no memory meets the same questions on their second visit.
 *
 * The player is a GUID and nothing else. These tests use a fresh one per case,
 * because the in-memory store lives for the whole process.
 */
let handler;
let player;
let nextPlayer = 0;

beforeEach(async () => {
    handler = await readyApp();
    nextPlayer++;
    player = `player-${nextPlayer}`;
});

/**
 * Starts a quiz for this player and answers `count` questions. A null player is
 * a visitor with no GUID, so the parameter is absent rather than the string
 * "null", which the server would read as a player id like any other.
 */
async function sit(playerId, questionerType, count) {
    const app = handler.fastify;
    const identity = playerId === null ? '' : `&player_id=${playerId}`;
    const start = await app.inject({ method: 'GET', url: `/api/?questioner_type=${questionerType}${identity}` });
    const body = JSON.parse(start.body);
    if (!body.gameInstanceMade) return body;

    const { sessionId } = body;

    const asked = [];
    const categories = [];
    for (let answeredSoFar = 0; answeredSoFar < count; answeredSoFar++) {
        const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        asked.push(JSON.parse(question.body).question);
        categories.push(JSON.parse(question.body).category);
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
    }
    return { ...body, asked, categories };
}

describe('a player who comes back', () => {
    it('is not asked a question they have already answered', async () => {
        const first = await sit(player, 'security', 10);
        const second = await sit(player, 'security', 10);

        const repeated = second.asked.filter(stem => first.asked.includes(stem));
        expect(repeated).toEqual([]);
    });

    it('is told when a tier has run out, rather than served a blank question', async () => {
        const refused = await sitUntilExhausted(player, 'security');

        expect(refused.gameInstanceMade).toBe(false);
        expect(refused.bankExhausted).toBe(true);
    });

    it('gets more than the two sittings the ticket set out to fix', async () => {
        const { sittings } = await sitUntilExhaustedCounting(player, 'security');

        expect(sittings).toBeGreaterThan(2);
    });

    // QUIZ-146 changed what is left. A question is owed until it is answered
    // correctly, so ten answered removes only the ones that were right, and
    // the count cannot be predicted from the sitting length alone.
    it('reports how much of the bank is left to answer correctly', async () => {
        const first = await sit(player, 'security', 10);
        expect(first.questionsRemaining).toBe(40);

        const gotRight = (await answeredStore.correctKeysFor(player, 'security')).size;
        const second = await sit(player, 'security', 0);

        expect(second.questionsRemaining).toBe(40 - gotRight);
    });

    it("keeps one quiz's history out of another's", async () => {
        await sit(player, 'security', 10);

        const other = await sit(player, 'dsa', 0);

        expect(other.questionsRemaining).toBe(40);
    });

    it("keeps one player's history out of another's", async () => {
        await sit(player, 'security', 10);

        const stranger = await sit(`${player}-stranger`, 'security', 0);

        expect(stranger.questionsRemaining).toBe(40);
    });
});

/**
 * Sits this player until a tier runs out. A sitting drains the tier it is drawn
 * from, and which tier that is depends on how the answers land, so the count is
 * measured rather than assumed.
 */
async function sitUntilExhaustedCounting(playerId, questionerType) {
    const CAP = 20;
    let sittings = 0;

    for (let attempt = 0; attempt < CAP; attempt++) {
        const result = await sit(playerId, questionerType, 10);
        if (!result.gameInstanceMade) return { result, sittings };
        sittings++;
    }
    throw new Error(`${questionerType} still had a full tier after ${CAP} sittings`);
}

async function sitUntilExhausted(playerId, questionerType) {
    const { result } = await sitUntilExhaustedCounting(playerId, questionerType);
    return result;
}

describe('a player without a GUID', () => {
    it('starts a quiz with the whole bank, and is remembered by nobody', async () => {
        const app = handler.fastify;

        const start = await app.inject({ method: 'GET', url: '/api/?questioner_type=security' });

        const body = JSON.parse(start.body);
        expect(body.gameInstanceMade).toBe(true);
        expect(body.questionsRemaining).toBe(40);
    });

    it('starts fresh again on the next visit', async () => {
        const first = await sit(null, 'security', 10);
        const second = await sit(null, 'security', 0);

        expect(first.questionsRemaining).toBe(40);
        expect(second.questionsRemaining).toBe(40);
    });
});

describe('a survey, which measures rather than teaches', () => {
    it('is not filtered by what the player has answered before', async () => {
        await sit(player, 'leadership', 4);

        const second = await sit(player, 'leadership', 0);

        // null, not a number: a Likert questioner draws a fixed number of items
        // per factor, so removing any would break the draw rather than shorten it.
        expect(second.gameInstanceMade).toBe(true);
        expect(second.questionsRemaining).toBeNull();
    });
});


/**
 * QUIZ-076. The map is a view over the history above: coverage across every
 * sitting, with the accuracy of the current one beside it.
 */
async function masteryMap(sessionId) {
    const res = await handler.fastify.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });
    return JSON.parse(res.body).tagMastery;
}

describe('the per-tag mastery map', () => {
    it('names every tag of the bank, not only the tags of this sitting', async () => {
        const sitting = await sit(player, 'security', 1);

        const map = await masteryMap(sitting.sessionId);

        expect(map.length).toBeGreaterThan(1);
        expect(map.filter(tag => tag.untouched).length).toBeGreaterThan(0);
    });

    it('reads a tag the player has never met as a gap rather than a zero score', async () => {
        const sitting = await sit(player, 'security', 1);

        const gap = (await masteryMap(sitting.sessionId)).find(tag => tag.untouched);

        expect(gap.covered).toBe(0);
        expect(gap.questions).toBeGreaterThan(0);
    });

    it('counts a tag as covered once the player has been asked one of its questions', async () => {
        await sit(player, 'security', 10);
        const second = await sit(player, 'security', 1);

        const covered = (await masteryMap(second.sessionId)).filter(tag => !tag.untouched);

        expect(covered.length).toBeGreaterThan(0);
    });

    it('sorts the gaps first, so the least covered tag is the one a player reads', async () => {
        await sit(player, 'security', 10);
        const second = await sit(player, 'security', 1);

        const map = await masteryMap(second.sessionId);
        const covered = map.map(tag => tag.covered / tag.questions);

        expect([...covered].sort((first, next) => first - next)).toEqual(covered);
    });

    it('is absent for a survey, which has no bank to cover', async () => {
        const sitting = await sit(player, 'leadership', 1);

        expect(await masteryMap(sitting.sessionId)).toBeNull();
    });
});


/**
 * QUIZ-075. The tier is stored, and the questioner names it by its own label,
 * so the two are compared through the label the player actually reads.
 *
 * QUIZ-145 narrowed where this applies. A bank draws its tier at random and has
 * none to remember or resume, so only the role test still climbs and only its
 * tier is stored. The bank cases below therefore assert the opposite of what
 * they used to: that the stored tier no longer decides what a bank asks.
 */
const tierStore = require('../src/player-tier.js').createPlayerTier();

function labelFor(questionerType, tier) {
    const { QuestionerFactory } = require('../src/domain/dist/questioner-factory.js');
    const questioner = QuestionerFactory.create(questionerType);
    questioner.resumeAt(tier);
    return questioner.displayCategory();
}

describe('a bank sitting, which no longer has a tier to reach', () => {
    it('stores no tier, because the one it drew is where the dice landed', async () => {
        await sit(player, 'security', 10);

        expect(await tierStore.tierFor(player, 'security')).toBeNull();
    });

    it('ignores a tier the player is on record as having reached', async () => {
        await tierStore.record(player, 'security', 'hard');

        const sitting = await sit(player, 'security', 10);
        const everyQuestionAtHard = sitting.categories
            .every(category => category === labelFor('security', 'hard'));

        expect(everyQuestionAtHard).toBe(false);
    });

    it('leaves a survey out of the store, which has no tier to reach', async () => {
        await sit(player, 'leadership', 4);

        expect(await tierStore.tierFor(player, 'leadership')).toBeNull();
    });
});

describe('the role test, which still climbs', () => {
    /** The branches of the Backend Developer track that have a bank. */
    const branchTypes = () => {
        const { backendDeveloperTrack, isBuilt } = require('../src/domain/dist/role-track');
        return backendDeveloperTrack.branches.filter(isBuilt).map(branch => branch.questionerType);
    };

    // QUIZ-133 routes every recorder through the branch the question came from,
    // so a role sitting files its tier under the branch and not under
    // `backend-developer`. QUIZ-152: the resume reads the role's own key, which
    // nothing writes, so the tier is stored and never read back.
    it('remembers the tier it reached, against the branch the question came from', async () => {
        await sit(player, 'backend-developer', 10);

        const stored = [];
        for (const branch of branchTypes()) {
            stored.push(await tierStore.tierFor(player, branch));
        }

        expect(stored.filter(Boolean).length).toBeGreaterThan(0);
    });

    it('stores nothing for a player with no GUID', async () => {
        await sit(null, 'backend-developer', 10);

        expect(await tierStore.tierFor(null, 'backend-developer')).toBeNull();
    });
});
