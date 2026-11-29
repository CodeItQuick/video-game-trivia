import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const require = createRequire(import.meta.url);
const { InMemoryTopicPasses, PostgresTopicPasses, createTopicPasses } = require('../src/topic-pass');

afterEach(() => vi.unstubAllEnvs());

/**
QUIZ-890. Which topics of a branch a player has passed.
*/
describe('InMemoryTopicPasses', () => {
    it('answers no passed topic for a player who passed none', async () => {
        const store = new InMemoryTopicPasses();

        expect(await store.passedFor('player-1', ['prompting'])).toEqual({ prompting: [] });
    });

    it('answers the topic a player passed, under its quiz', async () => {
        const store = new InMemoryTopicPasses();

        await store.markPassed('player-1', 'prompting', 'Chain of Thought');

        expect(await store.passedFor('player-1', ['prompting', 'agentic-coding']))
            .toEqual({ prompting: ['Chain of Thought'], 'agentic-coding': [] });
    });

    it('keeps one player apart from another', async () => {
        const store = new InMemoryTopicPasses();

        await store.markPassed('player-1', 'prompting', 'Chain of Thought');

        expect(await store.passedFor('player-2', ['prompting'])).toEqual({ prompting: [] });
    });

    it('forgets every pass of a deleted player', async () => {
        const store = new InMemoryTopicPasses();
        await store.markPassed('gone', 'prompting', 'Chain of Thought');

        await store.forget('gone');

        expect(await store.passedFor('gone', ['prompting'])).toEqual({ prompting: [] });
    });

    it('moves a browser\'s passes onto an account', async () => {
        const store = new InMemoryTopicPasses();
        await store.markPassed('browser', 'prompting', 'Chain of Thought');

        await store.reassign('browser', 'account');

        expect([await store.passedFor('account', ['prompting']), await store.passedFor('browser', ['prompting'])])
            .toEqual([{ prompting: ['Chain of Thought'] }, { prompting: [] }]);
    });
});

const passesWithoutADatabase = () =>
    new PostgresTopicPasses({ connectionString: UNREACHABLE, logger: { error: () => {} } });

describe('PostgresTopicPasses with no reachable database', () => {
    it('answers nothing passed when the read fails', async () => {
        expect(await passesWithoutADatabase().passedFor('player-1', ['prompting'])).toEqual({ prompting: [] });
    });

    it('does not throw when the write fails', async () => {
        const store = passesWithoutADatabase();

        await expect(store.markPassed('player-1', 'prompting', 'Chain of Thought')).resolves.toBeUndefined();
    });
});

describe('createTopicPasses', () => {
    it('falls back to memory when DATABASE_URL is not set', () => {
        vi.stubEnv('DATABASE_URL', '');

        expect(createTopicPasses({ logger: { warn: () => {} } })).toBeInstanceOf(InMemoryTopicPasses);
    });
});
