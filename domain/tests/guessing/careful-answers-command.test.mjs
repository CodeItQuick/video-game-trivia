import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const COMMAND = path.join(import.meta.dirname, '../../scripts/guessing/careful-answers.mjs');
const question = { question: 'Which?', a: 'red', b: 'blue', c: 'green', e: 'white' };

describe('node domain/scripts/guessing/careful-answers.mjs', { timeout: 30_000 }, () => {
    let root;

    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'careful-answers-'));
        mkdirSync(path.join(root, 'area-questions'));
        writeFileSync(path.join(root, 'area-questions/rookie.ts'), `export default ${JSON.stringify([question])};\n`);
        writeFileSync(path.join(root, 'store.json'), '{ "old": "kept" }');
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    const run = (...given) => spawnSync(process.execPath, [COMMAND, ...given], { cwd: root, encoding: 'utf8' });
    const prepare = () => run('prepare', 'area-questions', '--out', 'work');
    const collect = () => run('collect', 'work', '--store', 'store.json');
    const reply = choice => writeFileSync(path.join(root, 'work/replies/reply-1.json'), JSON.stringify({ choices: [{ item: 1, choice }] }));
    const store = () => JSON.parse(readFileSync(path.join(root, 'store.json'), 'utf8'));

    it('stores the text behind the label, and keeps the older choices', () => {
        prepare();
        const { batches } = JSON.parse(readFileSync(path.join(root, 'work/batches.json'), 'utf8'));
        const [[{ answers }]] = batches;
        reply(answers.find(one => one.text === 'blue').label);

        const { status } = collect();

        expect(status).toBe(0);
        expect(Object.values(store()).toSorted((one, two) => one.localeCompare(two))).toEqual(['blue', 'kept']);
    });

    it('stores nothing and exits 1 when a reply is missing', () => {
        prepare();

        const { status, stderr } = collect();

        expect(status).toBe(1);
        expect(stderr).toContain('reply-1.json');
        expect(store()).toEqual({ old: 'kept' });
    });

    it('stores nothing and exits 1 when a reply has an unknown label', () => {
        prepare();
        reply('E');

        const { status, stderr } = collect();

        expect(status).toBe(1);
        expect(stderr).toContain(`reply.choices[0].choice is 'E'`);
        expect(store()).toEqual({ old: 'kept' });
    });

    it('exits 2 for a folder that holds an older sample', () => {
        prepare();

        const { status, stderr } = prepare();

        expect(status).toBe(2);
        expect(stderr).toBe('work is not empty. Name a new folder\n');
    });
});
