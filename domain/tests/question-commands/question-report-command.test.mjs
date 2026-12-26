import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/question-report.mjs');
const clean = { question: 'Which sample question is this?', a: 'one', b: 'two', c: 'three', e: 'four' };
const twice = { question: 'Which other sample question is this?', a: 'one', b: 'One.', c: 'three', e: 'four' };

describe('node domain/scripts/question-report.mjs', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
        repository.writeBank([clean, twice]);
    });

    afterEach(() => {
        repository.remove();
    });

    it('counts a bank with no baseline as new, and exits 0 for an Error', () => {
        const { status, stdout } = repository.run(COMMAND, 'domain/src/area-questions', '--json');

        const { total, changes } = JSON.parse(stdout);
        expect(total).toMatchObject({ questions: 2, withoutIntent: 2, withEvidence: 0, rules: { 'QQ001 Error': 1 } });
        expect(changes['area-questions']).toContainEqual({ name: 'questions', before: 0, now: 2 });
        expect(status).toBe(0);
    });

    it('prints text, and compares no part of a bank', () => {
        const { stdout } = repository.run(COMMAND, 'domain/src/area-questions/rookie.ts');

        expect(stdout).toMatch(/^analyzed +2/m);
        expect(stdout).toMatch(/^QQ001 Error +1 +50\.0%$/m);
        expect(stdout).toContain('Not compared with the baseline');
    });

    it('warns for a bank below a share, and exits 0', () => {
        repository.writeBank([{ ...clean, intent: { needsSoftwareKnowledge: false, reasoning: 'apply' } }, clean]);

        const { status, stdout } = repository.run(COMMAND, 'domain/src/area-questions');

        expect(stdout).toContain('Warning  area-questions: 0% that needs software knowledge, and the target is 70 or more. 1 question(s) state their depth');
        expect(status).toBe(0);
    });

    it('compares a whole bank when another target is one file', () => {
        const bank = path.join(import.meta.dirname, '../../src/devops-questions');

        const { stdout } = repository.run(COMMAND, bank, 'domain/src/area-questions/rookie.ts', '--json');

        const { changes, strongest } = JSON.parse(stdout);
        expect(changes).toEqual({});
        expect(strongest['devops-questions'].strategy).toBe('longest');
    });

    it('exits 2 when --save has a target', () => {
        const { status, stderr } = repository.run(COMMAND, 'domain/src/area-questions', '--save');

        expect(stderr).toBe('--save writes the baseline of all banks, so it takes no target and no --since\n');
        expect(status).toBe(2);
    });
});
