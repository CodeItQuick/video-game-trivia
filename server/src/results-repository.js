const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

/**
The store for a finished session, behind one interface so the durable
implementation can replace the in-memory one without touching app.js.

A record is:
{ sessionId, questionerType, playerName, playerId, completedAt, statistics }.

`playerId` is the GUID or Auth0 subject that sat it, and is null on a sitting
finished before QUIZ-110 or by a visitor with no id. `playerName` is separate
and unchanged: it is a display name the player typed, not an identity.

findAll takes { questionerType, playerName, playerId, from, to, limit,
offset }, each optional except the paging pair, and returns newest first.
*/
class InMemoryResultsRepository {
    #records = new Map();

    async save(record) {
        this.#records.set(record.sessionId, record);
    }

    async findById(sessionId) {
        return this.#records.get(sessionId) ?? absent;
    }

    async findAll(filter) {
        return this.#records.values()
            .filter(record => isMatch(record, filter))
            .toArray()
            .toSorted((older, newer) => newer.completedAt.localeCompare(older.completedAt))
            .slice(filter.offset, filter.offset + filter.limit);
    }

    /**
    Moves a browser's finished sittings onto an account. QUIZ-136.

    No collision is possible: the key is the session id, and a sitting
    belongs to one player.
    */
    async reassign(fromPlayerId, toPlayerId) {
        for (const [sessionId, record] of this.#records) {
            if (record.playerId !== fromPlayerId) {continue;}
            this.#records.set(sessionId, { ...record, playerId: toPlayerId });
        }
    }

    /**
    Deletes a player's finished sittings. QUIZ-138.

    A sitting with no player id is left alone. It belongs to nobody, so it is
    not this player's to delete, and it cannot be attributed to them either.
    */
    async forgetPlayer(playerId) {
        for (const [sessionId, record] of this.#records) {
            if (record.playerId === playerId) {this.#records.delete(sessionId);}
        }
    }
}

/**
True when a record satisfies every filter the caller supplied.
*/
function isMatch(record, { questionerType, playerName, playerId, from, to }) {
    return (!questionerType || record.questionerType === questionerType)
        && (!playerName || record.playerName === playerName)
        && (!playerId || record.playerId === playerId)
        && (!from || record.completedAt >= from)
        && (!to || record.completedAt <= to);
}

/**
Maps one row of the `results` table back to the record shape above.
*/
function toRecord(row) {
    return {
        sessionId: row.session_id,
        questionerType: row.questioner_type,
        playerName: row.player_name,
        // Null on every row written before QUIZ-110, and on a visitor with no id.
        playerId: row.player_id ?? absent,
        completedAt: row.completed_at.toISOString(),
        statistics: row.statistics
    };
}

/**
The durable store. Neon suspends compute when a free-tier project exhausts
its monthly hours, and DATABASE_URL stays present through that, so every
query fails while the app still selected this implementation. Each call
therefore falls back to memory rather than throwing: a player finishes the
quiz and reads the result back, and only the durability is lost.
*/
class PostgresResultsRepository {
    #sql;
    #fallback = new InMemoryResultsRepository();
    #logger;

    constructor({ connectionString, logger } = {}) {
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
        this.#logger = logger ?? console;
    }

    async save(record) {
        await this.#fallback.save(record);
        try {
            await this.#sql`
                INSERT INTO results (session_id, questioner_type, player_name, player_id, completed_at, statistics)
                VALUES (${record.sessionId}, ${record.questionerType}, ${record.playerName},
                        ${record.playerId ?? absent}, ${record.completedAt}, ${JSON.stringify(record.statistics)})
                ON CONFLICT (session_id) DO UPDATE
                    SET completed_at = EXCLUDED.completed_at,
                        statistics = EXCLUDED.statistics,
                        player_id = EXCLUDED.player_id
            `;
        } catch (error) {
            this.#logger.error(`[results] save fell back to memory: ${error.message}`);
        }
    }

    async findById(sessionId) {
        try {
            const rows = await this.#sql`SELECT * FROM results WHERE session_id = ${sessionId}`;
            return rows.length > 0 ? toRecord(rows[0]) : absent;
        } catch (error) {
            this.#logger.error(`[results] read fell back to memory: ${error.message}`);
            return this.#fallback.findById(sessionId);
        }
    }

    /**
    Moves a browser's finished sittings onto an account. QUIZ-136.
    */
    async reassign(fromPlayerId, toPlayerId) {
        await this.#fallback.reassign(fromPlayerId, toPlayerId);
        try {
            await this.#sql`
                UPDATE results SET player_id = ${toPlayerId} WHERE player_id = ${fromPlayerId}
            `;
        } catch (error) {
            this.#logger.error(`[results] reassign failed: ${error.message}`);
        }
    }

    /**
    Deletes a player's finished sittings. QUIZ-138.
    */
    async forgetPlayer(playerId) {
        await this.#fallback.forgetPlayer(playerId);
        try {
            await this.#sql`DELETE FROM results WHERE player_id = ${playerId}`;
        } catch (error) {
            this.#logger.error(`[results] forget failed: ${error.message}`);
        }
    }

    async findAll(filter) {
        const [where, values] = whereClause(filter);
        try {
            const rows = await this.#sql.query(
                `SELECT * FROM results ${where} ORDER BY completed_at DESC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
                [...values, filter.limit, filter.offset]
            );
            return rows.map(row => toRecord(row));
        } catch (error) {
            this.#logger.error(`[results] list fell back to memory: ${error.message}`);
            return this.#fallback.findAll(filter);
        }
    }
}

/**
Builds the WHERE for the filters the caller supplied, as placeholders rather
than literals. The tagged template cannot express an optional condition.
*/
function whereClause({ questionerType, playerName, playerId, from, to }) {
    const conditions = [];
    const values = [];
    const add = (sql, value) => {
        values.push(value);
        conditions.push(`${sql} $${values.length}`);
    };

    if (questionerType) {add('questioner_type =', questionerType);}
    if (playerName) {add('player_name =', playerName);}
    if (playerId) {add('player_id =', playerId);}
    if (from) {add('completed_at >=', from);}
    if (to) {add('completed_at <=', to);}

    return [conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '', values];
}

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createResultsRepository({ logger } = {}) {
    return process.env.DATABASE_URL ? new PostgresResultsRepository({ logger }) : new InMemoryResultsRepository();
}

module.exports = { InMemoryResultsRepository, PostgresResultsRepository, createResultsRepository };
