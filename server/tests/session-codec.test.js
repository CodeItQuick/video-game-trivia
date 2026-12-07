import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { encodeSession, decodeSession } = require('../src/session-codec.js');
const { SessionStore } = require('../src/session-store.js');
const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');
const { gzipSync, gunzipSync } = require('node:zlib');

const silent = { info() {}, error() {} };

// Math.random() at 0 draws the first question left in the tier
// (tiered-questioner.ts:138), so every sitting here asks the same questions.
beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
});
afterEach(() => vi.restoreAllMocks());

/**
A sitting that has a player, one asked question and one recorded answer.
*/
function playedSession(questionerType) {
    const store = new SessionStore({ logger: silent });
    const session = store.create('id', questionerType);
    session.game.add('Evan');
    session.game.askQuestion();
    session.game.correctAnswer();
    session.reviews.push({ questionText: 'asked' });
    return session;
}

describe('session codec', () => {
    it('restores the player, the score and the recorded attempts', () => {
        const session = playedSession('developer');
        const restored = decodeSession(encodeSession(session));

        expect(restored.game.currentPlayer().name).toBe('Evan');
        expect(restored.game.currentPlayer().mmr).toBe(session.game.currentPlayer().mmr);
        expect(restored.game.currentPlayer().mmr).toBeGreaterThan(2000);
        expect(restored.game.currentPlayer().correctAnswers).toBe(1);
        const statistics = restored.game.getStatistics();
        expect(statistics.getTotalAttempts()).toBe(1);
        expect(restored.reviews).toEqual([{ questionText: 'asked' }]);
        expect(restored.questionerType).toBe('developer');
    });

    it('restores a questioner that can still ask and score the next question', () => {
        const restored = decodeSession(encodeSession(playedSession('developer')));

        const [category, question] = restored.game.askQuestion();
        // The played sitting took easy[0], so the restored bank serves easy[1].
        expect(category).toBe('The category is Junior Developer');
        expect(question[0]).toBe(QuestionerFactory.create('developer').easy[1].message());
        expect(restored.game.answerQuestion(0)).toHaveProperty('isCorrect');
    });

    it('restores the personality state of a work-style sitting', () => {
        const session = playedSession('work-style');
        const before = session.game.getPersonalityScores();

        const restored = decodeSession(encodeSession(session));

        expect(restored.game.getPersonalityScores()).toEqual(before);
        expect(restored.game.getPersonalityType()).toBe(session.game.getPersonalityType());
    });

    it('restores a leadership sitting, which keeps its own pools', () => {
        const session = playedSession('leadership');
        const restored = decodeSession(encodeSession(session));

        // With the draw fixed, a restored pool serves the item the original serves next.
        expect(restored.game.askQuestion()[1][0]).toBe(session.game.askQuestion()[1][0]);
    });
});

/**
A snapshot whose first question key names a question no bank holds, which is
what a deploy that rewords a stem leaves behind. The stem is part of the key,
so rewording one and deleting it are the same event to a snapshot.
*/
function snapshotOfARewordedBank(questionerType) {
    const encoded = encodeSession(playedSession(questionerType));
    const text = gunzipSync(Buffer.from(encoded, 'base64')).toString();

    const reworded = text.replace(/"q":"[^"]+"/, '"q":"gone"');
    return gzipSync(Buffer.from(reworded)).toString('base64');
}

describe('a snapshot taken against a bank that has since changed', () => {
    it('reports the session as gone rather than one with a hole in it', () => {
        const decoded = decodeSession(snapshotOfARewordedBank('developer'));
        expect(decoded).toBeNull();
    });

    it('keeps a sitting whose questions are all still in the bank', () => {
        const encoded = encodeSession(playedSession('developer'));

        expect(decodeSession(encoded)).toMatchObject({ questionerType: 'developer', reviews: [{ questionText: 'asked' }] });
    });
});
