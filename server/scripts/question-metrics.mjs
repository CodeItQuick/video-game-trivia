// QUIZ-1245. Prints as JSON the metrics of each version of each question, from the answers, the
// displays and the reports of all players. The output names no player and holds no comment. It only
// reads the database. domain/src/question-metrics.ts says what each metric means.
//
//     npm run -s question:metrics
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createAnswerHistory } = require('../src/answer-history.js');
const { questionMetrics } = require('../src/domain/dist/question-metrics.js');
const { createLearnerStore } = require('../src/learner-store.js');

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set. Run `vercel env pull` first.');
    process.exit(1);
}

const [history, reports] = await Promise.all([createAnswerHistory().everyone(), createLearnerStore().reports()]);
console.log(JSON.stringify(questionMetrics({ ...history, reports }), undefined, 2));
