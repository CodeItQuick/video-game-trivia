import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import history from './fixtures/transfer/history.json';
import mapping from './fixtures/transfer/mapping.json';

const COMMAND = path.join(import.meta.dirname, '../scripts/transfer-report.mjs');
const MAPPING = path.join(import.meta.dirname, 'fixtures/transfer/mapping.json');
const HISTORY = path.join(import.meta.dirname, 'fixtures/transfer/history.json');

// No DATABASE_URL, so no test can read a real database.
const run = (...given) => spawnSync(process.execPath, [COMMAND, ...given], { env: {}, encoding: 'utf8' });

describe('transfer-report on the synthetic history', () => {
    it('reports each measure apart, with its interval and its exclusions', () => {
        const { stdout } = run('--mapping', MAPPING, '--history', HISTORY);

        const { answers, all } = JSON.parse(stdout);
        expect(answers).toBe(7);
        expect(all).toEqual({
            firstAttempts: {
                accuracy: { value: 0.5, sample: 4, isEnough: false },
                elapsed: { shortestMs: 60_000, medianMs: 60_000, longestMs: 172_800_000, sample: 2 },
                exclusions: { repeat: 1, 'incompatible-revision': 1, unmapped: 1 },
            },
            transferAfterMiss: {
                accuracy: { value: 1, sample: 2, isEnough: false },
                elapsed: { shortestMs: 60_000, medianMs: 60_000, longestMs: 176_400_000, sample: 2 },
                exclusions: { 'no-earlier-miss': 2, repeat: 1, 'incompatible-revision': 1, unmapped: 1 },
            },
            sameQuestionRepeats: {
                accuracy: { value: 1, sample: 1, isEnough: false },
                elapsed: { shortestMs: 3_600_000, medianMs: 3_600_000, longestMs: 3_600_000, sample: 1 },
                exclusions: { 'not-a-repeat': 4, 'incompatible-revision': 1, unmapped: 1 },
            },
            delayedOnNewQuestion: {
                accuracy: { value: 1, sample: 1, isEnough: false },
                elapsed: { shortestMs: 172_800_000, medianMs: 172_800_000, longestMs: 172_800_000, sample: 1 },
                exclusions: { 'no-earlier-answer': 2, 'too-soon': 1, repeat: 1, 'incompatible-revision': 1, unmapped: 1 },
            },
            delayedOnSameQuestion: {
                accuracy: { value: 'unknown', sample: 0, isEnough: false },
                elapsed: { shortestMs: 'unknown', medianMs: 'unknown', longestMs: 'unknown', sample: 0 },
                exclusions: { 'too-soon': 1, 'not-a-repeat': 4, 'incompatible-revision': 1, unmapped: 1 },
            },
        });
    });

    it('names a measure with no data as unavailable, and a question with no answer as unknown', () => {
        const { stdout } = run('--mapping', MAPPING, '--history', HISTORY);

        const { questions, voluntaryReplay } = JSON.parse(stdout);
        expect(voluntaryReplay).toBe('unavailable');
        expect(questions[4]).toEqual({
            questionKey: 'YtegTKFr/I3r',
            objectiveId: 'synthetic.split',
            scenarioId: 'synthetic.split.teammate',
            answers: 0,
            medianActiveMs: { value: 'unknown', sample: 0, isEnough: false },
            confusionPer100: { value: 'unknown', sample: 0, isEnough: false },
            abandonRate: 'unavailable',
            distractors: 'unknown',
        });
    });

    it('prints no player, no sitting, no unmapped key and no text of a player', () => {
        const { stdout, status } = run('--mapping', MAPPING, '--history', HISTORY);

        expect(status).toBe(0);
        expect(stdout).toContain('"questionKey": "2+TGoCEsx7fr"');
        expect(stdout).not.toMatch(/private|typed by a player|playerId|sessionId/);
    });
});

describe('transfer-report on a bad input', () => {
    let folder;

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), 'transfer-report-'));
    });

    afterEach(() => {
        rmSync(folder, { recursive: true, force: true });
    });

    const save = text => {
        const file = path.join(folder, 'input.json');
        writeFileSync(file, text);
        return file;
    };

    it.each([
        { name: 'an unknown source', change: { source: 'private-guess' }, field: 'source' },
        { name: 'no real date', change: { answeredAt: 'private-date' }, field: 'answeredAt' },
        { name: 'a text for a boolean', change: { isCorrect: 'private-yes' }, field: 'isCorrect' },
        { name: 'no player', change: { playerId: undefined }, field: 'playerId' },
    ])('names the field of an answer with $name, and not its value', ({ change, field }) => {
        const file = save(JSON.stringify({ answers: [{ ...history.answers[0], ...change }] }));

        const { stderr, status } = run('--mapping', MAPPING, '--history', file);

        expect(stderr).toContain(`answers[0] has a missing or bad "${field}"`);
        expect(stderr).not.toContain('private');
        expect(status).toBe(1);
    });

    it('does not quote a history that is not JSON', () => {
        const { stderr, status } = run('--mapping', MAPPING, '--history', save('private-player-ann'));

        expect(stderr).toContain('is not JSON');
        expect(stderr).not.toContain('private');
        expect(status).toBe(1);
    });

    it('refuses a mapping that names one version twice', () => {
        const [first] = mapping.questions;

        const { stderr, status } = run('--mapping', save(JSON.stringify({ questions: [first, first] })), '--history', HISTORY);

        expect(stderr).toContain('the question 2+TGoCEsx7fr at version 2+TGoCEsx7fr is there twice');
        expect(status).toBe(1);
    });

    it('refuses an answer that is there twice, and names no player', () => {
        const [first] = history.answers;

        const { stderr, status } = run('--mapping', MAPPING, '--history', save(JSON.stringify({ answers: [first, first] })));

        expect(stderr).toContain('answers[1] is there twice');
        expect(stderr).not.toContain(first.playerId);
        expect(status).toBe(1);
    });

    it.each([
        { name: 'no source', given: ['--mapping', MAPPING], message: 'usage: transfer-report.mjs' },
        { name: 'two sources', given: ['--mapping', MAPPING, '--history', HISTORY, '--database'], message: 'usage: transfer-report.mjs' },
        { name: 'no mapping', given: ['--history', HISTORY], message: 'usage: transfer-report.mjs' },
        { name: 'a file that is not there', given: ['--mapping', 'missing.json', '--history', HISTORY], message: 'cannot read missing.json: ENOENT' },
        { name: 'a database with no address', given: ['--mapping', MAPPING, '--database'], message: 'DATABASE_URL is not set' },
    ])('refuses $name', ({ given, message }) => {
        const { stderr, status } = run(...given);

        expect(stderr).toContain(message);
        expect(status).toBe(1);
    });
});
