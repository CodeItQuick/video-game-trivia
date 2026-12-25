import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const COMMAND = path.join(import.meta.dirname, '../../scripts/guess-keys.mjs');
const longKey = { question: 'Which long one?', a: 'one', b: 'two', c: 'a much longer answer', e: 'six' };
const shortKey = { question: 'Which short one?', a: 'the first', b: 'the second', c: 'it', e: 'the third' };
const sizes = groups => Object.fromEntries(groups.map(one => [one.name, one.questions]));

describe('node domain/scripts/guess-keys.mjs', { timeout: 30_000 }, () => {
    let root;

    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'guess-keys-'));
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    const writeBank = (bank, questions) => {
        mkdirSync(path.join(root, bank));
        writeFileSync(path.join(root, bank, 'rookie.ts'), `export default ${JSON.stringify(questions)};\n`);
    };
    const run = (...given) => spawnSync(process.execPath, [COMMAND, ...given], { cwd: root, encoding: 'utf8' });

    it('counts each strategy for each bank and for all of them', () => {
        writeBank('long-questions', [longKey]);
        writeBank('short-questions', [shortKey]);

        const { stdout, status } = run('long-questions', 'short-questions', '--json');
        const { total, banks } = JSON.parse(stdout);

        expect(status).toBe(0);
        expect(total).toHaveLength(15);
        expect(total[0]).toMatchObject({ strategy: 'longest', questions: 2, choices: 2, correct: 1 });
        expect(banks.map(({ name, results }) => [name, results[0].correct])).toEqual([['long-questions', 1], ['short-questions', 0]]);
    });

    it('counts a question one time when a file and its folder are targets', () => {
        writeBank('long-questions', [longKey]);

        const { stdout } = run('long-questions', 'long-questions/rookie.ts', '--json');

        expect(JSON.parse(stdout).total[0].questions).toBe(1);
    });

    it('gives no action to a bank with a lucky strategy on one question', () => {
        writeBank('long-questions', [longKey]);

        const { stdout, status } = run('long-questions');

        expect(status).toBe(0);
        expect(stdout).toMatch(/^longest +script +1 +1 +1 +100\.0% +100\.0% .* \+75\.0 +Too few choices$/m);
        expect(stdout).toContain('No question carries a pattern of this bank.');
    });

    it('says that a bank with no agent choice is not measured, and gives it no accuracy', () => {
        writeBank('long-questions', [longKey]);

        const { stdout } = run('long-questions');

        expect(stdout).toMatch(/^most careful +agent +0 +0 +0 +- +- +- +- +Not measured$/m);
        expect(stdout).toMatch(/^most careful \(agent\) .*\nlong-questions +0 +0 +0 +- +- +- +- +Not measured$/m);
    });

    it('names the questions behind a bank whose keys are the generic advice', () => {
        const advised = Array.from({ length: 40 }, (_, index) => ({ question: `Advice ${index}?`, a: 'Restart the servers', b: 'Raise the memory limit', c: 'Ask a senior engineer', e: 'Drop the old table now' }));
        writeBank('advice-questions', advised);

        const { stdout } = run('advice-questions');

        expect(stdout).toMatch(/^generic advice \(script\) .*\nadvice-questions +40 +40 +40 .* Critical$/m);
        expect(stdout).toMatch(/^ {2}advice-questions\/rookie\.ts#40 {2}.*generic advice/m);
    });

    it('names each question that carries a pattern of its bank', () => {
        const keys = Array.from({ length: 40 }, (_, index) => ({ ...longKey, question: `Long ${index}?` }));
        writeBank('long-questions', [...keys, shortKey]);

        const { stdout } = run('long-questions', '--json');
        const { questions, banks } = JSON.parse(stdout);

        expect(banks[0].strongest).toMatchObject({ correct: 40, action: 'Critical' });
        expect(questions).toHaveLength(40);
        expect(questions.find(one => one.question === 'long-questions/rookie.ts#1').patterns).toContain('longest');
        expect(questions.map(one => one.question)).not.toContain('long-questions/rookie.ts#41');
    });

    it('groups the questions by role, by tier and by the first tag', () => {
        writeBank('security-questions', [{ ...longKey, tags: ['Passwords', 'Hashes'] }]);
        writeBank('dev-questions', [shortKey]);

        const { stdout } = run('security-questions', 'dev-questions', '--json');
        const { roles, tiers, topics } = JSON.parse(stdout);

        expect(sizes(roles)).toEqual({ 'backend-developer': 2, 'forward-deployment-engineer': 1 });
        expect(sizes(tiers)).toEqual({ rookie: 2 });
        expect(sizes(topics)).toEqual({ 'security: Passwords': 1, 'dev: no tag': 1 });
    });

    it('exits 2 for a target that holds no question with a key', () => {
        writeBank('survey-questions', [{ question: 'I like tests' }]);

        const { status, stderr } = run('survey-questions');

        expect(status).toBe(2);
        expect(stderr).toBe('the targets hold no question with a key\n');
    });
});
