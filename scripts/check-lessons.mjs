#!/usr/bin/env node
// Fails the domain build when a lesson breaks the design rules (QUIZ-543),
// and reports the claims of each lesson area that no lesson teaches.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../server/src/domain/dist');
const { lessonProblems, oldFormatProblems, claimsWithoutLesson } = require(path.join(dist, 'lessons/lesson-check.js'));
const { allLessons } = require(path.join(dist, 'lessons/index.js'));
const { citationsByStem } = require(path.join(dist, 'generated/practice-citations.js'));

const problems = [...lessonProblems(allLessons, citationsByStem), ...oldFormatProblems(allLessons)];
for (const problem of problems) console.error(problem);

for (const area of new Set(allLessons.map(l => l.area))) {
    console.log(`${area}: ${claimsWithoutLesson(allLessons, citationsByStem, area).length} claims have no lesson`);
}

if (problems.length > 0) process.exit(1);
