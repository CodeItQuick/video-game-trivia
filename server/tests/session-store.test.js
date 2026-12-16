import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const { SessionStore } = require('../src/session-store');
const { newDeveloperSession } = require('./fixtures/session-store.json');

describe('SessionStore', () => {
    let store;

    // A session's age is read off the clock, so each test moves the clock.
    beforeEach(() => {
        vi.useFakeTimers();
        store = new SessionStore({ ttl: 1000, cleanupInterval: 99_999_999 });
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllEnvs();
    });

    describe('create / get / delete', () => {
        it('stores a session that can be retrieved by id', () => {
            const CREATED_AT = 1_700_000_000_000;
            vi.setSystemTime(CREATED_AT);

            const created = store.create('abc', 'developer');

            const found = store.get('abc');
            expect(found).toBe(created);
            // session-store.js:21-29 says what create() stores.
            expect(created).toMatchObject({ ...newDeveloperSession, createdAt: CREATED_AT });
        });

        it('get returns undefined for an unknown id', () => {
            const found = store.get('unknown');
            expect(found).toBeUndefined();
        });

        it('delete removes a session', () => {
            store.create('abc', 'developer');
            store.delete('abc');
            const found = store.get('abc');
            expect(found).toBeUndefined();
        });

        it('size reflects the number of stored sessions', () => {
            expect(store.size).toBe(0);
            store.create('a', 'developer');
            store.create('b', 'developer');
            expect(store.size).toBe(2);
        });
    });

    describe('default TTL', () => {
        const EIGHT_HOURS = 28_800_000;

        // With no ttl, the store reads SESSION_TTL_MS. Unset, the default holds.
        beforeEach(() => {
            vi.stubEnv('SESSION_TTL_MS');
        });

        it('keeps a session that is not yet eight hours old', () => {
            const s = new SessionStore({ cleanupInterval: 99_999_999 });
            const nearly = s.create('nearly', 'developer');
            const justUnderEightHours = EIGHT_HOURS - 60_000;
            vi.advanceTimersByTime(justUnderEightHours);
            s.cleanup();
            const kept = s.get('nearly');
            expect(kept).toBe(nearly);
        });

        it('removes a session older than eight hours', () => {
            const s = new SessionStore({ cleanupInterval: 99_999_999 });
            s.create('ancient', 'developer');
            const justOverEightHours = EIGHT_HOURS + 60_000;
            vi.advanceTimersByTime(justOverEightHours);
            s.cleanup();
            const found = s.get('ancient');
            expect(found).toBeUndefined();
        });
    });

    describe('cleanup()', () => {
        it('removes sessions older than the TTL', () => {
            store.create('old', 'developer');
            vi.advanceTimersByTime(1001);
            store.cleanup();
            const old = store.get('old');
            expect(old).toBeUndefined();
        });

        it('keeps sessions newer than the TTL', () => {
            const fresh = store.create('fresh', 'developer');
            store.cleanup();
            const kept = store.get('fresh');
            expect(kept).toBe(fresh);
        });

        it('removes only expired sessions when both exist', () => {
            store.create('old', 'developer');
            vi.advanceTimersByTime(1001);
            const fresh = store.create('fresh', 'developer');
            store.cleanup();
            const old = store.get('old');
            expect(old).toBeUndefined();
            const kept = store.get('fresh');
            expect(kept).toBe(fresh);
        });

        it('logs the number of removed and remaining sessions', () => {
            const mockLogger = { info: vi.fn() };
            const s = new SessionStore({ ttl: 1000, cleanupInterval: 99_999_999, logger: mockLogger });
            s.create('old', 'developer');
            vi.advanceTimersByTime(1001);
            s.create('fresh', 'developer');
            s.cleanup();
            expect(mockLogger.info).toHaveBeenCalledWith(
                '[session-cleanup] removed 1 expired sessions, 1 remaining'
            );
        });
    });

    describe('startCleanupInterval()', () => {
        it('returns an interval handle that can be cleared', () => {
            const logger = { info: vi.fn() };
            const s = new SessionStore({ ttl: 1000, cleanupInterval: 1000, logger });

            const handle = s.startCleanupInterval();
            vi.advanceTimersByTime(1000);
            clearInterval(handle);
            vi.advanceTimersByTime(5000);

            // One cleanup ran before the clear, and none after it.
            expect(logger.info).toHaveBeenCalledTimes(1);
        });
    });
});
