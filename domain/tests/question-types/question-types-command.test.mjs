import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const COMMAND = path.join(import.meta.dirname, '../../scripts/question-types.mjs');
const untyped = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' };
const typed = assessmentType => ({ ...untyped, intent: { assessmentType } });

describe('node domain/scripts/question-types.mjs', { timeout: 30_000 }, () => {
    let root;

    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'question-types-'));
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    const writeBank = (bank, questions) => {
        mkdirSync(path.join(root, bank));
        writeFileSync(path.join(root, bank, 'rookie.ts'), `export default ${JSON.stringify(questions)};\n`);
    };
    const run = (...given) => spawnSync(process.execPath, [COMMAND, ...given], { cwd: root, encoding: 'utf8' });

    it('reports the share of each type, and what to write first', () => {
        writeBank('security-questions', [typed('research-calibration'), typed('research-calibration'), untyped]);

        const { stdout, status } = run('security-questions');

        expect(status).toBe(0);
        expect(stdout).toBe([
            'security-questions: 3 question(s), 1 unclassified. Target: default',
            '  practical-application        0    0% of  30%  on target',
            '  diagnosis                    0    0% of  25%  on target',
            '  conceptual-understanding     0    0% of  20%  on target',
            '  prediction                   0    0% of  10%  on target',
            '  evidence-interpretation      0    0% of  10%  on target',
            '  research-calibration         2  100% of   5%  over',
            '  Under the target: none',
            '  Over the target: research-calibration',
            '  Write first: practical-application, diagnosis, conceptual-understanding, prediction, evidence-interpretation',
            '',
        ].join('\n'));
    });

    it('counts a question one time when a file and its folder are targets', () => {
        writeBank('security-questions', [untyped]);

        const { stdout } = run('security-questions', 'security-questions/rookie.ts', '--json');

        expect(JSON.parse(stdout).banks[0]).toMatchObject({ name: 'security-questions', questions: 1, unclassified: 1 });
    });

    it('compares each role when it reads all banks', () => {
        const { stdout } = run('--json');

        expect(JSON.parse(stdout).roles.map(one => one.name)).toEqual(['backend-developer', 'ai-assisted-developer', 'forward-deployment-engineer']);
    });

    it('exits 2 for a type that does not exist', () => {
        writeBank('security-questions', [typed('recall')]);

        const { status, stderr } = run('security-questions');

        expect(status).toBe(2);
        expect(stderr).toContain("rookie.ts #1 has the assessment type 'recall', which does not exist");
    });

    it('exits 2 for a target that holds no question with a key', () => {
        writeBank('survey-questions', [{ question: 'I like tests' }]);

        const { status, stderr } = run('survey-questions');

        expect(status).toBe(2);
        expect(stderr).toBe('the targets hold no question with a key\n');
    });
});
