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

test('a double quote inside a double-quoted value is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: "Use when a "bank" needs it."'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: description has text after its closing quote',
    ]);
});

test('a single quote inside a single-quoted value is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: \'Use when a bank\'s owner asks.\''));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: description has text after its closing quote',
    ]);
});

test('two name keys are a problem', () => {
    const root = repoWith(VALID.replace('name: demo', 'name: demo\nname: other'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: frontmatter has the key name more than one time',
    ]);
});

test('a quote that the next line does not close is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: "Use when a bank\n  needs a check.'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: description starts with a quote that is not closed',
    ]);
});

test('an empty quoted description is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: ""'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: frontmatter has no description',
    ]);
});

test('a multiline description with no text is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: >-'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: frontmatter has no description',
    ]);
});

test('a quoted description on two lines has no problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: "Use when a bank\n  needs a check: one file."'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a comment after a value has no problem', () => {
    const root = repoWith(VALID.replace('name: demo', 'name: demo # the folder name'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a comment after a quoted description has no problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: "Use when a bank needs a check." # one line'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a nested metadata key has no problem', () => {
    const root = repoWith(VALID.replace('name: demo', 'name: demo\nmetadata:\n  author: team\n  version: 1'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a flow list has no problem', () => {
    const root = repoWith(VALID.replace('name: demo', 'name: demo\nallowed-tools: [Read, "Grep"]'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a flow list with a space before each comma that does not close is read in a short time', () => {
    const list = `[${Array.from({ length: 26 }, () => 'a').join(' , ')} {`;
    const root = repoWith(VALID.replace('name: demo', `name: demo\nallowed-tools: ${list}`));
    const start = performance.now();

    checkSkill(root, 'demo');

    assert.ok(performance.now() - start < 500);
});

test('a value that is only a dash is a problem', () => {
    const root = repoWith(VALID.replace('name: demo', 'name: demo\nlicense: -'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: license has the special YAML character - and is not quoted or a multiline string',
    ]);
});

test('a description with a number sign after a space and no quotes is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: Use when issue #5 is open.'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: description has the special YAML character " #" and is not quoted or a multiline string',
    ]);
});

test('a description that starts with a special character and has no quotes is a problem', () => {
    const root = repoWith(VALID.replace(/description: .*/, 'description: @bank needs a check.'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: description has the special YAML character @ and is not quoted or a multiline string',
    ]);
});

test('an indented frontmatter line before the first key is a problem', () => {
    const root = repoWith(VALID.replace('name: demo', '  stray\nname: demo'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: frontmatter line belongs to no key: "stray"',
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

test('a missing file under examples/ is a problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'examples/gone.ts'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names examples/gone.ts, which does not exist',
    ]);
});

test('a missing file under evals/ is a problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'evals/gone/prompt.md'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names evals/gone/prompt.md, which does not exist',
    ]);
});

test('a missing file under a skill name is a problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'keying-a-bank/scripts/gone.mjs'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names keying-a-bank/scripts/gone.mjs, which does not exist',
    ]);
});

test('a missing file directly under a skill name is a problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'keying-a-bank/gone.md'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names keying-a-bank/gone.md, which does not exist',
    ]);
});

test('a file under a folder that is no skill has no problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'references/rules.md` and `my-notes/gone.md'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a missing file under ./ is a problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', './references/gone.md'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names ./references/gone.md, which does not exist',
    ]);
});

test('a file that exists under a skill name has no problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'keying-a-bank/SKILL.md'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a file that exists under ./ has no problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', './references/rules.md'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a path with an anchor has no problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'references/rules.md#the-first-rule'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a missing file with an anchor is a problem', () => {
    const root = repoWith(VALID.replace('references/rules.md', 'references/gone.md#the-first-rule'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names references/gone.md, which does not exist',
    ]);
});

test('a path before an exclamation mark has no problem', () => {
    const root = repoWith(VALID.replace('`references/rules.md` first.', 'references/rules.md!'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a backticked tag has no problem', () => {
    const root = repoWith(VALID.replace('`keying-a-bank`', '`keying-a-bank`. One tag is `testing-strategy`'));

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('a missing skill with two words before the word skill is a problem', () => {
    const root = repoWith(VALID.replace('`keying-a-bank`', '`keying-a-bank`. Load the `verifying-gone` skill'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names the skill verifying-gone, which does not exist',
    ]);
});

test('a missing skill with two words after the word skill is a problem', () => {
    const root = repoWith(VALID.replace('`keying-a-bank`', '`keying-a-bank`. Load the skill `verifying-gone`'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: names the skill verifying-gone, which does not exist',
    ]);
});

for (const text of ['Skill `verifying-gone`', 'skills `verifying-gone`', 'skill: `verifying-gone`', 'the `verifying-gone` skills']) {
    test(`a missing skill in "${text}" is a problem`, () => {
        const root = repoWith(VALID.replace('`keying-a-bank`', `\`keying-a-bank\`. ${text}`));

        assert.deepEqual(checkSkill(root, 'demo'), [
            '.claude/skills/demo/SKILL.md: names the skill verifying-gone, which does not exist',
        ]);
    });
}

test('a script that only domain/scripts holds has no problem', () => {
    const root = repoWith(VALID.replace('`scripts/count.mjs`', '`question-rules.mjs`'));
    write(root, 'domain/scripts/question-rules.mjs', '');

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

test('a worked example with the slot f is a problem', () => {
    const root = repoWith(VALID.replace("e: 'Duplicate coverage'", "f: 'Overlapping assertions'"));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: line 12 shows the answer slot f, which the app never displays',
    ]);
});

test('a line outside a fence that starts with the slot d has no problem', () => {
    const root = repoWith(`${VALID}\nd: 'Overlapping assertions'\n`);

    assert.deepEqual(checkSkill(root, 'demo'), []);
});

test('the slot d in a tilde fence is a problem', () => {
    const root = repoWith(VALID.replaceAll('```', '~~~').replace("e: 'Dup", "d: 'Dup"));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: line 12 shows the answer slot d, which the app never displays',
    ]);
});

test('the slot d after double-quoted values is a problem', () => {
    const root = repoWith(VALID.replaceAll("'", '"').replace('e: "Dup', 'd: "Dup'));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: line 12 shows the answer slot d, which the app never displays',
    ]);
});

test('the slot d after a comma is a problem', () => {
    const root = repoWith(VALID.replace("   e: 'Duplicate", ", d: 'Duplicate"));

    assert.deepEqual(checkSkill(root, 'demo'), [
        '.claude/skills/demo/SKILL.md: line 12 shows the answer slot d, which the app never displays',
    ]);
});

for (const line of ["{ question: 'Q?', a: 'x', d: 'w' }", String.raw`a: 'It\'s', d: 'x'`, 'a: `x`, d: `y`']) {
    test(`the slot d in ${line} is a problem`, () => {
        const root = repoWith(`${VALID}\n\`\`\`\n${line}\n\`\`\`\n`);

        assert.deepEqual(checkSkill(root, 'demo'), [
            '.claude/skills/demo/SKILL.md: line 16 shows the answer slot d, which the app never displays',
        ]);
    });
}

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
    ['stem-stats.mjs', '0/18 stems with advice'],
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
    assert.equal(run.stdout, '\n7 question skills checked, 0 problem(s)\n');
});

test('the command exits 1 and names the file and the problem', () => {
    const root = repoWith(VALID);

    const run = spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

    assert.equal(run.status, 1);
    assert.equal(run.stdout.split('\n')[0], '.claude/skills/sharpening-quiz-questions/SKILL.md: does not exist');
});

test('the command exits 1 and names the problem inside a skill file', () => {
    const root = repoWithEachQuestionSkill();
    write(root, '.claude/skills/reviewing-question-clarity/SKILL.md', VALID.replace('references/rules.md', 'references/gone.md'));

    const run = spawnSync(process.execPath, [SCRIPT, '--root', root], { encoding: 'utf8' });

    assert.equal(run.status, 1);
    assert.equal(
        run.stdout,
        '.claude/skills/reviewing-question-clarity/SKILL.md: names references/gone.md, which does not exist\n\n7 question skills checked, 1 problem(s)\n',
    );
});

test('the command exits 1 with one line when --root has no value', () => {
    const run = spawnSync(process.execPath, [SCRIPT, '--root'], { encoding: 'utf8' });

    assert.equal(run.status, 1);
    assert.equal(run.stdout, '');
    assert.equal(run.stderr, '--root needs the path of a repository after it\n');
});
