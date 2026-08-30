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
const files = (await readdir(migrations)).filter(name => name.endsWith('.sql')).sort();

for (const file of files) {
    await sql.query(await readFile(join(migrations, file), 'utf8'));
    console.log(`applied ${file}`);
}
