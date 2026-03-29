import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { SessionStore } = require('../src/session-store');

describe('SessionStore', () => {
    let store;

    beforeEach(() => {
        store = new SessionStore({ ttl: 1000, cleanupInterval: 99_999_999 });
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
});
