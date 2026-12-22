import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSkill, QUESTION_SKILLS } from './validate-question-skills.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'validate-question-skills.mjs');

const VALID = `---
name: demo
description: "Use when a bank needs a check: one file for each run."
---

# Demo

Run \`scripts/count.mjs\` on \`domain/src/demo-questions/junior.ts#3\`.
Read \`references/rules.md\` first. The next skill is \`keying-a-bank\`.

\`\`\`
a: 'Runner bug'   b: 'Timing jitter'   c: 'Leftover data'   e: 'Duplicate coverage'
\`\`\`
`;

const PARENT = mkdtempSync(join(tmpdir(), 'question-skills-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

function write(root, path, text) {
    const full = join(root, path);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, text);
}

/** A repository with one skill named demo, and each file that VALID names. */
function repoWith(skillText) {
    const root = mkdtempSync(join(PARENT, 'repo-'));
    write(root, '.claude/skills/demo/SKILL.md', skillText);
    write(root, '.claude/skills/demo/scripts/count.mjs', '');
    write(root, '.claude/skills/demo/references/rules.md', '');
    write(root, '.claude/skills/keying-a-bank/SKILL.md', VALID);
    write(root, 'domain/src/demo-questions/junior.ts', '');
    return root;
}

/** A repository where each question skill is a valid one. */
function repoWithEachQuestionSkill() {
    const root = repoWith(VALID);
    for (const name of QUESTION_SKILLS) {
        write(root, `.claude/skills/${name}/SKILL.md`, VALID.replace('name: demo', `name: ${name}`));
        write(root, `.claude/skills/${name}/scripts/count.mjs`, '');
        write(root, `.claude/skills/${name}/references/rules.md`, '');
    }
    return root;
}

test('a valid skill has no problem', () => {
    const root = repoWith(VALID);

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a description in a multiline string has no problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: >-\n  Use when a bank needs a check: one file.'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a skill with no SKILL.md is a problem', () => {
    const root = repoWith(VALID);

    assert.deepEqual(checkSkill(root, 'absent'), ['.claude/skills/absent/SKILL.md: does not exist']);
});

test('a file with no frontmatter is a problem', () => {
    const root = repoWith('# Demo\n');

    assert.deepEqual(checkSkill(root, 'demo'), ['.claude/skills/demo/SKILL.md: has no YAML frontmatter']);
});

test('frontmatter that is not closed is a problem', () => {
    const root = repoWith('---\nname: demo\ndescription: Use it.\n\n# Demo\n');

    assert.deepEqual(checkSkill(root, 'demo'), ['.claude/skills/demo/SKILL.md: has frontmatter that is not closed']);
});

test('frontmatter with no name is a problem', () => {
    const root = repoWith(VALID.replace('name: demo\n', ''));

    assert.deepEqual(checkSkill(root, 'demo'), ['.claude/skills/demo/SKILL.md: frontmatter has no name']);
});

test('frontmatter with no description is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*\n/, ''));

    assert.deepEqual(checkSkill(root, 'demo'), ['.claude/skills/demo/SKILL.md: frontmatter has no description']);
});

test('a description with a colon and no quotes is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: Use when a bank needs a check: one file.'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: description has the special YAML character ": " and is not quoted or a multiline string',
    ]);
});

test('a description with a quote that is not closed is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: "Use when a bank needs a check.'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: description starts with a quote that is not closed',
    ]);
});

test('a script that does not exist is a problem', () => {
    const root = repoWith(VALID.replace('scripts/count.mjs', 'scripts/gone.mjs'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names scripts/gone.mjs, which does not exist',
    ]);
});

test('a script named without its folder, in no scripts folder, is a problem', () => {
    const root = repoWith(VALID.replace('`scripts/count.mjs`', '`gone.mjs`'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names the script gone.mjs, which no scripts folder holds',
    ]);
});

test('a document that does not exist is a problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'references/gone.md'));

    assert.deepEqual(checkSkill(root, 'demo'), ['.claude/skills/demo/SKILL.md: names references/gone.md, which does not exist']);
});

test('a skill that does not exist is a problem', () => {
    const root = repoWith(VALID.replace('keying-a-bank', 'keying-a-gone-bank'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names the skill keying-a-gone-bank, which does not exist',
    ]);
});

test('a skill that a ticket makes later is not a problem', () => {
    const root = repoWith(VALID.replace('keying-a-bank', 'reviewing-question-clarity'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a path with a placeholder is not checked', () => {
    const root = repoWith(VALID.replace('scripts/count.mjs', 'docs/research/practice/<area>.md'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a worked example with the slot d is a problem', () => {
    const root = repoWith(VALID.replace("e: 'Duplicate coverage'", "d: 'Overlapping assertions'"));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: line 12 shows the answer slot d, which the app never displays',
    ]);
});

test('the command exits 0 when each question skill is valid', () => {
    const root = repoWithEachQuestionSkill();

    const run = spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

    assert.equal(run.status, 0);
    assert.equal(run.stdout, '\n5 question skills checked, 0 problem(s)\n');
});

test('the command exits 1 and names the file and the problem', () => {
    const root = repoWith(VALID);

    const run = spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

    assert.equal(run.status, 1);
    assert.equal(run.stdout.split('\n')[0], '.claude/skills/sharpening-quiz-questions/SKILL.md: does not exist');
});
