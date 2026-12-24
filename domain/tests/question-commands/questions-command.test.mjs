import { readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/questions.mjs');
const PACKAGE = path.join(import.meta.dirname, '../../../package.json');
const clean = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' };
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

        expect(Object.keys(scripts).filter(name => name.startsWith('questions:'))).toEqual([
            'questions:lint', 'questions:validate-skills', 'questions:validate-evidence', 'questions:review:blind',
            'questions:guessability', 'questions:regression', 'questions:report', 'questions:check',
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

    it('validate-evidence checks the ledger of a bank folder, and prints JSON', () => {
        const bank = path.join(import.meta.dirname, '../../src/devops-questions');

        const { status, stdout } = run('validate-evidence', bank, '--json');

        const { results } = JSON.parse(stdout);
        expect(results.map(one => [one.check, one.exitCode])).toEqual([
            ['ledger docs/research/practice/devops.md', 0], ['citations', 0], ['citation wiring', 0],
        ]);
        expect(status).toBe(0);
    });

    it.each([
        ['an unknown command', ['judge'], 'usage: node domain/scripts/questions.mjs <'],
        ['a target that does not exist', ['lint', 'no-bank'], 'no-bank does not exist'],
        ['a ref that git does not know', ['lint', '--base', 'no-ref'], "'no-ref' is not one"],
    ])('exits 2 for %s', (_, given, message) => {
        const { status, stderr } = run(...given);

        expect(stderr).toContain(message);
        expect(status).toBe(2);
    });
});
