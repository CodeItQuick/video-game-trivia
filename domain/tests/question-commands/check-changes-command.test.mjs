import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/check-changes.mjs');
const clean = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' };
const twice = { question: 'Which other one?', a: 'one', b: 'One.', c: 'three', e: 'four' };
const longKey = {
    question: 'Which long one?', a: 'one two three four', b: 'five six seven eight', e: 'nine ten eleven twelve',
    c: 'one two three four five six seven',
};

describe('node domain/scripts/check-changes.mjs', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
    });

    afterEach(() => {
        repository.remove();
    });

    const check = () => repository.run(COMMAND, '--root', repository.root);

    it('exits 1 on an Error of a new question, and names the question and the rule', () => {
        repository.writeBank([clean]);
        repository.commit();
        repository.writeBank([clean, twice]);

        const { status, stdout } = check();

        expect(stdout).toContain("QQ001 Error  domain/src/area-questions/rookie.ts #2 b: the answer 'One.' is the same as the answer a, 'one'");
        expect(status).toBe(1);
    });

    it('finds an Error in a bank file that git does not track yet', () => {
        repository.writeBank([clean]);
        repository.commit();
        repository.writeBank([twice], 'domain/src/new-questions/rookie.ts');

        const { status, stdout } = check();

        expect(stdout).toContain('QQ001 Error  domain/src/new-questions/rookie.ts #1');
        expect(status).toBe(1);
    });

    it('exits 0 for an Error of a question that did not change', () => {
        repository.writeBank([twice]);
        repository.commit();
        repository.writeBank([twice, clean]);

        const { status, stdout } = check();

        expect(stdout).toContain('1 question(s) checked, 0 issue(s)');
        expect(status).toBe(0);
    });

    it('exits 0 for the old Error of a question whose folder got a new name', () => {
        repository.writeBank([twice]);
        repository.commit();
        repository.git('mv', 'domain/src/area-questions', 'domain/src/other-questions');

        const { status, stdout } = check();

        expect(stdout).toContain('0 question(s) checked, 0 issue(s)');
        expect(status).toBe(0);
    });

    it('prints that a new question has no objective, and exits 0', () => {
        repository.writeBank([clean]);
        repository.commit();
        repository.writeBank([clean, longKey]);

        const { status, stderr } = check();

        expect(stderr).toContain('QQ027 area-questions/rookie.ts #2: a new or changed question has no learning objective');
        expect(status).toBe(0);
    });

    it('prints a Warning, and exits 0', () => {
        repository.writeBank([clean]);
        repository.commit();
        repository.writeBank([clean, longKey]);

        const { status, stdout } = check();

        expect(stdout).toContain('QQ008 Warning  domain/src/area-questions/rookie.ts #2');
        expect(status).toBe(0);
    });

    it('checks a changed question skill, and exits 1 on its problem', () => {
        repository.write('.claude/skills/reviewing-question-clarity/SKILL.md', 'no frontmatter\n');
        repository.commit();
        repository.write('.claude/skills/reviewing-question-clarity/SKILL.md', 'still no frontmatter\n');

        const { status, stdout } = check();

        expect(stdout).toContain('The changed question skills: reviewing-question-clarity');
        expect(status).toBe(1);
    });

    it('runs the tests and the measure of the rules when a rule changed', () => {
        repository.write('domain/scripts/question-rules/rules/qq001.mjs', '');
        repository.commit();
        repository.write('domain/scripts/question-rules/rules/qq001.mjs', '// new\n');

        const { status, stdout } = check();

        expect(stdout).toContain('The tests of the rules');
        expect(stdout).toContain('No change since the baseline.');
        expect(stdout).toContain('2 check(s) of the changes since main, 0 failed');
        expect(status).toBe(0);
    });

    it('compares with QUESTIONS_BASE in a checkout of two commits that has no main', () => {
        repository.writeBank([twice]);
        repository.commit();
        repository.writeBank([twice, clean]);
        repository.commit();
        repository.git('clone', '--quiet', '--depth', '2', pathToFileURL(repository.root).href, 'checkout');
        repository.git('-C', 'checkout', 'checkout', '--quiet', '--detach');
        repository.git('-C', 'checkout', 'branch', '--quiet', '-D', 'main');
        repository.git('-C', 'checkout', 'remote', 'remove', 'origin');
        repository.environment.QUESTIONS_BASE = 'HEAD^1';

        const { status, stdout } = repository.run(COMMAND, '--root', path.join(repository.root, 'checkout'));

        expect(stdout).toContain('1 question(s) checked, 0 issue(s)');
        expect(stdout).toContain('1 check(s) of the changes since HEAD^1, 0 failed');
        expect(status).toBe(0);
    });

    it('exits 2 when git knows no main, and says what to do', () => {
        repository.git('checkout', '--quiet', '-b', 'other');
        repository.writeBank([clean]);
        repository.commit();

        const { status, stderr } = check();

        expect(stderr).toContain('Run `git fetch origin main`');
        expect(status).toBe(2);
    });
});
