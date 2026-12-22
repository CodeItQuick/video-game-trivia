import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const COMMAND = path.join(import.meta.dirname, '../../scripts/question-rules.mjs');
const SKILL = path.join(import.meta.dirname, '../../../.claude/skills/sharpening-quiz-questions/scripts');
const LEDGER = path.join(import.meta.dirname, '../../../.claude/skills/evidence-based-practice-questions/scripts');
const FIXTURES = path.join(import.meta.dirname, '../../../docs/question-quality/fixtures');

const clean = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' };
const twice = { question: 'Which other one?', a: 'one', b: 'One.', c: 'three', e: 'four' };
const long = {
    question: 'Which long one?', a: 'one two three four', b: 'one two three four', e: 'one two three four',
    c: 'one two three four five six seven',
};

describe('node domain/scripts/question-rules.mjs', { timeout: 30_000 }, () => {
    let root;
    let environment;

    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'question-rules-'));
        // A git hook sets GIT_DIR, and git then writes to the repository of the hook.
        environment = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')));
        mkdirSync(path.join(root, 'domain/src/area-questions'), { recursive: true });
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    const writeBank = questions => writeFileSync(path.join(root, 'domain/src/area-questions/rookie.ts'), `export default ${JSON.stringify(questions)};\n`);
    const run = (...given) => spawnSync(process.execPath, [COMMAND, '--root', root, ...given], { cwd: root, env: environment, encoding: 'utf8' });
    // eslint-disable-next-line sonarjs/no-os-command-from-path
    const git = (...given) => execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', ...given], { cwd: root, env: environment, stdio: 'ignore' });

    it('exits 1 on an Error, and prints its rule, place and field', () => {
        writeBank([clean, twice]);

        const { status, stdout } = run('--rule', 'QQ001');

        expect(stdout).toBe(
            "QQ001 Error  domain/src/area-questions/rookie.ts #2 b: the answer 'One.' is the same as the answer a, 'one'\n\n"
            + 'QQ001 Error: 1\n2 question(s) checked, 1 issue(s), 0 accepted\n',
        );
        expect(status).toBe(1);
    });

    it('exits 0 on an accepted Error, and prints the reason', () => {
        writeBank([twice]);
        const scripts = path.join(root, 'domain/scripts');
        cpSync(path.dirname(COMMAND), scripts, { recursive: true });
        cpSync(SKILL, path.join(root, '.claude/skills/sharpening-quiz-questions/scripts'), { recursive: true });
        cpSync(LEDGER, path.join(root, '.claude/skills/evidence-based-practice-questions/scripts'), { recursive: true });
        writeFileSync(path.join(scripts, 'question-rules/rules/qq001.json'), JSON.stringify({
            severity: { QQ001: 'Error' },
            accepted: [{ rule: 'QQ001', file: 'domain/src/area-questions/rookie.ts', question: 'Which other one?', reason: 'The case counts here' }],
        }));

        const { status, stdout } = spawnSync(process.execPath, [path.join(scripts, 'question-rules.mjs'), '--rule', 'QQ001'], { cwd: root, env: environment, encoding: 'utf8' });

        expect(stdout).toBe(
            "QQ001 Error  domain/src/area-questions/rookie.ts #1 b: the answer 'One.' is the same as the answer a, 'one' (accepted: The case counts here)\n\n"
            + '1 question(s) checked, 0 issue(s), 1 accepted\n',
        );
        expect(status).toBe(0);
    });

    it('exits 0 on a Warning only', () => {
        writeBank([long]);

        const { status, stdout } = run('--rule', 'QQ008');

        expect(stdout).toContain('QQ008 Warning: 1');
        expect(status).toBe(0);
    });

    it('checks one question of a file', () => {
        writeBank([twice, clean]);

        const { status, stdout } = run('--rule', 'QQ001', 'domain/src/area-questions/rookie.ts#2');

        expect(stdout).toBe('\n1 question(s) checked, 0 issue(s), 0 accepted\n');
        expect(status).toBe(0);
    });

    it('checks only the changed questions with --since, and prints JSON', () => {
        writeBank([twice]);
        git('init', '--quiet', '--initial-branch=main');
        git('add', '.');
        git('commit', '--quiet', '--no-verify', '-m', 'step');
        writeBank([twice, { ...twice, question: 'Which new one?' }]);

        const { stdout } = run('--since', 'main', '--json', '--rule', 'QQ001');

        expect(JSON.parse(stdout)).toEqual({
            questionCount: 1,
            issues: [{
                rule: 'QQ001', severity: 'Error', bank: 'area-questions', file: 'domain/src/area-questions/rookie.ts',
                index: 2, field: 'b', message: "the answer 'One.' is the same as the answer a, 'one'",
            }],
            reports: {},
            surveys: [],
        });
    });

    it('checks a question again when only its explanation changed', () => {
        writeBank([clean, twice]);
        git('init', '--quiet', '--initial-branch=main');
        git('add', '.');
        git('commit', '--quiet', '--no-verify', '-m', 'step');
        writeBank([{ ...clean, explanation: 'Because three is one.' }, twice]);

        const { stdout } = run('--since', 'main', '--rule', 'QQ001');

        expect(stdout).toBe('\n1 question(s) checked, 0 issue(s), 0 accepted\n');
    });

    it('checks a question one time when two targets hold it', () => {
        writeBank([twice, clean]);

        const { stdout } = run('--rule', 'QQ001', 'domain/src/area-questions/rookie.ts#1', 'domain/src/area-questions');

        expect(stdout).toContain('2 question(s) checked, 1 issue(s), 0 accepted');
    });

    it.each([
        ['a ref that git does not know', ['--since', 'nowhere'], "'nowhere' is not one"],
        ['a rule that does not exist', ['--rule', 'QQ999'], 'no rule has the id QQ999'],
        ['a question that the file does not have', ['domain/src/area-questions/rookie.ts#9'], 'rookie.ts#9 holds no question'],
    ])('exits 2 for %s', (_name, given, message) => {
        writeBank([clean]);

        const { status, stderr } = run(...given);

        expect(stderr).toContain(message);
        expect(status).toBe(2);
    });

    it('gives no QQ001 issue on the known false flags', () => {
        const { status, stdout } = run('--rule', 'QQ001', path.join(FIXTURES, 'rule-exceptions.ts'));

        expect(stdout).toContain('5 question(s) checked, 0 issue(s)');
        expect(status).toBe(0);
    });
});
