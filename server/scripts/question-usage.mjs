// QUIZ-1249. Prints as JSON how often each question was shown, and how many defects the players
// reported on it, by the key of the question. It holds no player and no comment. Give it to
// `domain/scripts/rank-questions.mjs --usage`. It only reads the database.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createAnswerHistory } = require('../src/answer-history.js');
const { createLearnerStore, defectCounts } = require('../src/learner-store.js');

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set. Run `vercel env pull` first.');
    process.exit(1);
}

const [displays, reports] = await Promise.all([createAnswerHistory().displayCounts(), createLearnerStore().reports()]);
console.log(JSON.stringify({ displays, reports: defectCounts(reports) }, undefined, 2));
