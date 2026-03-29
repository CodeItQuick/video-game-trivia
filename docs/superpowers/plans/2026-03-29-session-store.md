# Session Store with TTL & Cleanup — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the unbounded `Map` in `app.js` with a `SessionStore` class that hard-expires sessions 2 hours after creation and periodically cleans them up.

**Architecture:** A new `SessionStore` class owns the `Map`, a `createdAt` timestamp per session, a `cleanup()` method, and a `startCleanupInterval()` method. `app.js` instantiates the store once and delegates all session operations to it.

**Tech Stack:** Node.js (CJS), Fastify 5, Vitest 4

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `server/src/session-store.js` | `SessionStore` class — CRUD, TTL cleanup, interval |
| Create | `server/tests/session-store.test.js` | Unit tests for `SessionStore` |
| Modify | `server/src/app.js` | Swap inline session Map/functions for `SessionStore` |

---

## Task 1: Create `SessionStore` with `create`, `get`, `delete`, and `size`

**Files:**
- Create: `server/src/session-store.js`
- Create: `server/tests/session-store.test.js`

- [ ] **Step 1: Write the failing tests**

Create `server/tests/session-store.test.js`:

```js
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
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd server && npx vitest run tests/session-store.test.js
```

Expected: FAIL — `Cannot find module '../src/session-store'`

- [ ] **Step 3: Implement `session-store.js`**

Create `server/src/session-store.js`:

```js
const { Game } = require('./domain/dist/game');

class SessionStore {
    #sessions = new Map();
    #ttl;
    #cleanupInterval;
    #logger;

    constructor({ ttl, cleanupInterval, logger } = {}) {
        this.#ttl = ttl ?? Number(process.env.SESSION_TTL_MS) || 7_200_000;
        this.#cleanupInterval = cleanupInterval ?? Number(process.env.SESSION_CLEANUP_INTERVAL_MS) || 1_800_000;
        this.#logger = logger ?? console;
    }

    create(sessionId, questionerType = 'developer') {
        const session = {
            game: new Game(undefined, undefined, questionerType),
            winner: false,
            correctAnswer: null,
            questionerType,
            createdAt: Date.now()
        };
        this.#sessions.set(sessionId, session);
        return session;
    }

    get(sessionId) {
        return this.#sessions.get(sessionId);
    }

    delete(sessionId) {
        this.#sessions.delete(sessionId);
    }

    get size() {
        return this.#sessions.size;
    }
}

module.exports = { SessionStore };
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
cd server && npx vitest run tests/session-store.test.js
```

Expected: PASS — 4 tests

- [ ] **Step 5: Commit**

```bash
git add server/src/session-store.js server/tests/session-store.test.js
git commit -m "feat: add SessionStore with create/get/delete"
```

---

## Task 2: Add `cleanup()` to `SessionStore`

**Files:**
- Modify: `server/src/session-store.js`
- Modify: `server/tests/session-store.test.js`

- [ ] **Step 1: Add failing tests for `cleanup()`**

Append inside the `describe('SessionStore', ...)` block in `server/tests/session-store.test.js`:

```js
    describe('cleanup()', () => {
        it('removes sessions older than the TTL', () => {
            store.create('old', 'developer');
            store.get('old').createdAt = Date.now() - 1001; // expire it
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
            store.create('fresh', 'developer');
            store.get('old').createdAt = Date.now() - 1001;
            store.cleanup();
            expect(store.get('old')).toBeUndefined();
            expect(store.get('fresh')).toBeDefined();
        });

        it('logs the number of removed and remaining sessions', () => {
            const mockLogger = { info: vi.fn() };
            const s = new SessionStore({ ttl: 1000, cleanupInterval: 99_999_999, logger: mockLogger });
            s.create('old', 'developer');
            s.create('fresh', 'developer');
            s.get('old').createdAt = Date.now() - 1001;
            s.cleanup();
            expect(mockLogger.info).toHaveBeenCalledWith(
                '[session-cleanup] removed 1 expired sessions, 1 remaining'
            );
        });
    });
```

Also add `vi` to the import at the top of the test file:

```js
import { describe, it, expect, beforeEach, vi } from 'vitest';
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd server && npx vitest run tests/session-store.test.js
```

Expected: FAIL — `store.cleanup is not a function`

- [ ] **Step 3: Add `cleanup()` to `SessionStore`**

Add the `cleanup()` method inside the `SessionStore` class in `server/src/session-store.js`, after the `delete` method:

```js
    cleanup() {
        const now = Date.now();
        let removed = 0;
        for (const [id, session] of this.#sessions) {
            if (now - session.createdAt > this.#ttl) {
                this.#sessions.delete(id);
                removed++;
            }
        }
        this.#logger.info(
            `[session-cleanup] removed ${removed} expired sessions, ${this.#sessions.size} remaining`
        );
    }
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
cd server && npx vitest run tests/session-store.test.js
```

Expected: PASS — 8 tests

- [ ] **Step 5: Commit**

```bash
git add server/src/session-store.js server/tests/session-store.test.js
git commit -m "feat: add SessionStore.cleanup() with TTL expiry and logging"
```

---

## Task 3: Add `startCleanupInterval()` to `SessionStore`

**Files:**
- Modify: `server/src/session-store.js`
- Modify: `server/tests/session-store.test.js`

- [ ] **Step 1: Add failing test for `startCleanupInterval()`**

Append inside the `describe('SessionStore', ...)` block in `server/tests/session-store.test.js`:

```js
    describe('startCleanupInterval()', () => {
        it('returns an interval handle that can be cleared', () => {
            const handle = store.startCleanupInterval();
            expect(handle).toBeDefined();
            clearInterval(handle);
        });
    });
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd server && npx vitest run tests/session-store.test.js
```

Expected: FAIL — `store.startCleanupInterval is not a function`

- [ ] **Step 3: Add `startCleanupInterval()` to `SessionStore`**

Add after `cleanup()` in `server/src/session-store.js`:

```js
    startCleanupInterval() {
        const handle = setInterval(this.cleanup.bind(this), this.#cleanupInterval);
        handle.unref();
        return handle;
    }
```

- [ ] **Step 4: Run tests to verify they all pass**

```bash
cd server && npx vitest run tests/session-store.test.js
```

Expected: PASS — 9 tests

- [ ] **Step 5: Commit**

```bash
git add server/src/session-store.js server/tests/session-store.test.js
git commit -m "feat: add SessionStore.startCleanupInterval()"
```

---

## Task 4: Update `app.js` to use `SessionStore`

**Files:**
- Modify: `server/src/app.js`

- [ ] **Step 1: Replace `app.js` session management with `SessionStore`**

Replace the contents of `server/src/app.js` with the following. The only changes are: importing `SessionStore`, replacing the `sessions` Map and `createSession`/`getSession` functions with `store`, calling `store.startCleanupInterval()`, and exposing `handler.sessionStore`. All route handlers are unchanged.

```js
const Fastify = require('fastify');
const cors = require('@fastify/cors');
const FastifyStatic = require('@fastify/static');
const { SessionStore } = require('./session-store');
const crypto = require('node:crypto');

const fastify = Fastify({
    logger: true
})
const originHost = process.env.NETLIFY_ENV ? 'https://video-game-trivia.vercel.app/': '*';
fastify.register(cors, {
    origin: originHost
})

const distPath = __dirname + '/dist';

fastify.register(FastifyStatic, {
    root: distPath,
    prefix: '/',
});

// Session management
const store = new SessionStore({ logger: fastify.log });
store.startCleanupInterval();

function generateSessionId() {
    return crypto.randomUUID();
}

function requireSession(request, reply) {
    const sessionId = request.query?.session_id;
    if (!sessionId) {
        reply.code(400).send({ error: 'session_id is required' });
        return null;
    }
    const session = store.get(sessionId);
    if (!session) {
        reply.code(404).send({ error: 'Session not found' });
        return null;
    }
    return session;
}

fastify.get('/api/', async function (request, reply) {
    const sessionId = generateSessionId();
    const questionerType = request.query?.questioner_type || 'developer';
    store.create(sessionId, questionerType);
    reply.send({
        gameInstanceMade: true,
        sessionId,
        questionerType
    })
})
fastify.get('/api/end-turn', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;

    session.winner = session.game.currentPlayerWon();

    if (!session.winner) {
        console.log('rotated')
        session.game.rotatePlayer();
    }

    const currentPlayer = session.game.currentPlayer();

    reply.send({
        currentPlayer: currentPlayer?.name,
        correctAnswer: session.correctAnswer,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000
    })
})
fastify.get('/api/create-new-game', async function (request, reply) {
    const playerOne = request.query?.playerOne || "Jeff";
    const session = requireSession(request, reply);
    if (!session) return;

    session.game.add(playerOne);
    reply.send({newGameCreated: true})
})
fastify.get('/api/ask-question', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;

    let question = { category: '', question: '', tags: [] };
    if (!session.winner) {
        const [askCategory, askQuestion] = session.game.askQuestion();
        const currentQuestionTags = session.game.getCurrentQuestionTags();
        question.category = askCategory
        question.question = askQuestion;
        question.tags = currentQuestionTags || [];
    }
    const currentPlayer = session.game.currentPlayer();
    reply.send({
        ...question,
        currentPlayer: currentPlayer?.name,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered || 0,
        totalQuestionsNeeded: session.game.getTotalQuestionsNeeded(),
        currentPlayerCoins: currentPlayer?.correctAnswers || 0,
        currentPlayerMMR: currentPlayer?.mmr || 2000,
    })
});

fastify.get('/api/answer-question', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;
    let answerIdx = request.query?.answer_idx - 1;

    console.log(answerIdx)
    if (answerIdx === undefined || answerIdx === null || answerIdx < 0 || answerIdx > 5) {
        reply.send({ error: 'Wrong Input' });
        return;
    }

    let wrongAnswerDetails = null;

    if (!session.winner) {
        const result = session.game.answerQuestion(answerIdx);

        if (result.isCorrect) {
            session.correctAnswer = true;
            session.game.correctAnswer();
        } else if (result.partialCredit > 0) {
            session.correctAnswer = 'partial';
            session.game.partialCreditAnswer(result.partialCredit);
        } else {
            session.correctAnswer = false;
            session.game.wrongAnswer();
        }

        session.winner = session.game.currentPlayerWon();
        if (!result.isCorrect) {
            const questionDetails = session.game.getLastQuestionDetails();
            wrongAnswerDetails = {
                questionText: questionDetails.questionText,
                answers: questionDetails.answers,
                userAnswerIndex: answerIdx,
                correctAnswerIndex: questionDetails.correctAnswerIndex,
                partialCredit: result.partialCredit
            };
        }
    }

    const currentPlayer = session.game.currentPlayer()

    reply.send({
        gameOver: session.winner,
        currentPlayer: currentPlayer?.name,
        currentPlayerCoins: currentPlayer?.correctAnswers,
        totalQuestionsAnswered: currentPlayer?.totalQuestionsAnswered,
        currentPlayerMMR: currentPlayer?.mmr,
        correctAnswer: session.correctAnswer,
        wrongAnswerDetails,
        mbtiPersonalityType: session.questionerType === 'mbti' ? session.game.getMBTIPersonalityType() : undefined
    })
});

fastify.get('/api/statistics', async function (request, reply) {
    const session = requireSession(request, reply);
    if (!session) return;

    const stats = session.game.getStatistics();
    const isMbti = session.questionerType === 'mbti';

    reply.send({
        totalAttempts: stats.getTotalAttempts(),
        correctAnswers: stats.getCorrectAnswers(),
        incorrectAnswers: stats.getIncorrectAnswers(),
        accuracyRate: stats.getAccuracyRate(),
        totalMmrGained: stats.getTotalMmrGained(),
        tagPerformance: stats.getTagPerformance(),
        strongestTopics: stats.getStrongestTopics(5),
        weakestTopics: stats.getWeakestTopics(5),
        difficultyBreakdown: stats.getDifficultyBreakdown(),
        categoryBreakdown: stats.getCategoryBreakdown(),
        questionerType: session.questionerType,
        mbtiPersonalityType: isMbti ? session.game.getMBTIPersonalityType() : undefined,
        mbtiScores: isMbti ? session.game.getMBTIScores() : undefined,
        attempts: stats.getAttempts()
    });
});

const handler = async function handler(req, res) {
    await fastify.ready();
    fastify.server.emit('request', req, res);
};
handler.fastify = fastify;
handler.sessionStore = store;
module.exports = handler;

// called directly i.e. "node app"
if (require.main === module) {
    fastify.listen({port: 3000}, function (err, address) {
        if (err) {
            fastify.log.error(err)
            process.exit(1)
        }
    });
}
```

- [ ] **Step 2: Run the full server test suite**

```bash
cd server && npx vitest run
```

Expected: PASS — all existing tests in `app.test.js` plus the 9 new tests in `session-store.test.js`

- [ ] **Step 3: Commit**

```bash
git add server/src/app.js
git commit -m "refactor: replace inline session Map with SessionStore in app.js"
```
