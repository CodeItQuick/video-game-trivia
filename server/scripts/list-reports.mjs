// QUIZ-1178. Prints the reported questions, the ones with the most defects first.
// Run it with `npm run list:reports` in server/.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createLearnerStore, rankedReports } = require('../src/learner-store.js');

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set. Run `vercel env pull` first.');
    process.exit(1);
}

const ranked = rankedReports(await createLearnerStore().reports());
if (ranked.length === 0) {console.log('No reports.');}
for (const question of ranked) {
    console.log(`\n${question.reports.length} × [${[question.questionerType, question.topic].filter(Boolean).join(' · ')}] ${question.questionText}`);
    // A player wrote the comment. Escaped, it cannot forge a line or move the cursor.
    for (const report of question.reports) {
        console.log(`  ${report.reportedAt.slice(0, 10)} ${report.reason}${report.comment ? `: ${JSON.stringify(report.comment)}` : ''}`);
    }
}
