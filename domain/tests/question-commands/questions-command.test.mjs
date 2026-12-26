import { readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/questions.mjs');
const PACKAGE = path.join(import.meta.dirname, '../../../package.json');
const clean = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' };
const longKey = {
    question: 'Which long one?', a: 'one two three four', b: 'five six seven eight', e: 'nine ten eleven twelve',
    c: 'one two three four five six seven',
};
const twice = { question: 'Which other one?', a: 'one', b: 'One.', c: 'three', e: 'four' };

describe('node domain/scripts/questions.mjs', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
    });

    afterEach(() => {
        repository.remove();
    });

    const run = (...given) => repository.run(COMMAND, ...given);

    it('gives each npm command a check', () => {
        const { scripts } = JSON.parse(readFileSync(PACKAGE, 'utf8'));

        expect(Object.entries(scripts).filter(([name]) => name.startsWith('questions:'))).toEqual([
            ['questions:lint', 'node ./domain/scripts/questions.mjs lint'],
            ['questions:validate-evidence', 'node ./domain/scripts/questions.mjs validate-evidence'],
            ['questions:review:blind', 'node ./domain/scripts/questions.mjs review:blind'],
            ['questions:guessability', 'node ./domain/scripts/questions.mjs guessability'],
            ['questions:regression', 'node ./domain/scripts/questions.mjs regression'],
            ['questions:report', 'node ./domain/scripts/questions.mjs report'],
            ['questions:coverage', 'node ./domain/scripts/questions.mjs coverage'],
            ['questions:check', 'node ./domain/scripts/questions.mjs check'],
        ]);
    });

    it('lint exits 1 on an Error of a folder, and prints the rule and the place', () => {
        repository.writeBank([clean, twice]);

        const { status, stdout } = run('lint', 'domain/src/area-questions');

        expect(stdout).toContain('rookie.ts #2 b: the answer');
        expect(stdout).toContain('QQ001 Error: 1');
        expect(status).toBe(1);
    });

    it('lint reads one file, and prints JSON', () => {
        repository.writeBank([clean]);

        const { status, stdout } = run('lint', 'domain/src/area-questions/rookie.ts', '--json');

        expect(JSON.parse(stdout).questionCount).toBe(1);
        expect(status).toBe(0);
    });

    it('check exits 1 when one check fails, and shows the Error and the checks that passed', () => {
        repository.writeBank([clean, twice]);

        const { status, stdout } = run('check', 'domain/src/area-questions');

        expect(stdout).toContain('QQ001 Error');
        expect(stdout).toContain('FAILS   rules');
        expect(stdout).toContain('passes  citations');
        expect(status).toBe(1);
    });

    it('check gives the rule, the key and the repair of each failure as JSON', () => {
        repository.writeBank([clean, { ...twice, id: 'pinnedKey123' }]);

        const { findings } = JSON.parse(run('check', 'domain/src/area-questions', '--json').stdout);

        expect(findings).toMatchObject([{ rule: 'QQ001', questionKey: 'pinnedKey123', question: 'area-questions/rookie.ts #2', repair: 'Write a different wrong answer' }]);
    });

    // The ref is a commit of this repository, so each question of the other repository is new. E105, finding H3.
    it('check with a ref exits 1 for a new question with no review, and gives the length of its key as advice', () => {
        repository.writeBank([longKey]);

        const { status, stdout } = run('check', 'domain/src/area-questions', '--base', 'HEAD', '--json');

        const { findings, results } = JSON.parse(stdout);
        expect(results.filter(one => one.exitCode !== 0).map(one => one.check)).toEqual(['changed questions']);
        expect(findings.filter(one => one.severity === 'blocking')).toMatchObject([{ rule: 'QQ035', question: 'area-questions/rookie.ts #1' }]);
        expect(findings).toContainEqual(expect.objectContaining({ severity: 'advisory', rule: 'QQ008', check: 'rules' }));
        expect(status).toBe(1);
    });

    it('check with no ref only lists that question', () => {
        repository.writeBank([clean]);
        // The test job of GitHub has one commit and no main.
        repository.environment.QUESTIONS_BASE = 'HEAD';

        const { status, stdout } = run('check', 'domain/src/area-questions');

        expect(stdout).toContain('reviews of the new questions:\npending ');
        expect(status).toBe(0);
    });

    it('validate-evidence checks the ledger of a bank question, and prints JSON', () => {
        const question = path.join(import.meta.dirname, '../../src/devops-questions/rookie.ts#3');

        const { status, stdout } = run('validate-evidence', question, '--json');

        const { results } = JSON.parse(stdout);
        expect(results.map(one => [one.check, one.exitCode])).toEqual([
            ['ledger docs/research/practice/devops.md', 0], ['citations', 0], ['citation wiring', 0],
        ]);
        expect(status).toBe(0);
    });

    it('validate-evidence prints the warnings of a ledger that passes', () => {
        const ledger = path.join(import.meta.dirname, '../../../docs/research/practice/databases.md');

        const { status, stdout } = run('validate-evidence', ledger);

        expect(stdout).toContain('Warnings (');
        expect(status).toBe(0);
    });

    it.each([
        ['an unknown command', ['judge'], 'usage: node domain/scripts/questions.mjs <'],
        ['a target that does not exist', ['lint', 'no-bank'], 'no-bank does not exist'],
        ['a target with no ledger', ['validate-evidence', PACKAGE], 'no ledger names these targets'],
        ['coverage of the changed questions', ['coverage', '--base', 'HEAD'], 'coverage counts a whole bank'],
        ['an empty ref', ['validate-evidence', '--base', ''], "'' is not one"],
        ['a script that is no rule', ['regression', COMMAND], 'holds no rule'],
        ['a ref that git does not know', ['lint', '--base', 'no-ref'], "'no-ref' is not one"],
    ])('exits 2 for %s', (_, given, message) => {
        const { status, stderr } = run(...given);

        expect(stderr).toContain(message);
        expect(status).toBe(2);
    });
});
