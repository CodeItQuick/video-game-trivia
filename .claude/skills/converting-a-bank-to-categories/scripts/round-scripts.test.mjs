// node --test .claude/skills/converting-a-bank-to-categories/scripts/round-scripts.test.mjs
// The two refusals that matter: a stem another bank owns, and a levelling fix
// below the round's first index. Everything else is a dry run you can read.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, mkdirSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { readBankFile } from '../../../../domain/scripts/read-bank.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..', '..', '..');
const run = (script, args) => spawnSync(process.execPath, [join(HERE, script), ...args], { encoding: 'utf8' });

function scratchBank() {
    const dir = mkdtempSync(join(tmpdir(), 'round-'));
    mkdirSync(join(dir, 'agile-questions'));
    cpSync(join(ROOT, 'domain/src/agile-questions/team-member.ts'), join(dir, 'agile-questions/team-member.ts'));
    cpSync(join(ROOT, 'docs/research/practice/agile.md'), join(dir, 'agile.md'));
    return dir;
}

const question = { question: 'What do adoption surveys show?', a: 'x', b: 'y', c: 'z', e: 'w', mmr: 250, tags: ['Outcomes & Method Effect', 'T'] };

test('append refuses a stem another bank already uses', () => {
    const dir = scratchBank();
    const batch = join(dir, 'batch.json');
    writeFileSync(batch, JSON.stringify([{ file: 'team-member.ts', claim: 'agile-01', question }]));
    const r = run('append-questions.mjs', [join(dir, 'agile-questions'), join(dir, 'agile.md'), batch, '--apply']);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /already in/);
});

test('append writes the reference at the next index', () => {
    const dir = scratchBank();
    const batch = join(dir, 'batch.json');
    writeFileSync(batch, JSON.stringify([{ file: 'team-member.ts', claim: 'agile-01', question: { ...question, question: 'A stem nobody has used yet?' } }]));
    const r = run('append-questions.mjs', [join(dir, 'agile-questions'), join(dir, 'agile.md'), batch, '--apply']);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /team-member\.ts#101:key -> agile-01/);
});

test('append writes the format and the intent, and no reference for a question with no claim', () => {
    const dir = scratchBank();
    const batch = join(dir, 'batch.json');
    const intent = {
        learningObjective: 'Choose a survey.', requiredKnowledge: ["a team's survey", 'a "sample"'], evidenceClaimIds: [],
        distractors: [{ optionId: 'a', isInvented: true }],
    };
    const drafted = { format: 'standard', setup: 'Run this:\n```\ngrep "C:\\dir" `ls`\n```', ...question, question: "A team's stem with an intent?", intent };
    writeFileSync(batch, JSON.stringify([{ file: 'team-member.ts', question: drafted }]));

    const r = run('append-questions.mjs', [join(dir, 'agile-questions'), join(dir, 'agile.md'), batch, '--apply']);

    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /team-member\.ts#101:key -> no claim/);
    assert.deepEqual(readBankFile(join(dir, 'agile-questions/team-member.ts')).questions[100], drafted);
    assert.equal(readFileSync(join(dir, 'agile.md'), 'utf8'), readFileSync(join(ROOT, 'docs/research/practice/agile.md'), 'utf8'));
});

test('append adds the comma that an old last element without one needs', () => {
    const dir = scratchBank();
    const path = join(dir, 'agile-questions/team-member.ts');
    const src = readFileSync(path, 'utf8');
    writeFileSync(path, src.replace(/},(\r?\n\];)/, '}$1'));
    const batch = join(dir, 'batch.json');
    writeFileSync(batch, JSON.stringify([{ file: 'team-member.ts', claim: 'agile-01', question: { ...question, question: 'A comma test stem nobody has used?' } }]));
    run('append-questions.mjs', [join(dir, 'agile-questions'), join(dir, 'agile.md'), batch, '--apply']);
    assert.match(readFileSync(path, 'utf8'), /},\r?\n    {\r?\n        question: 'A comma test stem/);
});

test('append writes a setup with a block as a list of lines', () => {
    const dir = scratchBank();
    const batch = join(dir, 'batch.json');
    writeFileSync(batch, JSON.stringify([{ file: 'team-member.ts', claim: 'agile-01', question: { setup: 'The log says:\n```log\ncan\'t start\n```', ...question, question: 'A block test stem nobody has used?' } }]));
    const r = run('append-questions.mjs', [join(dir, 'agile-questions'), join(dir, 'agile.md'), batch, '--apply']);
    assert.equal(r.status, 0, r.stderr);
    const bank = readFileSync(join(dir, 'agile-questions/team-member.ts'), 'utf8').replaceAll('\r\n', '\n');
    assert.ok(bank.includes(`        setup: [
            'The log says:',
            '\`\`\`log',
            'can\\'t start',
            '\`\`\`',
        ].join('\\n'),
        question: 'A block test stem`));
});

test('level refuses an index below --from and never names c', () => {
    const dir = scratchBank();
    const fixes = join(dir, 'fixes.json');
    writeFileSync(fixes, JSON.stringify([{ index: 3, b: 'nope' }, { index: 5, c: 'never' }]));
    const r = run('level-answers.mjs', [join(dir, 'agile-questions/team-member.ts'), fixes, '--from', '4']);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /#3 is below --from 4/);
    assert.match(r.stderr, /#5 names c/);
});
