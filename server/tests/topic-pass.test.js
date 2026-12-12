import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const { InMemoryTopicPasses, PostgresTopicPasses, createTopicPasses } = require('../src/topic-pass');

afterEach(() => vi.unstubAllEnvs());

/**
QUIZ-890. Which topics of a branch a player has passed.
*/
describe('InMemoryTopicPasses', () => {
    it('answers no passed topic for a player who passed none', async () => {
        const store = new InMemoryTopicPasses();

        const passed = await store.passedFor('player-1', ['prompting']);
        expect(passed).toEqual({ prompting: [] });
    });

    it('answers the topic a player passed, under its quiz', async () => {
        const store = new InMemoryTopicPasses();

        await store.markPassed('player-1', 'prompting', 'Chain of Thought');

        const passed = await store.passedFor('player-1', ['prompting', 'agentic-coding']);
        expect(passed)
            .toEqual({ prompting: ['Chain of Thought'], 'agentic-coding': [] });
    });

    it('keeps one player apart from another', async () => {
        const store = new InMemoryTopicPasses();

        await store.markPassed('player-1', 'prompting', 'Chain of Thought');

        const passed = await store.passedFor('player-2', ['prompting']);
        expect(passed).toEqual({ prompting: [] });
    });

    it('forgets every pass of a deleted player', async () => {
        const store = new InMemoryTopicPasses();
        await store.markPassed('gone', 'prompting', 'Chain of Thought');

        await store.forget('gone');

        const passed = await store.passedFor('gone', ['prompting']);
        expect(passed).toEqual({ prompting: [] });
    });

    it('moves a browser\'s passes onto an account', async () => {
        const store = new InMemoryTopicPasses();
        await store.markPassed('browser', 'prompting', 'Chain of Thought');

        await store.reassign('browser', 'account');

        const account = await store.passedFor('account', ['prompting']);
        const browser = await store.passedFor('browser', ['prompting']);
        expect([account, browser])
            .toEqual([{ prompting: ['Chain of Thought'] }, { prompting: [] }]);
    });
});

const silent = { error: () => {} };
const passesWithoutADatabase = () =>
    new PostgresTopicPasses({ connectionString: UNREACHABLE, logger: silent });

describe('PostgresTopicPasses with no reachable database', () => {
    it('answers nothing passed when the read fails', async () => {
        const store = passesWithoutADatabase();
        const passed = await store.passedFor('player-1', ['prompting']);
        expect(passed).toEqual({ prompting: [] });
    });

    it('does not throw when the write fails', async () => {
        const store = passesWithoutADatabase();

        const marking = store.markPassed('player-1', 'prompting', 'Chain of Thought');
        await expect(marking).resolves.toBeUndefined();
    });
});

describe('createTopicPasses', () => {
    it('falls back to memory when DATABASE_URL is not set', () => {
        vi.stubEnv('DATABASE_URL', '');

        const logger = { warn: () => {} };
        const passes = createTopicPasses({ logger });
        expect(passes).toBeInstanceOf(InMemoryTopicPasses);
    });
});
