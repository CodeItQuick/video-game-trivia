#!/usr/bin/env node
// Fails the domain build when a lesson breaks the design rules (QUIZ-543),
// and reports the claims of each lesson area that no lesson teaches.
// It reads domain/src through ts-node, not the compiled dist (QUIZ-879).
import { lessonProblems, claimsWithoutLesson } from './checks/lesson-check.js';
import { allLessons } from '../src/lessons/index.js';
import { citationsByStem } from '../src/generated/practice-citations.js';

const problems = lessonProblems(allLessons, citationsByStem);
for (const problem of problems) console.error(problem);

const areas = new Set(allLessons.map(l => l.area));
for (const area of areas) {
    console.log(`${area}: ${claimsWithoutLesson(allLessons, citationsByStem, area).length} claims have no lesson`);
}

if (problems.length > 0) process.exit(1);
