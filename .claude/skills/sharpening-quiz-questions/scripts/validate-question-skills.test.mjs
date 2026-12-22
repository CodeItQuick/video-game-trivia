import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assessmentTypeProblems, checkSkill, QUESTION_SKILLS } from './validate-question-skills.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, 'validate-question-skills.mjs');
const TYPE_EXAMPLES = join(HERE, '..', 'examples', 'assessment-types.ts');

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

const TYPE_LIST = `export const ASSESSMENT_TYPES: readonly string[] = [
    'diagnosis',
    'prediction',
];
`;
const TYPE_SECTIONS = '# Types\n\n## `diagnosis`\n\n## `prediction`\n\n## When a claim is necessary\n';
const DIAGNOSIS = "            assessmentType: 'diagnosis',\n";
const PREDICTION = "            assessmentType: 'prediction',\n";
const SIX_EXAMPLES = DIAGNOSIS.repeat(3) + PREDICTION.repeat(3);

/** Writes the type list, the reference file and the examples, with two types that agree unless a test changes one. */
function writeTypes(root, { list = TYPE_LIST, sections = TYPE_SECTIONS, examples = SIX_EXAMPLES } = {}) {
    write(root, 'domain/src/question-intent.ts', list);
    write(root, '.claude/skills/sharpening-quiz-questions/references/assessment-types.md', sections);
    write(root, '.claude/skills/sharpening-quiz-questions/examples/assessment-types.ts', examples);
    return root;
}

/** A repository where each question skill is a valid one. */
function repoWithEachQuestionSkill() {
    const root = writeTypes(repoWith(VALID));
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

test('a type with a section and three examples has no problem', () => {
    const root = writeTypes(repoWith(VALID));

    assert.deepEqual(assessmentTypeProblems(root), []);
});

test('a new type of the list with no section and no example is two problems', () => {
    const root = writeTypes(repoWith(VALID), { list: TYPE_LIST.replace("    'prediction',", "    'prediction',\n    'estimation',") });

    assert.deepEqual(assessmentTypeProblems(root), [
        '.claude/skills/sharpening-quiz-questions/references/assessment-types.md: has no section for the type estimation',
        '.claude/skills/sharpening-quiz-questions/examples/assessment-types.ts: has 0 example(s) of the type estimation, and 3 are necessary',
    ]);
});

test('a type with two examples is a problem', () => {
    const root = writeTypes(repoWith(VALID), { examples: DIAGNOSIS.repeat(2) + PREDICTION.repeat(3) });

    assert.deepEqual(assessmentTypeProblems(root), [
        '.claude/skills/sharpening-quiz-questions/examples/assessment-types.ts: has 2 example(s) of the type diagnosis, and 3 are necessary',
    ]);
});

test('a type that left the list is a problem in the reference file and in the examples', () => {
    const root = writeTypes(repoWith(VALID), { list: TYPE_LIST.replace("    'prediction',\n", '') });

    assert.deepEqual(assessmentTypeProblems(root), [
        '.claude/skills/sharpening-quiz-questions/references/assessment-types.md: has a section for prediction, which is not in domain/src/question-intent.ts',
        '.claude/skills/sharpening-quiz-questions/examples/assessment-types.ts: has an example of prediction, which is not in domain/src/question-intent.ts',
    ]);
});

test('a type list that the script cannot read is a problem', () => {
    const root = writeTypes(repoWith(VALID), { list: 'export const OTHER = [];\n' });

    assert.deepEqual(assessmentTypeProblems(root), [
        'domain/src/question-intent.ts: has no ASSESSMENT_TYPES list that this script can read',
    ]);
});

test('a repository with no type files names each absent file', () => {
    const root = repoWith(VALID);

    assert.deepEqual(assessmentTypeProblems(root), [
        'domain/src/question-intent.ts: does not exist',
        '.claude/skills/sharpening-quiz-questions/references/assessment-types.md: does not exist',
        '.claude/skills/sharpening-quiz-questions/examples/assessment-types.ts: does not exist',
    ]);
});

for (const [gate, summary] of [
    ['question-friction.mjs', '0/18 questions flagged, 0 with a warning only, 0 with a recorded exception'],
    ['short-form-stats.mjs', '0/18 questions flagged, 0 with a warning only, 0 with a recorded exception'],
    ['answer-length-stats.mjs', 'when that average is under 10 words): 0/18'],
    ['option-parallelism.mjs', '0/18 questions flagged'],
    ['stem-stats.mjs', '0/18 stems flagged'],
]) {
    test(`${gate} finds no flag in the worked examples of the types`, () => {
        const run = spawnSync(process.execPath, [join(HERE, gate), TYPE_EXAMPLES], { encoding: 'utf8' });

        assert.equal(run.status, 0);
        assert.ok(run.stdout.includes(summary), run.stdout);
    });
}

test('answer-length-stats names the file of a flagged question when the target is a folder', () => {
    const folder = mkdtempSync(join(PARENT, 'length-questions-'));
    const bank = `export default [{ question: 'Which?', a: 'one', b: 'two', c: 'one two three four', e: 'three' }];\n`;
    for (const name of ['junior.ts', 'mid.ts']) writeFileSync(join(folder, name), bank);

    const run = spawnSync(process.execPath, [join(HERE, 'answer-length-stats.mjs'), folder], { encoding: 'utf8' });

    assert.match(run.stdout, /mid\.ts Q1 \[c\]: 4 words/);
});

test('the command exits 0 when each question skill is valid', () => {
    const root = repoWithEachQuestionSkill();

    const run = spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

    assert.equal(run.status, 0);
    assert.equal(run.stdout, '\n6 question skills checked, 0 problem(s)\n');
});

test('the command exits 1 and names the file and the problem', () => {
    const root = repoWith(VALID);

    const run = spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

    assert.equal(run.status, 1);
    assert.equal(run.stdout.split('\n')[0], '.claude/skills/sharpening-quiz-questions/SKILL.md: does not exist');
});
