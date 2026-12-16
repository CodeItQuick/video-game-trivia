#!/usr/bin/env node
// Lists the ids of the strong and moderate claims of one area that key a
// question and sit in no lesson. check-lessons.ts prints only a count,
// and only for an area that already has a lesson (decision log, line 1).
// Usage: npm run claims-without-lesson -- <area>   (in domain/)
import { claimsWithoutLesson } from './checks/lesson-check.js';
import { allLessons } from '../src/lessons/index.js';
import { citationsByStem } from '../src/generated/practice-citations.js';

const area = process.argv[2];
if (!area) {
    console.error('Usage: npm run claims-without-lesson -- <area>, for example agentic_coding');
    process.exit(2);
}

const ids = claimsWithoutLesson(allLessons, citationsByStem, area);
if (ids.length === 0) {
    const message = `${area}: no strong or moderate key claim without a lesson. Check the area name.`;
    console.error(message);
    process.exit(1);
}
for (const id of ids) {console.log(id);}
const summary = `${area}: ${ids.length} claims have no lesson`;
console.log(summary);
