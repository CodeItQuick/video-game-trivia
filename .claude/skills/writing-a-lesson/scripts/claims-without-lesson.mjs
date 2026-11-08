#!/usr/bin/env node
// Lists the ids of the strong and moderate claims of one area that key a
// question and sit in no lesson. scripts/check-lessons.mjs prints only a count,
// and only for an area that already has a lesson (decision log, line 1).
// Usage: node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs <area>
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const area = process.argv[2];
if (!area) {
    console.error('Usage: claims-without-lesson.mjs <area>, for example agentic_coding');
    process.exit(2);
}

const require = createRequire(import.meta.url);
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../server/src/domain/dist');
const { claimsWithoutLesson } = require(path.join(dist, 'lessons/lesson-check.js'));
const { allLessons } = require(path.join(dist, 'lessons/index.js'));
const { citationsByStem } = require(path.join(dist, 'generated/practice-citations.js'));

const ids = claimsWithoutLesson(allLessons, citationsByStem, area);
if (ids.length === 0) {
    console.error(`${area}: no strong or moderate key claim without a lesson. Check the area name, or build domain/ first.`);
    process.exit(1);
}
for (const id of ids) console.log(id);
console.log(`${area}: ${ids.length} claims have no lesson`);
