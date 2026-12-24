import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { InMemoryLearnerStore, defectCounts, rankedReports } = require('../src/learner-store');

const REPORT = { questionerType: 'security', questionKey: 'key-1', topic: 'Injection', questionText: 'What stops an injection?', reason: 'unclear', comment: '' };

describe('InMemoryLearnerStore settings', () => {
    it('changes one choice and keeps the others', async () => {
        const store = new InMemoryLearnerStore();
        await store.changeSettings('player-1', { dailyTarget: 5, path: 'personal' });
        await store.changeSettings('player-1', { dailyTarget: 8 });

        const settings = await store.settingsFor('player-1');
        expect(settings).toEqual({ dailyTarget: 8, path: 'personal' });
    });

    it('keeps the choices of the account when a browser moves onto it', async () => {
        const store = new InMemoryLearnerStore();
        await store.changeSettings('guid-1', { dailyTarget: 5, path: 'personal' });
        await store.changeSettings('account-1', { dailyTarget: 20 });
        await store.reassign('guid-1', 'account-1');

        const settings = await store.settingsFor('account-1');
        expect(settings).toEqual({ dailyTarget: 20, path: 'personal' });
    });
});

describe('InMemoryLearnerStore sessions', () => {
    it('answers the newest session of one mode', async () => {
        const store = new InMemoryLearnerStore();
        await store.saveSession({ id: 'p-1', playerId: 'player-1', mode: 'practice', items: [] });
        await store.saveSession({ id: 'p-2', playerId: 'player-1', mode: 'practice', items: [] });
        await store.saveSession({ id: 'r-1', playerId: 'player-1', mode: 'review', items: [] });

        const session = await store.latestSession('player-1', 'practice');
        expect(session.id).toBe('p-2');
    });

    it('forgets the sessions and keeps the choices', async () => {
        const store = new InMemoryLearnerStore();
        await store.saveSession({ id: 'p-1', playerId: 'player-1', mode: 'practice', items: [] });
        await store.changeSettings('player-1', { dailyTarget: 5 });
        await store.forgetSessions('player-1');

        const session = await store.sessionById('p-1');
        const settings = await store.settingsFor('player-1');
        expect(session).toBeNull();
        expect(settings).toEqual({ dailyTarget: 5 });
    });
});

describe('InMemoryLearnerStore reports', () => {
    it('replaces the report of the same player on the same question', async () => {
        const store = new InMemoryLearnerStore();
        await store.report('player-1', REPORT);
        await store.report('player-1', { ...REPORT, reason: 'wrong-answer' });

        const reports = await store.reports();
        expect(reports.map(report => report.reason)).toEqual(['wrong-answer']);
    });

    it('moves the report of a browser onto the account, with its topic', async () => {
        const store = new InMemoryLearnerStore();
        await store.report('guid-1', REPORT);
        await store.reassign('guid-1', 'account-1');

        const reports = await store.reports();
        expect(reports.map(report => [report.playerId, report.topic])).toEqual([['account-1', 'Injection']]);
    });

    it('forgets the reports of one player only', async () => {
        const store = new InMemoryLearnerStore();
        await store.report('player-1', REPORT);
        await store.report('player-2', REPORT);
        await store.forget('player-1');

        const reports = await store.reports();
        expect(reports.map(report => report.playerId)).toEqual(['player-2']);
    });
});

describe('rankedReports', () => {
    it('puts the most reported question first', () => {
        const other = { ...REPORT, questionKey: 'key-2', questionText: 'What is a nonce?' };
        const ranked = rankedReports([REPORT, other, { ...other, playerId: 'player-2' }]);
        expect(ranked.map(question => [question.questionText, question.reports.length])).toEqual([['What is a nonce?', 2], ['What stops an injection?', 1]]);
    });

    it('puts a reported defect before a question that players call clear', () => {
        const clear = { ...REPORT, questionKey: 'key-2', questionText: 'What is a nonce?', reason: 'clear' };
        const ranked = rankedReports([clear, { ...clear, playerId: 'player-2' }, REPORT]);
        expect(ranked.map(question => question.questionText)).toEqual(['What stops an injection?', 'What is a nonce?']);
    });
});

describe('defectCounts', () => {
    it('counts the defects of each question, and leaves out a question that players call clear', () => {
        const other = { ...REPORT, questionKey: 'key-2', reason: 'clear' };
        const counts = defectCounts([REPORT, { ...REPORT, playerId: 'player-2' }, other]);
        expect(counts).toEqual({ 'key-1': 2 });
    });
});
