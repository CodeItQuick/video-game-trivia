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
        const record = this.#records.get(sessionId) ?? absent;
        return record;
    }

    async findAll(filter) {
        const records = this.#records.values();
        const matching = records.filter(record => {
            const isMatching = isMatch(record, filter);
            return isMatching;
        });
        const matchingList = matching.toArray();
        const newestFirst = matchingList.toSorted((older, newer) => {
            const order = newer.completedAt.localeCompare(older.completedAt);
            return order;
        });
        const end = filter.offset + filter.limit;
        const page = newestFirst.slice(filter.offset, end);
        return page;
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
    const completedAt = row.completed_at.toISOString();
    return {
        sessionId: row.session_id,
        questionerType: row.questioner_type,
        playerName: row.player_name,
        // Null on every row written before QUIZ-110, and on a visitor with no id.
        playerId: row.player_id ?? absent,
        completedAt,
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
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = neon(databaseUrl);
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
            const failure = `[results] save fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    async findById(sessionId) {
        try {
            const rows = await this.#sql`SELECT * FROM results WHERE session_id = ${sessionId}`;
            if (rows.length === 0) {
                return absent;
            }
            const record = toRecord(rows[0]);
            return record;
        } catch (error) {
            const failure = `[results] read fell back to memory: ${error.message}`;
            this.#logger.error(failure);
            const rememberedRecord = this.#fallback.findById(sessionId);
            return rememberedRecord;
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
            const failure = `[results] reassign failed: ${error.message}`;
            this.#logger.error(failure);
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
            const failure = `[results] forget failed: ${error.message}`;
            this.#logger.error(failure);
            // QUIZ-1193. A reset must know that rows are left.
            return false;
        }
    }

    async findAll(filter) {
        const [where, values] = whereClause(filter);
        try {
            const limitPosition = values.length + 1;
            const offsetPosition = values.length + 2;
            const query = `SELECT * FROM results ${where} ORDER BY completed_at DESC LIMIT $${limitPosition} OFFSET $${offsetPosition}`;
            const rows = await this.#sql.query(query, [...values, filter.limit, filter.offset]);
            const records = rows.map(row => toRecord(row));
            return records;
        } catch (error) {
            const failure = `[results] list fell back to memory: ${error.message}`;
            this.#logger.error(failure);
            const rememberedRecords = this.#fallback.findAll(filter);
            return rememberedRecords;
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
        const condition = `${sql} $${values.length}`;
        conditions.push(condition);
    };

    if (questionerType) {add('questioner_type =', questionerType);}
    if (playerName) {add('player_name =', playerName);}
    if (playerId) {add('player_id =', playerId);}
    if (from) {add('completed_at >=', from);}
    if (to) {add('completed_at <=', to);}

    const joinedConditions = conditions.join(' AND ');
    const where = conditions.length > 0 ? `WHERE ${joinedConditions}` : '';
    return [where, values];
}

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createResultsRepository({ logger } = {}) {
    if (!process.env.DATABASE_URL) {
        const memoryRepository = new InMemoryResultsRepository();
        return memoryRepository;
    }
    const postgresRepository = new PostgresResultsRepository({ logger });
    return postgresRepository;
}

module.exports = { InMemoryResultsRepository, PostgresResultsRepository, createResultsRepository };
