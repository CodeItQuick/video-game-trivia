import { describe, it, expect } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { encodeSession, decodeSession } = require('../src/session-codec.js');
const { SessionStore } = require('../src/session-store.js');

const silent = { info() {}, error() {} };

/** A sitting that has a player, one asked question and one recorded answer. */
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
        expect(restored.game.getStatistics().getTotalAttempts()).toBe(1);
        expect(restored.reviews).toEqual([{ questionText: 'asked' }]);
        expect(restored.questionerType).toBe('developer');
    });

    it('restores a questioner that can still ask and score the next question', () => {
        const restored = decodeSession(encodeSession(playedSession('developer')));

        const [category, question] = restored.game.askQuestion();
        expect(category).toBe('The category is Junior Developer');
        expect(question[0].length).toBeGreaterThan(0);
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
        const restored = decodeSession(encodeSession(playedSession('leadership')));

        expect(restored.game.askQuestion()[1][0].length).toBeGreaterThan(0);
    });
});
