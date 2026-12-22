import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const DOMAIN = path.join(__dirname, '..');
const TS_NODE = path.join(DOMAIN, 'node_modules/ts-node/dist/bin.js');
const explained = { setup: 'It fails.', question: 'Which one?', a: 'a', b: 'b', c: 'c', e: 'e', explanation: 'Because c is true.' };
const plain = { question: 'Other one?', a: 'v', b: 'w', c: 'x', e: 'z' };

describe('npm run explanation-input', { timeout: 30_000 }, () => {
    let folder: string;

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), 'explanation-input-'));
        writeFileSync(path.join(folder, 'rookie.ts'), `export default ${JSON.stringify([explained, plain])};\n`);
    });

    afterEach(() => {
        rmSync(folder, { recursive: true, force: true });
    });

    const record = (name: string, content: object): void => writeFileSync(path.join(folder, name), JSON.stringify(content));

    function run(only: string): { exitCode: number | null; errors: string } {
        const command = [TS_NODE, '--transpile-only', '--project', 'scripts/tsconfig.json', 'scripts/explanation-input.ts', path.join(folder, 'rookie.ts'), '--out', folder, '--only', only];
        const { status, stderr } = spawnSync(process.execPath, command, { cwd: DOMAIN, encoding: 'utf8' });
        return { exitCode: status, errors: stderr };
    }

    it('writes the question with its key and its explanation', () => {
        const { exitCode } = run('1');

        const { questions } = JSON.parse(readFileSync(path.join(folder, 'explanations.json'), 'utf8')) as { questions: object[] };
        expect(exitCode).toBe(0);
        expect(questions).toMatchObject([{
            position: 1, setup: 'It fails.', correctAnswer: 'c', wrongAnswers: { a: 'a', b: 'b', e: 'e' }, explanation: 'Because c is true.', evidence: [],
        }]);
    });

    it('refuses a question with no explanation', () => {
        const { exitCode, errors } = run('2');

        expect(errors).toContain('no explanation to review: #2');
        expect(exitCode).toBe(1);
    });

    it('accepts a folder whose blind review is recorded', () => {
        record('blind.json', { seed: '7', questions: [{ position: 1 }] });
        record('results.json', { seed: '7', results: [{ position: 1 }] });

        const { exitCode } = run('1');

        expect(exitCode).toBe(0);
    });

    it('refuses a folder whose blind review has no results', () => {
        record('blind.json', { seed: '7', questions: [{ position: 1 }] });

        const { exitCode, errors } = run('1');

        expect(errors).toContain('holds a blind review that is not recorded');
        expect(exitCode).toBe(1);
    });

    it.each([
        ['has the results of another seed', { seed: '6', results: [{ position: 1 }] }],
        ['has the results of other questions', { seed: '7', results: [{ position: 2 }] }],
    ])('refuses a folder whose blind review %s, and writes no key', (_, results) => {
        record('blind.json', { seed: '7', questions: [{ position: 1 }] });
        record('results.json', results);

        const { exitCode, errors } = run('1');

        expect(errors).toContain('holds a blind review that is not recorded');
        expect(existsSync(path.join(folder, 'explanations.json'))).toBe(false);
        expect(exitCode).toBe(1);
    });
});
