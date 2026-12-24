import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import { byCodeUnit } from './support/sorting.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const {
    EXPECTED,
    expectedColumns,
    missingColumns,
    checkSchema
} = require('../src/schema-check');

/**
A stand-in for the Neon client that answers `information_schema.columns` from
a list of `table.column` names. QUIZ-142.
*/
function databaseHolding(columns) {
    const rows = () => columns.map(name => {
        const [table_name, column_name] = name.split('.', 2);
        return { table_name, column_name };
    });
    return {
        query: async () => rows()
    };
}

/**
A database that cannot be reached at all, which is not a schema fault.
*/
function unreachableDatabase() {
    return { query: async () => { throw new Error('fetch failed'); } };
}

/**
Collects what the server logged, so a test can assert on the words.
*/
function recordingLogger() {
    const lines = [];
    return { lines, error: line => { lines.push(line); } };
}

const ONE_TABLE = { results: { '001_results.sql': ['session_id', 'statistics'] } };

describe('expectedColumns', () => {
    it('names the migration that adds each column', () => {
        const columns = expectedColumns(ONE_TABLE);
        expect(columns).toEqual([
            { table: 'results', column: 'session_id', migration: '001_results.sql' },
            { table: 'results', column: 'statistics', migration: '001_results.sql' }
        ]);
    });

    // QUIZ-157. score_histogram is deliberately absent: nothing reads or writes
    // it since QUIZ-156, and migration 009 drops it.
    it('covers every table the server writes to', () => {
        const columns = expectedColumns();
        const tableNames = columns.map(entry => entry.table);
        const tables = [...new Set(tableNames)];

        const sortedTables = tables.toSorted(byCodeUnit);
        expect(sortedTables).toEqual([
            'answer_event', 'answered_questions', 'branch_progress', 'learner_settings', 'lesson_progress', 'player_tier',
            'practice_session', 'question_display', 'question_report', 'results', 'sessions', 'topic_pass', 'users'
        ]);
    });
});

describe('missingColumns', () => {
    it('finds nothing when the database holds every expected column', async () => {
        const database = databaseHolding(['results.session_id', 'results.statistics']);

        const missing = await missingColumns(database, ONE_TABLE);
        expect(missing).toEqual([]);
    });

    it('reports the column QUIZ-110 shipped without its migration', async () => {
        const database = databaseHolding([
            'results.session_id', 'results.questioner_type', 'results.player_name',
            'results.completed_at', 'results.statistics'
        ]);

        const missing = await missingColumns(database, {
            results: EXPECTED.results
        });

        expect(missing).toEqual([
            { table: 'results', column: 'player_id', migration: '007_results_player_id.sql' }
        ]);
    });

    it('reports every column of a table that does not exist at all', async () => {
        const emptyDatabase = databaseHolding([]);
        const missing = await missingColumns(emptyDatabase, ONE_TABLE);

        const absent = missing.map(entry => entry.column);
        expect(absent).toEqual(['session_id', 'statistics']);
    });
});

describe('checkSchema', () => {
    it('says nothing when the schema matches the code', async () => {
        const logger = recordingLogger();
        const columns = expectedColumns();
        const names = columns.map(({ table, column }) => `${table}.${column}`);
        const database = databaseHolding(names);

        const missing = await checkSchema({ sql: database, logger });
        expect(missing).toEqual([]);
        expect(logger.lines).toEqual([]);
    });

    it('names the missing column and the migration that adds it', async () => {
        const logger = recordingLogger();
        const columns = expectedColumns();
        const kept = columns.filter(({ column }) => column !== 'player_id');
        const names = kept.map(({ table, column }) => `${table}.${column}`);
        const database = databaseHolding(names);

        await checkSchema({ sql: database, logger });

        expect(logger.lines).toHaveLength(1);
        expect(logger.lines[0]).toContain('results.player_id');
        expect(logger.lines[0]).toContain('007_results_player_id.sql');
        expect(logger.lines[0]).toContain('npm run migrate');
    });

    it('warns rather than throwing, so a boot is never blocked by it', async () => {
        const logger = recordingLogger();

        const emptyDatabase = databaseHolding([]);
        const missing = await checkSchema({ sql: emptyDatabase, logger });

        // An empty database lacks every expected column (schema-check.js:64).
        const everyExpectedColumn = expectedColumns();
        expect(missing).toEqual(everyExpectedColumn);
        expect(logger.lines).toHaveLength(1);
    });

    it('reports no drift when the database cannot be reached', async () => {
        const logger = recordingLogger();

        const database = unreachableDatabase();
        const missing = await checkSchema({ sql: database, logger });
        expect(missing).toEqual([]);
        expect(logger.lines[0]).toContain('could not be checked');
    });

    it('does nothing at all when there is no database configured', async () => {
        const logger = recordingLogger();

        const missing = await checkSchema({ logger, connectionString: '' });
        expect(missing).toEqual([]);
        expect(logger.lines).toEqual([]);
    });
});
