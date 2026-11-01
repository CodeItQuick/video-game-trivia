import { createRequire } from 'module';
import { describe, it, expect, beforeEach } from 'vitest';
import { readyApp } from './support/app.js';

/**
 * QUIZ-078. A player picks up to two topics and is asked only about those.
 *
 * Needs no identity and stores nothing: the picks live in the request that
 * starts the sitting.
 */
const require = createRequire(import.meta.url);
const { MAX_DRAFTED_TAGS } = require('../src/player-questioner.js');
const { TESTING_CATEGORIES } = require('../src/domain/dist/software_testing_questions/testing-categories');

const QUIZ = 'frontend';
let app;

beforeEach(async () => {
    app = (await readyApp()).fastify;
});

const start = async (query) =>
    JSON.parse((await app.inject({ method: 'GET', url: `/api/?questioner_type=${QUIZ}${query}` })).body);

/** The tags of the questions a sitting actually asked. */
async function tagsAsked(sessionId, count) {

    const tags = [];
    for (let answered = 0; answered < count; answered++) {
        const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        tags.push(JSON.parse(question.body).tags);
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
    }
    return tags;
}

describe('the topics a player drafts', () => {
    it('are the only topics they are asked about', async () => {
        const { tags } = JSON.parse((await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` })).body);
        const picked = tags[0].tag;

        const sitting = await start(`&tags=${encodeURIComponent(picked)}`);
        const asked = await tagsAsked(sitting.sessionId, 3);

        expect(asked.every(questionTags => questionTags.includes(picked))).toBe(true);
    });

    it('are reported back, so a screen can show what is being asked', async () => {
        const sitting = await start('&tags=access%20control,cryptography');

        expect(sitting.draftedTags).toEqual(['access control', 'cryptography']);
    });

    it('stop at the limit, because an extra one comes from a URL and not from the picker', async () => {
        const { tags } = JSON.parse((await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` })).body);
        const tooMany = tags.slice(0, MAX_DRAFTED_TAGS + 1).map(tag => tag.tag);

        const sitting = await start(`&tags=${tooMany.map(encodeURIComponent).join(',')}`);

        expect(sitting.draftedTags).toHaveLength(MAX_DRAFTED_TAGS);
    });

    it('behave exactly as today when nothing is picked', async () => {
        const sitting = await start('');

        expect(sitting.gameInstanceMade).toBe(true);
        expect(sitting.draftedTags).toEqual([]);
    });

    it('say so before starting when they cannot fill a sitting', async () => {
        const sitting = await start('&tags=a-topic-no-question-carries');

        expect(sitting.gameInstanceMade).toBe(false);
        expect(sitting.tooFewQuestions).toBe(true);
        // Not an exhausted bank: the player picks again rather than gives up.
        expect(sitting.bankExhausted).toBe(false);
    });
});

describe('the topics a quiz offers', () => {
    it('names each tag of the bank with how many questions hold it', async () => {
        const res = await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` });

        const { tags, maxTags } = JSON.parse(res.body);
        expect(tags.length).toBeGreaterThan(0);
        expect(tags[0].questions).toBeGreaterThan(0);
        expect(maxTags).toBe(MAX_DRAFTED_TAGS);
    });

    it('lists the most common topic first', async () => {
        const res = await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` });

        const counts = JSON.parse(res.body).tags.map(tag => tag.questions);
        expect([...counts].sort((first, next) => next - first)).toEqual(counts);
    });

    it('offers none for a survey, which has no bank to draft from', async () => {
        const res = await app.inject({ method: 'GET', url: '/api/tags?questioner_type=leadership' });

        expect(JSON.parse(res.body).tags).toEqual([]);
    });

    it('refuses a hidden quiz, the way starting one does', async () => {
        const res = await app.inject({ method: 'GET', url: '/api/tags?questioner_type=mbti' });

        expect(res.statusCode).toBe(404);
    });

    /**
     * QUIZ-159. Software Testing is the first bank grouped into subcategories,
     * and the picker offers those rather than the descriptive second tag. The
     * banks are converted one at a time, so an unconverted one still offers its
     * tags: `frontend` above is the proof of that half. It was `security` until
     * QUIZ-282 converted that bank on 2026-09-15.
     */
    it('offers the six categories of a converted bank, and not its tags', async () => {
        const res = await app.inject({ method: 'GET', url: '/api/tags?questioner_type=software-testing' });

        const offered = JSON.parse(res.body).tags.map(topic => topic.tag);
        expect([...offered].sort()).toEqual([...TESTING_CATEGORIES].sort());
    });
});

/**
 * QUIZ-158. The picker offered every tag of the whole bank, so a player who had
 * answered most of a topic could pick it and be refused after committing to it.
 */
describe('the topics a returning player is offered', () => {
    const offered = async (player) => {
        const identity = player === null ? '' : `&player_id=${player}`;
        const res = await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}${identity}` });
        return JSON.parse(res.body);
    };

    /** Answers a whole sitting, so the player has ten questions behind them. */
    const sit = async (player) => {
        const { sessionId } = await start(`&player_id=${player}`);
        for (let answeredSoFar = 0; answeredSoFar < 10; answeredSoFar++) {
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
            await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
        }
    };

    it('says how many questions a sitting asks, so a short topic can be shown as such', async () => {
        expect((await offered(null)).questionsNeeded).toBe(10);
    });

    it('counts what the player can still be asked, not what the bank holds', async () => {
        const player = `tag-counts-${Date.now()}`;
        const before = await offered(player);

        await sit(player);
        const after = await offered(player);

        const total = (body) => body.tags.reduce((sum, topic) => sum + topic.questions, 0);
        expect(total(after)).toBeLessThan(total(before));
    });

    it('gives an anonymous player the whole-bank counts', async () => {
        const player = `tag-anon-${Date.now()}`;
        const before = await offered(null);

        await sit(player);

        expect(await offered(null)).toEqual(before);
    });

    it('still lists the most answerable topic first', async () => {
        const player = `tag-order-${Date.now()}`;
        await sit(player);

        const counts = (await offered(player)).tags.map(topic => topic.questions);

        expect([...counts].sort((first, next) => next - first)).toEqual(counts);
    });
});

/**
 * QUIZ-159. Two files have to agree: the questioner declares its categories,
 * and the quiz definition says the lobby and the track may offer a picker for
 * it. A bank converted without the second one offers six good categories that
 * nobody is shown, which is silent, so it fails here instead.
 *
 * The definitions are read as text rather than imported, because they are Vue
 * components' TypeScript and this suite is plain Node.
 *
 * QUIZ-178 added the exception. A bank is converted in two sittings: it
 * declares its categories in one, and gains its picker in another once every
 * category holds enough questions to fill a sitting. Between the two it is
 * categorised and hidden on purpose. Naming it here keeps that state legal and
 * keeps the accident this test was written for illegal.
 */
describe('the banks that offer a topic picker', () => {
    const { readdirSync, readFileSync } = require('fs');
    const { join } = require('path');
    const { QuestionerFactory, REGISTERED_QUESTIONER_TYPES } = require('../src/domain/dist/questioners/questioner-factory');

    const QUIZZES = join(import.meta.dirname, '..', '..', 'frontend', 'src', 'quizzes');

    /** Every questioner type the frontend marks as offering a picker. */
    const pickableInTheInterface = () => readdirSync(QUIZZES, { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .flatMap(entry => readdirSync(join(QUIZZES, entry.name))
            .filter(file => file.endsWith('.definition.ts'))
            .map(file => readFileSync(join(QUIZZES, entry.name, file), 'utf8')))
        .filter(source => /topicsPickable:\s*true/.test(source))
        .map(source => source.match(/questionerType:\s*'([^']+)'/)?.[1])
        .filter(Boolean)
        .sort();

    const categorisedBanks = () => REGISTERED_QUESTIONER_TYPES
        .filter(type => QuestionerFactory.create(type).categories)
        .sort();

    /**
     * Categorised on purpose and not yet pickable. Empty is the resting state:
     * `system-design` was listed between QUIZ-178 and QUIZ-187, and
     * `observability` between QUIZ-192 and QUIZ-206. Both left when round 1 of
     * their epic made the picker honest, and `agile` between QUIZ-249 and
     * QUIZ-260 for the same reason, and `security` between QUIZ-282 and QUIZ-291,
     * `llm-fundamentals` between QUIZ-345 and QUIZ-353, and `context-retrieval`
     * between QUIZ-358 and QUIZ-366, `ai-code-review` between QUIZ-397 and
     * QUIZ-405, `prompting` between QUIZ-332 and QUIZ-340, `llm-apis` between
     * QUIZ-384 and QUIZ-392, and `llm-evaluation` between QUIZ-371 and QUIZ-379.
     */
    const UNDER_CONVERSION = [];

    it('are exactly the banks that declare categories, less any under conversion', () => {
        expect(pickableInTheInterface())
            .toEqual(categorisedBanks().filter(type => !UNDER_CONVERSION.includes(type)));
    });
});

/**
 * QUIZ-176. `bankCategories` is memoised, and `questionerForPlayer` mutates the
 * questioner it builds, so the risk is that a cached thing leaks a filtered
 * bank into the next request. These check that it does not.
 */
describe('a bank built for one request', () => {
    it('reports the same topics however many times it is asked', async () => {
        const first = await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` });
        const second = await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` });

        expect(JSON.parse(second.body)).toEqual(JSON.parse(first.body));
    });

    it('is not narrowed for everyone by one player drafting a topic', async () => {
        const before = JSON.parse((await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` })).body);

        const { tags } = before;
        await start(`&tags=${encodeURIComponent(tags[0].tag)}&player_id=cache-check`);
        const after = JSON.parse((await app.inject({ method: 'GET', url: `/api/tags?questioner_type=${QUIZ}` })).body);

        expect(after).toEqual(before);
    });

    it('gives a second sitting the whole bank again', async () => {
        const first = await start('&player_id=cache-sitting-a');
        const second = await start('&player_id=cache-sitting-b');

        expect(first.gameInstanceMade).toBe(true);
        expect(second.gameInstanceMade).toBe(true);
    });
});
