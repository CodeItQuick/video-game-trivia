const { Game } = require('./domain/dist/game');
const { QuestionerFactory } = require('./domain/dist/questioners/questioner-factory');
const { absent } = require('./absent.json');

class SessionStore {
    #sessions = new Map();
    #ttl;
    #cleanupInterval;
    #logger;

    constructor({ ttl, cleanupInterval, logger } = {}) {
        this.#ttl = ttl ?? (Number(process.env.SESSION_TTL_MS) || 28_800_000);
        this.#cleanupInterval = cleanupInterval ?? (Number(process.env.SESSION_CLEANUP_INTERVAL_MS) || 1_800_000);
        this.#logger = logger ?? console;
    }

    /**
    A new session. The caller passes a questioner when the player's history
    has already shaped it (QUIZ-074); otherwise the factory builds a fresh one.
    */
    create(sessionId, questionerType = 'developer', questioner = QuestionerFactory.create(questionerType)) {
        const session = {
            game: new Game(questioner),
            winner: false,
            correctAnswer: absent,
            // One review per answered question, in order. Read by /api/question-history.
            reviews: [],
            questionerType,
            createdAt: Date.now()
        };
        this.#sessions.set(sessionId, session);
        return session;
    }

    /**
    Adopts a session rebuilt from a snapshot, so this process serves it next time.
    */
    put(sessionId, session) {
        this.#sessions.set(sessionId, session);
    }

    get(sessionId) {
        return this.#sessions.get(sessionId);
    }

    delete(sessionId) {
        this.#sessions.delete(sessionId);
    }

    cleanup() {
        const now = Date.now();
        let removed = 0;
        for (const [id, session] of this.#sessions) {
            const isExpired = now - session.createdAt > this.#ttl;
            if (!isExpired) {continue;}
            this.#sessions.delete(id);
            removed++;
        }
        this.#logger.info(
            `[session-cleanup] removed ${removed} expired sessions, ${this.#sessions.size} remaining`
        );
    }

    startCleanupInterval() {
        const handle = setInterval(this.cleanup.bind(this), this.#cleanupInterval);
        handle.unref();
        return handle;
    }

    get size() {
        return this.#sessions.size;
    }
}

module.exports = { SessionStore };
