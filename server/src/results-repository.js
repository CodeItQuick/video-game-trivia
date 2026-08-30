/**
 * The store for a finished session, behind one interface so the durable
 * implementation (QUIZ-027) can replace this one without touching app.js.
 *
 * A record is: { sessionId, questionerType, playerName, completedAt, statistics }.
 */
class InMemoryResultsRepository {
    #records = new Map();

    async save(record) {
        this.#records.set(record.sessionId, record);
    }

    async findById(sessionId) {
        return this.#records.get(sessionId) ?? null;
    }
}

module.exports = { InMemoryResultsRepository };
