import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { rubricProblems } from '../../.claude/skills/reviewing-question-clarity/scripts/score-reviews.mjs';

const FOLDER = path.join(import.meta.dirname, '../../docs/question-quality');
const rubric = JSON.parse(readFileSync(path.join(FOLDER, 'rubric.json'), 'utf8'));
const page = readFileSync(path.join(FOLDER, 'rubric.md'), 'utf8').replaceAll('\r\n', '\n');

describe('the scoring rubric', () => {
    it('gives 100 points in total, and one dimension to each category', () => {
        expect(rubricProblems(rubric)).toEqual([]);
    });

    it('has the same version and the same points on its page', () => {
        const headings = page.matchAll(/^## (.+): (\d+) points$/gm).map(([, name, points]) => ({ name, points: Number(points) })).toArray();

        expect(page).toContain(`Version: \`${rubric.version}\``);
        expect(headings).toEqual(rubric.dimensions.map(({ name, points }) => ({ name, points })));
    });

    it('defines each dimension with a poor, an acceptable and an excellent example', () => {
        const sections = page.split(/^## (?=.+ points$)/m).slice(1);
        const levels = sections.map(section => section.matchAll(/^- \*\*(\w+):\*\*/gm).map(match => match[1]).toArray());

        expect(levels).toEqual(rubric.dimensions.map(() => ['Poor', 'Acceptable', 'Excellent']));
    });
});
