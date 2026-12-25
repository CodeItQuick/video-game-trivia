import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

// One question with one good and two bad explanations, and the expected review of each. QUIZ-1327.
const DOMAIN = path.join(import.meta.dirname, '..');
const FIXTURES = path.join(DOMAIN, '../docs/question-quality/fixtures');
const SKILL = path.join(DOMAIN, '../.claude/skills/reviewing-question-clarity/scripts');
const QUESTIONS = path.join(FIXTURES, 'explanation-pair-questions.ts');
const { expected } = JSON.parse(readFileSync(path.join(FIXTURES, 'explanation-pair-reviews.json'), 'utf8'));

function run(...command) {
    const { status, stdout, stderr } = spawnSync(process.execPath, command, { cwd: DOMAIN, encoding: 'utf8' });
    return { status, stdout, stderr };
}
const runTypeScript = (script, ...rest) => run('node_modules/ts-node/dist/bin.js', '--transpile-only', '--project', 'scripts/tsconfig.json', `scripts/${script}`, ...rest);

describe('the explanations of one question', { timeout: 60_000 }, () => {
    let folder;

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), 'explanation-pair-'));
        mkdirSync(path.join(folder, 'explanation-reviews'));
        for (const [index, { review }] of expected.entries()) {
            writeFileSync(path.join(folder, `explanation-reviews/${index + 1}.json`), JSON.stringify(review));
        }
    });

    afterEach(() => {
        rmSync(folder, { recursive: true, force: true });
    });

    it('approves the useful one, sends back the paper ranking and blocks the invented facts', () => {
        expect(runTypeScript('explanation-input.ts', QUESTIONS, '--out', folder).status).toBe(0);

        const { status, stderr } = run(path.join(SKILL, 'explanation-reviews.mjs'), folder);

        expect(stderr).toBe('');
        expect(status).toBe(1);
        const { results } = JSON.parse(readFileSync(path.join(folder, 'explanation-results.json'), 'utf8'));
        expect(results.map(one => [one.status, one.failures.map(({ check }) => check)])).toEqual(expected.map(({ status: wanted, failed }) => [wanted, failed]));
        expect(results.map(one => one.status)).toEqual(['approved', 'revise', 'blocked']);
        expect(results[0].transfer.kind).toBe('new-situation');
    });

    it('gives a blind reviewer nothing of the explanation, its brief or its transfer', () => {
        expect(runTypeScript('explanation-input.ts', QUESTIONS, '--out', folder).status).toBe(0);
        run(path.join(SKILL, 'explanation-reviews.mjs'), folder);
        expect(runTypeScript('blind-questions.ts', QUESTIONS, '--out', folder, '--seed', '7').status).toBe(0);

        const { status } = run(path.join(SKILL, 'batch-prompts.mjs'), folder, '--kinds', 'blind', '--out', path.join(folder, 'prompts'));

        expect(status).toBe(0);
        const prompt = readFileSync(path.join(folder, 'prompts/blind-1.md'), 'utf8');
        const { questions } = JSON.parse(readFileSync(path.join(folder, 'blind.json'), 'utf8'));
        expect(Object.keys(questions[0])).toEqual(['position', 'questionKey', 'setup', 'question', 'answers']);
        expect(prompt).toContain('What do you do before you give the page to customers?');
        // The principle, the takeaway, the claim, the transfer and the brief, in this order.
        expect(prompt).not.toContain('A check proves only');
        expect(prompt).not.toContain('name the behavior that must work');
        expect(prompt).not.toContain('127 pages');
        expect(prompt).not.toContain('restored a copy');
        expect(prompt).not.toContain('starts-with-principle');
        expect(prompt).not.toContain('stopsWhere');
        expect(prompt).not.toContain('explanation-brief');
    });
});
