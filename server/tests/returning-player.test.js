import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';

// The app reaches its stores through require, and this file is a module, so an
// import here would build a second in-memory store and read an empty one.
const require = createRequire(import.meta.url);

/**
 * QUIZ-074. A topic bank holds 40 questions and a sitting serves 10, so a
 * player with no memory meets the same questions on their second visit.
 * The bank is `frontend`, which still holds 40. It was `security` until
 * QUIZ-290 took that bank to 112 on 2026-09-15.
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
        const first = await sit(player, 'frontend', 10);
        const second = await sit(player, 'frontend', 10);

        const repeated = second.asked.filter(stem => first.asked.includes(stem));
        expect(repeated).toEqual([]);
    });

    // QUIZ-155. A spent branch comes round again rather than refusing. Under
    // net progress a player below roughly half accuracy would otherwise meet
    // every question, stall below the threshold, and be left with a button that
    // will not start.
    it('is given the bank again once it runs out, and told so', async () => {
        const recycled = await sitUntilRecycled(player, 'frontend');

        expect(recycled.gameInstanceMade).toBe(true);
        expect(recycled.recycled).toBe(true);
        expect(recycled.bankExhausted).toBeUndefined();
    });

    it('gets more than the two sittings the ticket set out to fix', async () => {
        const { sittings } = await sitUntilRecycledCounting(player, 'frontend');

        expect(sittings).toBeGreaterThan(2);
    });

    it('meets the whole bank again after a recycle, not a remnant of it', async () => {
        const recycled = await sitUntilRecycled(player, 'frontend');

        expect(recycled.questionsRemaining).toBe(40);
    });

    it('reports how much of the bank is left', async () => {
        const first = await sit(player, 'frontend', 10);
        expect(first.questionsRemaining).toBe(40);

        const second = await sit(player, 'frontend', 0);
        expect(second.questionsRemaining).toBe(30);
    });

    it("keeps one quiz's history out of another's", async () => {
        await sit(player, 'frontend', 10);

        const other = await sit(player, 'concurrency', 0);

        expect(other.questionsRemaining).toBe(40);
    });

    it("keeps one player's history out of another's", async () => {
        await sit(player, 'frontend', 10);

        const stranger = await sit(`${player}-stranger`, 'frontend', 0);

        expect(stranger.questionsRemaining).toBe(40);
    });
});

/**
 * Sits this player until the bank comes round again. A branch draws from every
 * stocked tier, so how many sittings that takes depends on the draw and is
 * measured rather than assumed.
 */
async function sitUntilRecycledCounting(playerId, questionerType) {
    const CAP = 20;
    let sittings = 0;

    for (let attempt = 0; attempt < CAP; attempt++) {
        const result = await sit(playerId, questionerType, 10);
        if (result.recycled) return { result, sittings };
        sittings++;
    }
    throw new Error(`${questionerType} had not recycled after ${CAP} sittings`);
}

async function sitUntilRecycled(playerId, questionerType) {
    const { result } = await sitUntilRecycledCounting(playerId, questionerType);
    return result;
}

describe('a player without a GUID', () => {
    it('starts a quiz with the whole bank, and is remembered by nobody', async () => {
        const app = handler.fastify;

        const start = await app.inject({ method: 'GET', url: '/api/?questioner_type=frontend' });

        const body = JSON.parse(start.body);
        expect(body.gameInstanceMade).toBe(true);
        expect(body.questionsRemaining).toBe(40);
    });

    it('starts fresh again on the next visit', async () => {
        const first = await sit(null, 'frontend', 10);
        const second = await sit(null, 'frontend', 0);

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
        const sitting = await sit(player, 'frontend', 1);

        const map = await masteryMap(sitting.sessionId);

        expect(map.length).toBeGreaterThan(1);
        expect(map.filter(tag => tag.untouched).length).toBeGreaterThan(0);
    });

    it('reads a tag the player has never met as a gap rather than a zero score', async () => {
        const sitting = await sit(player, 'frontend', 1);

        const gap = (await masteryMap(sitting.sessionId)).find(tag => tag.untouched);

        expect(gap.covered).toBe(0);
        expect(gap.questions).toBeGreaterThan(0);
    });

    it('counts a tag as covered once the player has been asked one of its questions', async () => {
        await sit(player, 'frontend', 10);
        const second = await sit(player, 'frontend', 1);

        const covered = (await masteryMap(second.sessionId)).filter(tag => !tag.untouched);

        expect(covered.length).toBeGreaterThan(0);
    });

    it('sorts the gaps first, so the least covered tag is the one a player reads', async () => {
        await sit(player, 'frontend', 10);
        const second = await sit(player, 'frontend', 1);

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
 */
const tierStore = require('../src/player-tier.js').createPlayerTier();

function labelFor(questionerType, tier) {
    const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');
    const questioner = QuestionerFactory.create(questionerType);
    questioner.resumeAt(tier);
    return questioner.displayCategory();
}

describe('a player who reached a tier', () => {
    // QUIZ-153. A branch sitting samples the whole bank, so the first question
    // comes from whichever tier the draw picked rather than always from easy.
    const EVERY_LABEL = ['easy', 'medium', 'hard', 'extreme']
        .map(tier => labelFor('frontend', tier));

    it('starts a branch sitting at whichever tier the draw picked', async () => {
        const first = await sit(player, 'frontend', 1);

        expect(EVERY_LABEL).toContain(first.categories[0]);
    });

    it('meets more than one tier inside a single branch sitting', async () => {
        const sitting = await sit(player, 'frontend', 10);

        expect(new Set(sitting.categories).size).toBeGreaterThan(1);
    });

    it('has the tier they reached remembered', async () => {
        await sit(player, 'frontend', 10);

        expect(['easy', 'medium', 'hard', 'extreme'])
            .toContain(await tierStore.tierFor(player, 'frontend'));
    });

    // QUIZ-153. Resuming belongs to the role test, which still climbs. A branch
    // draws at random and so has nowhere to resume to; honouring a stored tier
    // would say the sitting starts somewhere it does not. The tier is still
    // recorded, which the case above covers, and QUIZ-154 tracks the role test
    // being unable to read its own back.
    it('does not resume a branch sitting at the stored tier', async () => {
        await tierStore.record(player, 'frontend', 'hard');

        const sitting = await sit(player, 'frontend', 10);

        expect(new Set(sitting.categories).size).toBeGreaterThan(1);
    });

    it("keeps one quiz's tier out of another's", async () => {
        await sit(player, 'frontend', 10);

        expect(await tierStore.tierFor(player, 'concurrency')).toBeNull();
    });

    it('is a stranger again without a GUID, with the whole bank to draw from', async () => {
        await sit(player, 'frontend', 10);

        const stranger = await sit(null, 'frontend', 1);

        expect(EVERY_LABEL).toContain(stranger.categories[0]);
        expect(stranger.questionsRemaining).toBe(40);
    });

    it('leaves a survey out of the store, which has no tier to reach', async () => {
        await sit(player, 'leadership', 4);

        expect(await tierStore.tierFor(player, 'leadership')).toBeNull();
    });
});
