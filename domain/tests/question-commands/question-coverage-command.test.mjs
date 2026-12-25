import { readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/question-coverage.mjs');
const REAL_BANK = path.join(import.meta.dirname, '../../src/vibe-coding-questions');
const BASELINE = path.join(import.meta.dirname, '../../../docs/question-quality/vibe-coding-coverage-baseline.json');
const BANK = 'vibe-coding-questions';
const FILE = `${BANK}/mid.ts`;
const legacy = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' };
const mapped = { ...legacy, id: 'mapped-one', tags: ['Iteration & Repair', 'Free'], intent: { assessmentType: 'diagnosis' } };
const objective = {
    id: 'vibe_coding.repair',
    situations: [{ id: 'vibe_coding.repair.shop', pattern: 'diagnosis' }, { id: 'vibe_coding.repair.demo', pattern: 'release-decision' }],
};
const entry = { questionKey: 'mapped-one', version: 'old words', file: 'mid.ts', objectiveId: 'vibe_coding.repair', scenarioId: 'vibe_coding.repair.shop' };

describe('node domain/scripts/question-coverage.mjs', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
        repository.write('empty/README.md', 'No catalogue');
        repository.writeBank([mapped, legacy], FILE);
    });

    afterEach(() => {
        repository.remove();
    });

    const writeCatalogue = objectives => repository.write('objectives/vibe_coding.json', JSON.stringify({ objectives }));
    const writeMapping = questions => repository.write('objectives/mappings/vibe_coding.json', JSON.stringify({ questions }));
    const run = (folder, ...given) => repository.run(COMMAND, BANK, '--objectives', folder, ...given);

    it('counts a bank with no catalogue and no mapping, and says what is unknown', () => {
        const { status, stdout } = run('empty', '--json');

        const bank = JSON.parse(stdout).banks[BANK];
        expect(status).toBe(0);
        expect(bank).toMatchObject({ questions: 2, hasCatalogue: false, hasMapping: false, withoutIntent: ['9zW4HoIaVRaa'] });
        expect(bank.unmapped).toEqual(['mapped-one', '9zW4HoIaVRaa']);
        expect(bank.dimensions.objective).toEqual({ of: 2, missing: 2, counts: {} });
        expect(bank.dimensions.scenarioPattern).toEqual({ of: 2, missing: 2, counts: {} });
        expect(bank.dimensions.tier).toEqual({ of: 2, missing: 0, counts: { mid: 2 } });
        expect(bank.dimensions.category).toMatchObject({ of: 2, missing: 1, counts: { 'Iteration & Repair': 1, 'Builders & Skills': 0 } });
        expect(bank.dimensions.assessmentType).toMatchObject({ of: 2, missing: 1, counts: { diagnosis: 1, prediction: 0 } });
    });

    it('joins the catalogue and the mapping, and lists the unmapped question', () => {
        writeCatalogue([objective]);
        writeMapping([entry, { ...entry, questionKey: 'gone' }, { ...entry, questionKey: 'other-file', file: 'staff.ts' }]);

        const { stdout } = run('objectives', '--json');

        const bank = JSON.parse(stdout).banks[BANK];
        expect(bank.dimensions.objective).toEqual({ of: 2, missing: 1, counts: { 'vibe_coding.repair': 1 } });
        expect(bank.dimensions.scenarioPattern).toEqual({ of: 2, missing: 1, counts: { 'diagnosis': 1, 'release-decision': 0 } });
        expect(bank).toMatchObject({
            unmapped: ['9zW4HoIaVRaa'], changedAfterMapping: ['mapped-one'], mappedWithoutQuestion: ['gone'], unusedScenarios: ['vibe_coding.repair.demo'],
        });
    });

    it('lists no unused scenario for one file of a bank, because another file can hold it', () => {
        writeCatalogue([objective]);
        repository.writeBank([{ ...legacy, question: 'Which other one?' }], `${BANK}/staff.ts`);
        const one = path.join(repository.root, FILE);

        const { stdout } = repository.run(COMMAND, one, '--objectives', 'objectives');
        const { stdout: json } = repository.run(COMMAND, one, '--objectives', 'objectives', '--json');

        expect(stdout).toContain('Mapped, but not in the bank: 0\n\nWARNINGS');
        expect(JSON.parse(json).banks[BANK]).not.toHaveProperty('unusedScenarios');
    });

    it('prints the warnings apart from the review findings, and says that no review exists', () => {
        const { status, stdout } = run('empty');

        expect(status).toBe(0);
        expect(stdout).toContain('Unmapped: 2 (mid.ts#1, mid.ts#2)');
        expect(stdout).toMatch(/\nWARNINGS, [^]+\nIncidental figures: 0\n\nREVIEW FINDINGS: none, because no question has a finished review\n$/);
    });

    it('exits 0 when a question has a flag', () => {
        repository.writeBank([{ ...legacy, setup: 'A 2025 survey asked 527 research coders how they check code.' }], FILE);

        const { status, stdout } = run('empty');

        expect(status).toBe(0);
        expect(stdout).toContain('Incidental figures: 1\n  the setup names a study and gives 527, ');
    });

    it('proves that a saved file equals a new run, and names the field that differs', () => {
        run('empty', '--save', 'saved.json');
        const same = run('empty', '--check', 'saved.json');
        repository.writeBank([mapped, { ...legacy, intent: { assessmentType: 'diagnosis' } }], FILE);
        const other = run('empty', '--check', 'saved.json');

        expect(same).toMatchObject({ status: 0, stdout: 'saved.json equals a new run\n' });
        expect(other).toMatchObject({ status: 1, stdout: `saved.json differs from a new run in\n  ${BANK}: dimensions\n  ${BANK}: withoutIntent\n` });
    });

    it('holds a baseline of the Vibe Coding bank with a place for each key', () => {
        const { 'vibe-coding-questions': bank } = JSON.parse(readFileSync(BASELINE, 'utf8'));

        expect(bank.questions).toBe(400);
        expect(Object.keys(bank.places)).toHaveLength(400);
        expect(bank).not.toHaveProperty('review');
    });

    it('reads the reviews of the real bank', () => {
        const { stdout } = repository.run(COMMAND, REAL_BANK, '--json');

        expect(JSON.parse(stdout).banks[BANK].review.reviewed).toBeGreaterThan(0);
    });

    it.each([
        ['a scenario that the catalogue does not hold', { ...entry, scenarioId: 'absent' }, 'the catalogue does not hold that pair'],
        ['an entry with no key', { ...entry, questionKey: '' }, 'questions #1 has no questionKey'],
    ])('exits 2 for %s', (_, one, message) => {
        writeCatalogue([objective]);
        writeMapping([one]);

        const { status, stderr } = run('objectives');

        expect(stderr).toContain(message);
        expect(status).toBe(2);
    });

    it('exits 2 for a question that is mapped two times', () => {
        writeMapping([entry, entry]);

        const { status, stderr } = run('objectives');

        expect(stderr).toContain("holds 'mapped-one' two times");
        expect(status).toBe(2);
    });

    it('exits 2 for a file that is not JSON', () => {
        repository.write('objectives/vibe_coding.json', '{');

        const { status, stderr } = run('objectives');

        expect(stderr).toContain('cannot read');
        expect(status).toBe(2);
    });

    it('exits 2 for a folder of objectives that does not exist', () => {
        const { status, stderr } = run('absent');

        expect(stderr).toBe('the folder absent does not exist\n');
        expect(status).toBe(2);
    });
});
