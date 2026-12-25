import { existsSync, readFileSync, renameSync, rmSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/review-questions.mjs');
const BANK = 'domain/src/area-questions/rookie.ts';
const first = { question: 'Which first one?', a: 'one', b: 'two', c: 'three', e: 'four' };
const second = { question: 'Which second one?', a: 'one', b: 'two', c: 'three', e: 'four' };
const twice = { question: 'Which other one?', a: 'one', b: 'One.', c: 'three', e: 'four' };

const folderOf = ({ folder }) => path.resolve(import.meta.dirname, '../../..', folder);

describe('node domain/scripts/review-questions.mjs', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
    });

    afterEach(() => {
        repository.remove();
    });

    const run = (...given) => repository.run(COMMAND, BANK, '--reviews', path.join(repository.root, 'reviews'), '--json', ...given);
    const prepare = (...given) => JSON.parse(run(...given).stdout);

    it('prepares no more questions than the batch, and names the version of the brief and not the file in the folder', () => {
        repository.writeBank([first, second]);

        const { prepared } = prepare('--batch', '1');

        expect(prepared.map(one => one.positions)).toEqual([[1]]);
        expect(path.basename(prepared[0].folder)).toMatch(/^batch-brief-9-[\da-f]{8}$/);
        const blindFile = path.join(folderOf(prepared[0]), 'blind.json');
        expect(existsSync(blindFile)).toBe(true);
    });

    it('continues the batch that an earlier run started, and prepares no second one', () => {
        repository.writeBank([first, second]);
        const [started] = prepare('--batch', '1').prepared;

        const again = prepare('--batch', '1');

        expect(again.unfinished).toEqual([started]);
        expect(again.prepared).toEqual([]);
    });

    it('names the position in the review folder after an earlier question of the bank went away', () => {
        repository.writeBank([first, second]);
        prepare();
        repository.writeBank([second]);

        const { unfinished, prepared } = prepare();

        expect(unfinished.map(one => one.positions)).toEqual([[2]]);
        expect(prepared).toEqual([]);
    });

    it('does not say that the words of a prepared question changed', () => {
        repository.writeBank([first]);
        prepare();

        const { questions } = prepare('--status');

        expect(questions.map(one => one.why)).toEqual(['no blind review of it is finished']);
    });

    it('prepares a new folder when an older brief started the review', () => {
        repository.writeBank([first]);
        const [{ folder }] = prepare().prepared;
        const started = folderOf({ folder });
        const older = started.replace('brief-9', 'brief-8');
        renameSync(started, older);

        const again = prepare();

        expect(again.unfinished).toEqual([]);
        expect(again.prepared).toEqual([{ folder, positions: [1] }]);
    });

    it('writes the form again when an earlier run wrote no key', () => {
        repository.writeBank([first]);
        const [{ folder }] = prepare().prepared;
        const keyFile = path.join(folderOf({ folder }), 'key.json');
        rmSync(keyFile);

        prepare();

        expect(existsSync(keyFile)).toBe(true);
    });

    it('leaves out a question with an Error of the rules', () => {
        repository.writeBank([twice, second]);

        const { withError, prepared } = prepare();

        expect(withError).toEqual([expect.stringMatching(/rookie\.ts #1$/)]);
        expect(prepared.map(one => one.positions)).toEqual([[2]]);
    });

    it('reviews a question of an older brief again only with --again', () => {
        repository.writeBank([first]);
        const [{ folder }] = prepare().prepared;
        const place = path.relative(repository.root, folderOf({ folder }));
        const blindText = readFileSync(path.join(folderOf({ folder }), 'blind.json'), 'utf8');
        const { questionKey } = JSON.parse(blindText).questions[0];
        const old = { promptVersion: 'reviewer-brief-6', date: '2026-12-01T00:00:00.000Z' };
        repository.write(path.join(place, 'results.json'), JSON.stringify({ ...old, results: [{ position: 1, questionKey }] }));
        repository.write(path.join(place, 'verdicts.json'), JSON.stringify({ ...old, verdicts: [{ position: 1, questionKey, verdict: 'keep', why: 'Good.', notReviewed: ['evidence', 'objective', 'explanation'] }] }));

        expect(prepare()).toMatchObject({ counts: { approved: 1, pending: 0 }, open: [], prepared: [] });
        expect(prepare('--again').prepared.map(one => one.positions)).toEqual([[1]]);
    });

    it('exits 2 for a batch that is not a number', () => {
        repository.writeBank([first]);

        const { status, stderr } = run('--batch', 'many');

        expect(stderr).toContain("--batch needs a number of questions, and 'many' is not one");
        expect(status).toBe(2);
    });
});
