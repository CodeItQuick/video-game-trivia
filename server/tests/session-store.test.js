import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { SessionStore } = require('../src/session-store');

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
            store.create('abc', 'developer');
            const session = store.get('abc');
            expect(session).toBeDefined();
            expect(session.questionerType).toBe('developer');
            expect(session.winner).toBe(false);
            expect(session.correctAnswer).toBeNull();
            expect(typeof session.createdAt).toBe('number');
        });

        it('get returns undefined for an unknown id', () => {
            expect(store.get('unknown')).toBeUndefined();
        });

        it('delete removes a session', () => {
            store.create('abc', 'developer');
            store.delete('abc');
            expect(store.get('abc')).toBeUndefined();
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
        beforeEach(() => vi.stubEnv('SESSION_TTL_MS', undefined));

        it('keeps a session that is not yet eight hours old', () => {
            const s = new SessionStore({ cleanupInterval: 99_999_999 });
            s.create('nearly', 'developer');
            vi.advanceTimersByTime(EIGHT_HOURS - 60_000);
            s.cleanup();
            expect(s.get('nearly')).toBeDefined();
        });

        it('removes a session older than eight hours', () => {
            const s = new SessionStore({ cleanupInterval: 99_999_999 });
            s.create('ancient', 'developer');
            vi.advanceTimersByTime(EIGHT_HOURS + 60_000);
            s.cleanup();
            expect(s.get('ancient')).toBeUndefined();
        });
    });

    describe('cleanup()', () => {
        it('removes sessions older than the TTL', () => {
            store.create('old', 'developer');
            vi.advanceTimersByTime(1001);
            store.cleanup();
            expect(store.get('old')).toBeUndefined();
        });

        it('keeps sessions newer than the TTL', () => {
            store.create('fresh', 'developer');
            store.cleanup();
            expect(store.get('fresh')).toBeDefined();
        });

        it('removes only expired sessions when both exist', () => {
            store.create('old', 'developer');
            vi.advanceTimersByTime(1001);
            store.create('fresh', 'developer');
            store.cleanup();
            expect(store.get('old')).toBeUndefined();
            expect(store.get('fresh')).toBeDefined();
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
            const handle = store.startCleanupInterval();
            expect(handle).toBeDefined();
            clearInterval(handle);
        });
    });
});
