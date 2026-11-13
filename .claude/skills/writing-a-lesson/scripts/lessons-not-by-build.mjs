#!/usr/bin/env node
// Lists the ids of the lessons that are not in the build order of E50: no
// `findings`, or no `order`. The E51 rollout ends when this prints 0.
// Reads the built output, so build domain/ first.
// Usage: node .claude/skills/writing-a-lesson/scripts/lessons-not-by-build.mjs [area]
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const area = process.argv[2];
const require = createRequire(import.meta.url);
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../server/src/domain/dist');
const { allLessons } = require(path.join(dist, 'lessons/index.js'));

const lessons = allLessons.filter(lesson => !area || lesson.area === area);
const old = lessons.filter(lesson => !lesson.findings || !lesson.order);
for (const lesson of old) console.log(`${lesson.area}\t${lesson.id}`);
console.log(`${old.length} of ${lessons.length} lessons are not in the build order`);
