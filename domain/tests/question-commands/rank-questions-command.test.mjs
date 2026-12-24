import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/rank-questions.mjs');
const BANK = path.join(import.meta.dirname, '../../src/vibe-coding-questions');
const clean = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four', id: 'clean-one' };
const twice = { question: 'Which other one?', a: 'one', b: 'One.', c: 'three', e: 'four' };

describe('node domain/scripts/rank-questions.mjs', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
        repository.writeBank([clean, twice]);
    });

    afterEach(() => {
        repository.remove();
    });

    it('lists the questions of one file with the reasons, and leaves out a question to keep', () => {
        const { status, stdout } = repository.run(COMMAND, 'domain/src/area-questions/rookie.ts');

        expect(stdout).toMatch(/1\. \S+rookie\.ts #2 {2}critical\n {5}QQ001 /);
        expect(stdout).not.toContain('#1 ');
        expect(stdout).toContain('No --usage file');
        expect(status).toBe(0);
    });

    it('reads the displays and the reports by the key of a question', () => {
        repository.write('usage.json', JSON.stringify({ displays: { 'clean-one': 7 }, reports: { 'clean-one': 1 } }));

        const { stdout } = repository.run(COMMAND, 'domain/src/area-questions', '--usage', 'usage.json', '--json');

        const [file] = JSON.parse(stdout).files;
        expect(file).toMatchObject({ critical: 1, defect: 1, keep: 0, displays: 7, reports: 1 });
    });

    it('knows the file with which a first role test starts', () => {
        const { stdout } = repository.run(COMMAND, BANK, '--json');

        const first = JSON.parse(stdout).files.filter(one => one.isFirst).map(one => one.file);
        expect(first).toEqual(['domain/src/vibe-coding-questions/junior.ts']);
    });

    it('exits 2 for a usage file that does not exist', () => {
        const { status, stderr } = repository.run(COMMAND, 'domain/src/area-questions', '--usage', 'absent.json');

        expect(stderr).toContain('absent.json');
        expect(status).toBe(2);
    });
});
