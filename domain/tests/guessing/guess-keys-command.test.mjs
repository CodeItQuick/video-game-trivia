import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const COMMAND = path.join(import.meta.dirname, '../../scripts/guess-keys.mjs');
const longKey = { question: 'Which long one?', a: 'one', b: 'two', c: 'a much longer answer', e: 'six' };
const shortKey = { question: 'Which short one?', a: 'the first', b: 'the second', c: 'it', e: 'the third' };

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
        expect(total).toHaveLength(13);
        expect(total[0]).toEqual({ strategy: 'longest', questions: 2, choices: 2, correct: 1 });
        expect(banks.map(({ bank, results }) => [bank, results[0].correct])).toEqual([['long-questions', 1], ['short-questions', 0]]);
    });

    it('counts a question one time when a file and its folder are targets', () => {
        writeBank('long-questions', [longKey]);

        const { stdout } = run('long-questions', 'long-questions/rookie.ts', '--json');

        expect(JSON.parse(stdout).total[0].questions).toBe(1);
    });

    it('names the best strategy of each bank in the text output', () => {
        writeBank('long-questions', [longKey]);
        writeBank('short-questions', [shortKey]);

        const { stdout } = run('long-questions', 'short-questions');

        expect(stdout).toMatch(/^longest +2 +2 +1 +50\.0%$/m);
        expect(stdout).toMatch(/^long-questions +1 +1 +100\.0% +longest$/m);
    });

    it('exits 2 for a target that holds no question with a key', () => {
        writeBank('survey-questions', [{ question: 'I like tests' }]);

        const { status, stderr } = run('survey-questions');

        expect(status).toBe(2);
        expect(stderr).toBe('the targets hold no question with a key\n');
    });
});
