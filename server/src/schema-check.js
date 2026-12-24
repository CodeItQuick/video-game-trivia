const { neon } = require('@neondatabase/serverless');

/**
What the code expects the database to hold, and which migration puts it
there. QUIZ-142.

QUIZ-110 shipped the code that writes `results.player_id` and the migration
that adds the column in the same commit. Nothing applies migrations, so every
finished sitting failed its INSERT, fell back to memory, and was lost when
the process ended. The app looked healthy the whole time, because the
in-memory copy answered every read.

This list is the thing that makes that loud. It is written by hand rather
than parsed out of `server/migrations/*.sql`: parsing would keep itself in
step automatically and would therefore agree with a migration that was never
run, which is the failure being guarded against.

It holds what the code needs, not everything the schema has. `score_histogram`
left this list with QUIZ-156, which stopped reading and writing it, and
migration 009 drops the table itself.
*/
const EXPECTED = {
    results: {
        '001_results.sql': ['session_id', 'questioner_type', 'player_name', 'completed_at', 'statistics'],
        '007_results_player_id.sql': ['player_id']
    },
    sessions: {
        '002_sessions.sql': ['session_id', 'snapshot', 'updated_at']
    },
    answered_questions: {
        '003_answered_questions.sql': ['player_id', 'questioner_type', 'question_key', 'answered_at'],
        '006_answered_questions_correct.sql': ['correct']
    },
    player_tier: {
        '004_player_tier.sql': ['player_id', 'questioner_type', 'tier', 'reached_at']
    },
    branch_progress: {
        '008_branch_progress.sql': ['player_id', 'questioner_type', 'progress', 'completed_at']
    },
    lesson_progress: {
        '010_lesson_progress.sql': ['player_id', 'lesson_id', 'started_at', 'completed_at'],
        '019_lesson_last_step.sql': ['last_step', 'visited_at']
    },
    topic_pass: {
        '011_topic_pass.sql': ['player_id', 'questioner_type', 'topic', 'passed_at']
    },
    users: {
        '012_users.sql': ['player_id', 'stripe_customer_id', 'subscription_status', 'current_period_end', 'created_at', 'updated_at'],
        '013_users_last_event.sql': ['last_event_at'],
        '014_users_subscription_id.sql': ['subscription_id']
    },
    answer_event: {
        '015_answer_event.sql': [
            'id', 'player_id', 'session_id', 'questioner_type', 'question_key', 'claim_id', 'topic', 'question_text',
            'setup', 'chosen_answer', 'correct_answer', 'is_correct', 'source', 'answered_at'
        ],
        '021_answer_order_and_time.sql': ['answer_order', 'active_ms']
    },
    question_display: {
        '021_answer_order_and_time.sql': ['player_id', 'session_id', 'questioner_type', 'question_key', 'displayed_at']
    },
    practice_session: {
        '016_practice_session.sql': ['session_id', 'player_id', 'mode', 'items', 'created_at']
    },
    learner_settings: {
        '017_learner_settings.sql': ['player_id', 'settings', 'updated_at']
    },
    question_report: {
        '018_question_report.sql': ['player_id', 'questioner_type', 'question_key', 'question_text', 'reason', 'comment', 'reported_at'],
        '020_question_report_topic.sql': ['topic']
    }
};

/**
Every expected column, flattened to `{ table, column, migration }`.
*/
function expectedColumns(expected = EXPECTED) {
    const tableEntries = Object.entries(expected);
    const allColumns = tableEntries.flatMap(([table, byMigration]) => {
        const migrationEntries = Object.entries(byMigration);
        const tableColumns = migrationEntries.flatMap(([migration, columns]) => {
            const migrationColumns = columns.map(column => ({ table, column, migration }));
            return migrationColumns;
        });
        return tableColumns;
    });
    return allColumns;
}

/**
The expected columns the database does not have.

A table that is missing entirely reports every one of its columns, which
names the migration that creates it rather than leaving the reader to infer
it from a table name.
*/
async function missingColumns(sql, expected = EXPECTED) {
    const tables = Object.keys(expected);
    const rows = await sql.query(
        `SELECT table_name, column_name FROM information_schema.columns WHERE table_name = ANY($1)`,
        [tables]
    );

    const presentKeys = rows.map(row => `${row.table_name}.${row.column_name}`);
    const present = new Set(presentKeys);
    const allColumns = expectedColumns(expected);
    const missing = allColumns.filter(({ table, column }) => {
        const columnKey = `${table}.${column}`;
        const isPresent = present.has(columnKey);
        return !isPresent;
    });
    return missing;
}

/**
Says once, at boot, when the schema is behind the code. QUIZ-142.

It warns and returns rather than refusing to boot. A sitting does not need
the database: `createResultsRepository` answers an in-memory store when
DATABASE_URL is absent, and every quiz plays through. Refusing to boot would
turn a durability fault into a total outage, and the fault on 2026-08-31 was
never that the app kept serving. It was that nothing said anything.

Answers the missing columns, so a caller can assert on them.
*/
async function checkSchema({ sql, logger = console, connectionString } = {}) {
    const url = connectionString ?? process.env.DATABASE_URL;
    if (!sql && !url) {return [];}

    const client = sql ?? neon(url);

    let missing;
    try {
        missing = await missingColumns(client);
    } catch (error) {
        // An unreachable database is not a schema fault. The repositories
        // already fall back per call and log it there, so this stays quiet
        // rather than reporting a drift it never managed to look for.
        const failure = `[schema] could not be checked: ${error.message}`;
        logger.error(failure);
        return [];
    }

    if (missing.length === 0) {return [];}

    const missingMigrations = missing.map(({ migration }) => migration);
    const uniqueMigrations = new Set(missingMigrations);
    const migrationList = [...uniqueMigrations];
    const migrations = migrationList.toSorted((left, right) => {
        const isAfter = left > right;
        const isBefore = left < right;
        const order = Number(isAfter) - Number(isBefore);
        return order;
    });
    const columnNames = missing.map(({ table, column }) => `${table}.${column}`);
    const columns = columnNames.join(', ');
    const migrationNames = migrations.join(', ');
    const warning =
        `[schema] DATABASE IS BEHIND THE CODE. Missing: ${columns}. ` +
        `Run \`npm run migrate\` in server/ to apply ${migrationNames}. ` +
        `Until then every write to these tables falls back to memory and is lost when the process ends.`;

    logger.error(warning);

    return missing;
}

module.exports = { EXPECTED, expectedColumns, missingColumns, checkSchema };
