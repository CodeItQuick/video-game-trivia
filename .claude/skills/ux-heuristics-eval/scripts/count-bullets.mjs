#!/usr/bin/env node
// The compress-mode gate. Checks that a SKILL.md body holds only bullets, headings
// and blank lines, with at most 40 bullets. With --against <full SKILL.md>, also
// checks that the description is unchanged and that every references/*.md the full
// skill names is still named. Exits 1 on any failure.
// Usage: node count-bullets.mjs <SKILL.md> [--against <full SKILL.md>]
import { readFileSync } from 'node:fs';

const MAX_BULLETS = 40;
const [file, flag, fullFile] = process.argv.slice(2);
if (!file || (flag && (flag !== '--against' || !fullFile))) {
    console.error('Usage: node count-bullets.mjs <SKILL.md> [--against <full SKILL.md>]');
    process.exit(1);
}

const split = (text) => {
    const match = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    return match ? { front: match[1], body: match[2] } : { front: '', body: text };
};
const descriptionOf = (front) => front.match(/^description:\s*(.*)$/m)?.[1];
const referencesOf = (text) => new Set(text.match(/references\/[\w-]+\.md/g) ?? []);

const text = readFileSync(file, 'utf8');
const { front, body } = split(text);
const failures = [];
if (!/^name:/m.test(front)) failures.push('frontmatter has no name');
if (!descriptionOf(front)) failures.push('frontmatter has no description');

const lines = body.split('\n');
const bullets = lines.filter((line) => /^\s*[-*] /.test(line)).length;
lines.forEach((line, i) => {
    if (line.trim() !== '' && !/^#{1,6} /.test(line) && !/^\s*[-*] /.test(line)) {
        failures.push(`body line ${i + 1} is not a bullet, a heading or blank: ${line.slice(0, 60)}`);
    }
});
if (bullets > MAX_BULLETS) failures.push(`${bullets} bullets, the maximum is ${MAX_BULLETS}`);

if (fullFile) {
    const full = readFileSync(fullFile, 'utf8');
    if (descriptionOf(split(full).front) !== descriptionOf(front)) failures.push('description differs from the full skill');
    const named = referencesOf(text);
    for (const ref of referencesOf(full)) if (!named.has(ref)) failures.push(`${ref} is no longer named`);
}

console.log(`${bullets} bullets in ${file}`);
failures.forEach((failure) => console.log(`FAIL ${failure}`));
process.exit(failures.length ? 1 : 0);
