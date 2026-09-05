// QUIZ-027. Applies every .sql file in server/migrations, in name order.
// Deliberately not a migration framework: QUIZ-045 owns that once schema
// changes need ordering, rollback and a record of what already ran.
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';

const migrations = join(dirname(fileURLToPath(import.meta.url)), '..', 'migrations');

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set. Run `vercel env pull` first.');
    process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const all = (await readdir(migrations)).filter(name => name.endsWith('.sql')).sort();

// QUIZ-157. An argument selects migrations by name prefix, so one can be applied
// on its own: `npm run migrate -- 008`.
//
// Every migration up to 007 is additive and re-runnable, and 009 drops a table.
// Applying the whole directory to pick up one new additive migration means
// running the destructive one too, which is not a choice anybody should make by
// accident.
const wanted = process.argv.slice(2);
const files = wanted.length === 0
    ? all
    : all.filter(name => wanted.some(prefix => name.startsWith(prefix)));

if (files.length === 0) {
    console.error(wanted.length
        ? `No migration matches ${wanted.join(', ')}. Have: ${all.join(', ')}`
        : 'No migrations found.');
    process.exit(1);
}

const destructive = files.filter(name => /drop/i.test(name));
if (destructive.length > 0) {
    console.log(`About to apply ${destructive.length} migration(s) that DROP data: ${destructive.join(', ')}`);
}

// The HTTP driver rejects a multi-statement string, so each file is split.
// ponytail: splits on `;`, which breaks on a semicolon inside a string literal
// or a function body. Move to a real client if a migration ever needs one.
function statements(text) {
    return text.split(';').map(statement => statement.trim()).filter(Boolean);
}

for (const file of files) {
    for (const statement of statements(await readFile(join(migrations, file), 'utf8'))) {
        await sql.query(statement);
    }
    console.log(`applied ${file}`);
}
