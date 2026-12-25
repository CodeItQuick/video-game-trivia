import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readyApp } from './support/app.js';
import { RIGHT_ON_A_ZERO_DRAW, sitQuestions, sitUntilRecycled, stemsOf } from './support/sittings.js';
import { byCodeUnit } from './support/sorting.js';

// The app reaches its stores through require, and this file is a module, so an
// import here would build a second in-memory store and read an empty one.
const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { bankQuestions } = require('../src/domain/dist/questioners/player-questioner.js');

/**
QUIZ-074. A topic bank holds more questions than a sitting serves, so a
player with no memory meets the same questions again on a later visit.
The bank is `api-design`, which is final at 400. It was `security` until
QUIZ-290 grew that bank, and `frontend` until E76 grew that one.

The player is a GUID and nothing else. These tests use a fresh one per case,
because the in-memory store lives for the whole process.
*/
// A fresh app and a new player for each test, read through this holder.
const state = { nextPlayer: 0 };

beforeEach(async () => {
    state.handler = await readyApp();
    state.nextPlayer++;
    state.player = `player-${state.nextPlayer}`;
});

afterEach(() => vi.restoreAllMocks());

/**
The start body, with the question, category and tags of each question asked.
*/
const sittingSummary = ({ start, asked }) => {
    const questions = asked.map(payload => payload.question);
    const categories = asked.map(payload => payload.category);
    const tags = asked.map(payload => payload.tags);
    return { ...start, asked: questions, categories, tags };
};

/**
Starts a quiz as this player and answers `count` questions.
*/
const sitFor = async (playerId, questionerType, count) => {
    const query = `questioner_type=${questionerType}&player_id=${playerId}`;
    const sitting = await sitQuestions(state.handler.fastify, query, count);
    const summary = sittingSummary(sitting);
    return summary;
};

/**
The same for a visitor with no GUID. The parameter is absent rather than the
string "null", which the server would read as a player id like any other.
*/
const sitAnonymously = async (count) => {
    const sitting = await sitQuestions(state.handler.fastify, 'questioner_type=api-design', count);
    const summary = sittingSummary(sitting);
    return summary;
};

describe('a player who comes back', () => {
    // QUIZ-513. A wrong answer comes back by design (QUIZ-079), so the rule is
    // about right answers, and the draw is fixed so that every answer is right.
    it('is not asked again a question they answered correctly', async () => {
        const randomSpy = vi.spyOn(Math, 'random');
        randomSpy.mockReturnValue(0);
        const query = `questioner_type=api-design&player_id=${state.player}`;
        const first = await sitQuestions(state.handler.fastify, query, 10, RIGHT_ON_A_ZERO_DRAW);
        const second = await sitQuestions(state.handler.fastify, query, 10, RIGHT_ON_A_ZERO_DRAW);

        const firstMarks = first.answers.map(answer => answer.correctAnswer);
        const allRight = Array.from({ length: 10 }, () => true);
        expect(firstMarks).toEqual(allRight);
        const firstStems = stemsOf(first.asked);
        const secondStems = stemsOf(second.asked);
        const repeated = secondStems.filter(stem => firstStems.includes(stem));
        expect(repeated).toEqual([]);
    });

    // QUIZ-155. A spent branch comes round again rather than refusing. Under
    // net progress a player below roughly half accuracy would otherwise meet
    // every question, stall below the threshold, and be left with a button that
    // will not start.
    it('is given the bank again once it runs out, and told so', async () => {
        const { recycled } = await sitUntilRecycled(state.handler.fastify, 'api-design', state.player);

        expect(recycled.gameInstanceMade).toBe(true);
        expect(recycled.recycled).toBe(true);
        expect(recycled.bankExhausted).toBeUndefined();
    });

    it('gets more than the two sittings the ticket set out to fix', async () => {
        const { sittings } = await sitUntilRecycled(state.handler.fastify, 'api-design', state.player);

        expect(sittings).toBeGreaterThan(2);
    });

    it('meets the whole bank again after a recycle, not a remnant of it', async () => {
        const { recycled } = await sitUntilRecycled(state.handler.fastify, 'api-design', state.player);

        expect(recycled.questionsRemaining).toBe(400);
    });

    it('reports how much of the bank is left', async () => {
        const first = await sitFor(state.player, 'api-design', 10);
        expect(first.questionsRemaining).toBe(400);

        const second = await sitFor(state.player, 'api-design', 0);
        expect(second.questionsRemaining).toBe(390);
    });

    it("keeps one quiz's history out of another's", async () => {
        await sitFor(state.player, 'api-design', 10);

        const other = await sitFor(state.player, 'system-design', 0);

        expect(other.questionsRemaining).toBe(400);
    });

    it("keeps one player's history out of another's", async () => {
        await sitFor(state.player, 'api-design', 10);

        const strangerPlayer = `${state.player}-stranger`;
        const stranger = await sitFor(strangerPlayer, 'api-design', 0);

        expect(stranger.questionsRemaining).toBe(400);
    });
});

describe('a player without a GUID', () => {
    it('starts a quiz with the whole bank, and is remembered by nobody', async () => {
        const app = state.handler.fastify;

        const start = await app.inject({ method: 'GET', url: '/api/?questioner_type=api-design' });

        const body = JSON.parse(start.body);
        expect(body.gameInstanceMade).toBe(true);
        expect(body.questionsRemaining).toBe(400);
    });

    it('starts fresh again on the next visit', async () => {
        const first = await sitAnonymously(10);
        const second = await sitAnonymously(0);

        expect(first.questionsRemaining).toBe(400);
        expect(second.questionsRemaining).toBe(400);
    });
});

describe('a survey, which measures rather than teaches', () => {
    it('is not filtered by what the player has answered before', async () => {
        await sitFor(state.player, 'leadership', 4);

        const second = await sitFor(state.player, 'leadership', 0);

        // null, not a number: a Likert questioner draws a fixed number of items
        // per factor, so removing any would break the draw rather than shorten it.
        expect(second.gameInstanceMade).toBe(true);
        expect(second.questionsRemaining).toBeNull();
    });
});


/**
QUIZ-076. The map is a view over the history above: coverage across every
sitting, with the accuracy of the current one beside it.
*/
const API_DESIGN = bankQuestions('api-design');
// The bank declares categories, so each question reports its
// category, which is its first tag, and the mastery map is a map of those.
const API_DESIGN_QUESTION_TAGS = API_DESIGN.map((question) => {
    const [category] = question.tags();
    return [category];
});
const API_DESIGN_TAG_LIST = API_DESIGN_QUESTION_TAGS.flat();
const API_DESIGN_TAG_SET = new Set(API_DESIGN_TAG_LIST);
const API_DESIGN_UNIQUE_TAGS = [...API_DESIGN_TAG_SET];
const API_DESIGN_TAGS = API_DESIGN_UNIQUE_TAGS.toSorted(byCodeUnit);
const questionsHolding = (tag) => {
    const holders = API_DESIGN_QUESTION_TAGS.filter((questionTags) => {
        const isHolding = questionTags.includes(tag);
        return isHolding;
    });
    return holders.length;
};
const tagNames = (tags) => {
    const names = tags.map(tag => tag.tag);
    const sortedNames = names.toSorted(byCodeUnit);
    return sortedNames;
};

async function masteryMap(sessionId) {
    const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${sessionId}` };
    const response = await state.handler.fastify.inject(statisticsRequest);
    const { tagMastery } = JSON.parse(response.body);
    return tagMastery;
}

describe('the per-tag mastery map', () => {
    it('names every tag of the bank, not only the tags of this sitting', async () => {
        const first = await sitFor(state.player, 'api-design', 1);

        const map = await masteryMap(first.sessionId);

        const mapTagNames = tagNames(map);
        expect(mapTagNames).toEqual(API_DESIGN_TAGS);
        const touched = map.filter(tag => !tag.untouched);
        const [firstCategory] = first.tags[0];
        const firstQuestionTags = [firstCategory];
        const firstSittingTags = firstQuestionTags.toSorted(byCodeUnit);
        const touchedTagNames = tagNames(touched);
        expect(touchedTagNames).toEqual(firstSittingTags);
    });

    it('reads a tag the player has never met as a gap rather than a zero score', async () => {
        const first = await sitFor(state.player, 'api-design', 1);

        const tags = await masteryMap(first.sessionId);
        const gap = tags.find(tag => tag.untouched);

        const gapQuestions = questionsHolding(gap.tag);
        expect(gap).toMatchObject({ covered: 0, questions: gapQuestions });
    });

    it('counts a tag as covered once the player has been asked one of its questions', async () => {
        const first = await sitFor(state.player, 'api-design', 10);
        const second = await sitFor(state.player, 'api-design', 1);

        const tags = await masteryMap(second.sessionId);
        const covered = tags.filter(tag => !tag.untouched);

        const bothSittingsTags = [...first.tags, ...second.tags];
        const askedTagList = bothSittingsTags.map(([category]) => category);
        const askedTags = new Set(askedTagList);
        const uniqueAskedTags = [...askedTags];
        const asked = uniqueAskedTags.toSorted(byCodeUnit);
        const coveredTagNames = tagNames(covered);
        expect(coveredTagNames).toEqual(asked);
    });

    it('sorts the gaps first, so the least covered tag is the one a player reads', async () => {
        await sitFor(state.player, 'api-design', 10);
        const second = await sitFor(state.player, 'api-design', 1);

        const map = await masteryMap(second.sessionId);
        const covered = map.map(tag => tag.covered / tag.questions);

        const leastFirst = covered.toSorted((first, next) => first - next);
        expect(leastFirst).toEqual(covered);
    });

    it('is absent for a survey, which has no bank to cover', async () => {
        const sitting = await sitFor(state.player, 'leadership', 1);

        const map = await masteryMap(sitting.sessionId);
        expect(map).toBeNull();
    });
});


/**
QUIZ-075. The tier is stored, and the questioner names it by its own label,
so the two are compared through the label the player actually reads.
*/
const playerTier = require('../src/player-tier.js');
const tierStore = playerTier.createPlayerTier();

function labelFor(questionerType, tier) {
    const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');
    const questioner = QuestionerFactory.create(questionerType);
    questioner.resumeAt(tier);
    const label = questioner.displayCategory();
    return label;
}

describe('a player who reached a tier', () => {
    // QUIZ-153. A branch sitting draws a mix of tiers, so the first question
    // comes from whichever tier the draw picked rather than always from easy.
    const EVERY_TIER = ['easy', 'medium', 'hard', 'extreme'];
    const EVERY_LABEL = EVERY_TIER
        .map((tier) => {
            const label = labelFor('api-design', tier);
            return label;
        });

    it('starts a branch sitting at whichever tier the draw picked', async () => {
        const first = await sitFor(state.player, 'api-design', 1);

        expect(EVERY_LABEL).toContain(first.categories[0]);
    });

    // QUIZ-1350. The mix has the same counts for each random draw. Each question
    // of this sitting is read back from a session that the app stored.
    it('meets two junior, five mid and three senior questions in a branch sitting', async () => {
        const sitting = await sitFor(state.player, 'api-design', 10);

        const sortedCategories = [...sitting.categories].sort(byCodeUnit);
        expect(sortedCategories).toEqual([
            'The category is APIs & HTTP (API Consumer)',
            'The category is APIs & HTTP (API Consumer)',
            'The category is APIs & HTTP (API Designer)',
            'The category is APIs & HTTP (API Designer)',
            'The category is APIs & HTTP (API Designer)',
            'The category is APIs & HTTP (API Developer)',
            'The category is APIs & HTTP (API Developer)',
            'The category is APIs & HTTP (API Developer)',
            'The category is APIs & HTTP (API Developer)',
            'The category is APIs & HTTP (API Developer)',
        ]);
    });

    it('has the tier they reached remembered', async () => {
        await sitFor(state.player, 'api-design', 10);

        const tier = await tierStore.tierFor(state.player, 'api-design');
        expect(['easy', 'medium', 'hard', 'extreme'])
            .toContain(tier);
    });

    // QUIZ-153. Resuming belongs to the role test, which still climbs. A branch
    // draws a planned mix and so has nowhere to resume to; honouring a stored tier
    // would say the sitting starts somewhere it does not. The tier is still
    // recorded, which the case above covers, and QUIZ-154 tracks the role test
    // being unable to read its own back.
    it('does not resume a branch sitting at the stored tier', async () => {
        await tierStore.record(state.player, 'api-design', 'hard');

        const sitting = await sitFor(state.player, 'api-design', 10);

        const distinctCategories = new Set(sitting.categories);
        expect(distinctCategories.size).toBeGreaterThan(1);
    });

    it("keeps one quiz's tier out of another's", async () => {
        await sitFor(state.player, 'api-design', 10);

        const tier = await tierStore.tierFor(state.player, 'concurrency');
        expect(tier).toBeNull();
    });

    it('is a stranger again without a GUID, with the whole bank to draw from', async () => {
        await sitFor(state.player, 'api-design', 10);

        const stranger = await sitAnonymously(1);

        expect(EVERY_LABEL).toContain(stranger.categories[0]);
        expect(stranger.questionsRemaining).toBe(400);
    });

    it('leaves a survey out of the store, which has no tier to reach', async () => {
        await sitFor(state.player, 'leadership', 4);

        const tier = await tierStore.tierFor(state.player, 'leadership');
        expect(tier).toBeNull();
    });
});
