# QUIZ-007: Session Store with TTL & Cleanup

**Date:** 2026-03-29
**Ticket:** QUIZ-007 — Add server-side session TTL / cleanup
**Epic:** E2 Tech Debt | Priority: P2

## Problem

`app.js` holds all sessions in a plain `Map` that grows indefinitely. Long-running server instances accumulate stale sessions and leak memory.

## Design

### New file: `server/src/session-store.js`

A `SessionStore` class wrapping a `Map` with TTL-aware creation and periodic cleanup.

**Constructor**

```js
new SessionStore({ ttl, cleanupInterval, logger })
```

| Option | Env var | Default |
|--------|---------|---------|
| `ttl` | `SESSION_TTL_MS` | `7_200_000` (2 hours) |
| `cleanupInterval` | `SESSION_CLEANUP_INTERVAL_MS` | `1_800_000` (30 minutes) |
| `logger` | — | `console` (overridden with `fastify.log` in app.js) |

**Methods**

- `create(sessionId, questionerType)` — builds `{ game, winner, correctAnswer, questionerType, createdAt: Date.now() }`, stores it, returns it
- `get(sessionId)` — returns the session object or `undefined`
- `delete(sessionId)` — removes a session by ID
- `cleanup()` — iterates all sessions, deletes those where `Date.now() - session.createdAt > ttl`, logs: `[session-cleanup] removed X expired sessions, Y remaining`
- `startCleanupInterval()` — starts `setInterval(this.cleanup.bind(this), cleanupInterval)`, calls `.unref()` on the handle so it does not block process exit, returns the handle
- `get size()` — returns current Map size

**Session expiry:** hard expiry from `createdAt`. A session created at T expires at T + TTL regardless of any activity.

### Changes to `server/src/app.js`

- Remove the inline `sessions` Map, `createSession`, and `getSession` functions
- Instantiate `const store = new SessionStore({ logger: fastify.log })`
- Call `store.startCleanupInterval()` once after `fastify` is created
- Replace all `createSession` / `getSession` / `sessions.set` callsites with `store.create` / `store.get`
- Expose `handler.sessionStore = store` (same pattern as existing `handler.fastify = fastify`) for test inspection

### Error handling

- `requireSession` behaviour is unchanged: 400 if `session_id` query param is missing, 404 if `store.get` returns `undefined`
- Cleanup runs on an independent interval and never interrupts in-flight requests (safe in Node.js single-threaded model)

## Testing

### New file: `server/tests/session-store.test.js`

| Test | How |
|------|-----|
| `create` stores a session retrievable by `get` | Direct store calls |
| `get` returns `undefined` for unknown ID | Direct store call |
| `cleanup` removes sessions older than TTL | Set `session.createdAt` to `Date.now() - ttl - 1` before calling `cleanup()` |
| `cleanup` leaves sessions newer than TTL untouched | Set `session.createdAt` to `Date.now()` before calling `cleanup()` |
| `cleanup` logs correct removed/remaining counts | Pass a mock logger to the constructor, assert log call |
| `startCleanupInterval` returns a handle | Call it, assert return value is not null, clear the interval |

### Existing `server/tests/app.test.js`

No changes required. The `buildApp()` cache-busting pattern already isolates each test run. The `.unref()` on the interval means it will not hang the test process.
