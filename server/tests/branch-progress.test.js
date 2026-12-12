import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const {
    progressDelta,
    InMemoryBranchProgress,
    PostgresBranchProgress
} = require('../src/branch-progress');
const { firstAnswerRight, firstAnswerWrong } = require('./fixtures/branch-progress.json');

const silent = { error: () => {} };
const branchProgressWithoutADatabase = () =>
    new PostgresBranchProgress({ connectionString: UNREACHABLE, logger: silent });

describe('progressDelta', () => {
    it('adds what a question is worth the first time it is answered right', () => {
        const delta = progressDelta(firstAnswerRight);
        expect(delta).toBe(400);
    });

    it('subtracts what a question is worth the first time it is answered wrong', () => {
        const delta = progressDelta(firstAnswerWrong);
        expect(delta).toBe(-400);
    });

    // QUIZ-079 shows an explanation after a wrong answer and brings the question
    // back. The doubled swing is what makes reading that explanation worth
    // something: the penalty comes back as well as the credit.
    it('is worth twice the question when a wrong answer becomes right', () => {
        const delta = progressDelta({ correct: true, previous: false, questionMmr: 300 });
        expect(delta).toBe(600);
    });

    it('costs twice the question when a right answer becomes wrong', () => {
        const delta = progressDelta({ correct: false, previous: true, questionMmr: 300 });
        expect(delta).toBe(-600);
    });

    // A question counts once, by its latest outcome, so meeting it again after a
    // recycle and answering the same way must not pay twice.
    it('is worth nothing when the outcome does not change', () => {
        const rightAgain = progressDelta({ correct: true, previous: true, questionMmr: 300 });
        expect(rightAgain).toBe(0);
        const wrongAgain = progressDelta({ correct: false, previous: false, questionMmr: 300 });
        expect(wrongAgain).toBe(0);
    });

    it('treats an undefined previous outcome as never graded', () => {
        const delta = progressDelta({ correct: true, previous: undefined, questionMmr: 250 });
        expect(delta).toBe(250);
    });
});

describe('InMemoryBranchProgress', () => {
    it('starts a branch at zero rather than at nothing', async () => {
        const store = new InMemoryBranchProgress();
        const progress = await store.progressFor('nobody', 'dsa');
        expect(progress).toBe(0);
    });

    it('accumulates across sittings', async () => {
        const store = new InMemoryBranchProgress();

        await store.add('player-1', 'dsa', 400);
        await store.add('player-1', 'dsa', 300);

        const progress = await store.progressFor('player-1', 'dsa');
        expect(progress).toBe(700);
    });

    it('never falls below zero, so effort always shows from the floor', async () => {
        const store = new InMemoryBranchProgress();

        await store.add('player-1', 'dsa', 100);
        await store.add('player-1', 'dsa', -900);

        const floored = await store.progressFor('player-1', 'dsa');
        expect(floored).toBe(0);

        await store.add('player-1', 'dsa', 250);
        const regained = await store.progressFor('player-1', 'dsa');
        expect(regained).toBe(250);
    });

    it('keeps one branch out of another branch', async () => {
        const store = new InMemoryBranchProgress();

        await store.add('player-1', 'dsa', 400);

        const progress = await store.progressFor('player-1', 'security');
        expect(progress).toBe(0);
    });

    it('keeps one player out of another player\'s progress', async () => {
        const store = new InMemoryBranchProgress();

        await store.add('player-1', 'dsa', 400);

        const progress = await store.progressFor('player-2', 'dsa');
        expect(progress).toBe(0);
    });

    it('reads many branches at once, answering zero for the untouched ones', async () => {
        const store = new InMemoryBranchProgress();
        await store.add('player-1', 'dsa', 400);

        const progresses = await store.progressesFor('player-1', ['dsa', 'security']);
        expect(progresses).toEqual({
            dsa: { progress: 400, complete: false },
            security: { progress: 0, complete: false }
        });
    });

    // Progress is live and may fall after a branch is finished. Completion does
    // not fall with it.
    it('keeps a branch complete after progress falls back below the threshold', async () => {
        const store = new InMemoryBranchProgress();
        await store.add('player-1', 'dsa', 2400);
        await store.markComplete('player-1', 'dsa');

        await store.add('player-1', 'dsa', -2400);

        const read = await store.progressesFor('player-1', ['dsa']);
        expect(read.dsa).toEqual({ progress: 0, complete: true });
    });

    it('forgets everything a player earned', async () => {
        const store = new InMemoryBranchProgress();
        await store.add('gone', 'dsa', 400);
        await store.markComplete('gone', 'dsa');

        await store.forget('gone');

        const progresses = await store.progressesFor('gone', ['dsa']);
        expect(progresses).toEqual({
            dsa: { progress: 0, complete: false }
        });
    });

    it('moves a browser\'s progress onto an account', async () => {
        const store = new InMemoryBranchProgress();
        await store.add('browser', 'dsa', 400);
        await store.markComplete('browser', 'dsa');

        await store.reassign('browser', 'account');

        const progresses = await store.progressesFor('account', ['dsa']);
        expect(progresses).toEqual({
            dsa: { progress: 400, complete: true }
        });
        const browserProgress = await store.progressFor('browser', 'dsa');
        expect(browserProgress).toBe(0);
    });

    it('leaves a branch the account already earned on alone', async () => {
        const store = new InMemoryBranchProgress();
        await store.add('account', 'dsa', 1000);
        await store.add('browser', 'dsa', 400);

        await store.reassign('browser', 'account');

        const accountProgress = await store.progressFor('account', 'dsa');
        expect(accountProgress).toBe(1000);
        const browserProgress = await store.progressFor('browser', 'dsa');
        expect(browserProgress).toBe(0);
    });
});

describe('PostgresBranchProgress', () => {
    it('answers zero rather than a figure built on half the data', async () => {
        const store = branchProgressWithoutADatabase();
        const progress = await store.progressFor('player-1', 'dsa');
        expect(progress).toBe(0);
    });

    it('answers zero for every branch when a batch read cannot run', async () => {
        const store = branchProgressWithoutADatabase();
        const read = await store.progressesFor('player-1', ['dsa', 'security']);

        expect(read).toEqual({
            dsa: { progress: 0, complete: false },
            security: { progress: 0, complete: false }
        });
    });

    it('asks nothing when the caller asks about no branches', async () => {
        const store = branchProgressWithoutADatabase();
        const read = await store.progressesFor('player-1', []);
        expect(read).toEqual({});
    });

    // The sitting must survive a database that is down, which is what the
    // fallback is for. It costs durability and never the sitting.
    it('keeps the sitting alive by falling back to memory on a failed write', async () => {
        const store = branchProgressWithoutADatabase();

        const total = await store.add('player-1', 'dsa', 400);
        expect(total).toBe(400);
    });
});
