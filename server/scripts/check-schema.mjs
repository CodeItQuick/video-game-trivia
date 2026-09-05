// QUIZ-142. Asks the database whether it holds what the code expects, and says
// which migration to run when it does not.
//
// The same check `app.js` makes at boot, as a command, so "is this database
// migrated?" has an answer that does not require reading a server log. It only
// reads `information_schema`: it writes nothing and applies nothing.
//
// Exits 1 when the schema is behind, so a deploy step can gate on it.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { checkSchema } = require('../src/schema-check.js');

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set. Run `vercel env pull` first.');
    process.exit(1);
}

const missing = await checkSchema({ logger: console });

if (missing.length === 0) {
    console.log('[schema] up to date with the code.');
    process.exit(0);
}

process.exit(1);
