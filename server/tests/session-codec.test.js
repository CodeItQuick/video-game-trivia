import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const { encodeSession, decodeSession } = require('../src/session-codec.js');
const { SessionStore } = require('../src/session-store.js');
const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');
const { gzipSync, gunzipSync } = require('node:zlib');

const silent = { info() {}, error() {} };

// Math.random() at 0 draws the first question left in the tier
// (tiered-questioner.ts:138), so every sitting here asks the same questions.
beforeEach(() => {
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValue(0);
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

/**
A sitting on one bank, as `/api/` starts it, with no question asked yet.
*/
function sessionOfAPlannedMix() {
    const questioner = QuestionerFactory.create('developer');
    questioner.drawPlannedMix();
    const store = new SessionStore({ logger: silent });
    const session = store.create('id', 'developer', questioner);
    session.game.add('Evan');
    return session;
}

describe('session codec', () => {
    it('restores the player, the score and the recorded attempts', () => {
        const session = playedSession('developer');
        const encoded = encodeSession(session);
        const restored = decodeSession(encoded);

        const player = restored.game.currentPlayer();
        expect(player.name).toBe('Evan');
        const original = session.game.currentPlayer();
        expect(player.mmr).toBe(original.mmr);
        expect(player.mmr).toBeGreaterThan(2000);
        expect(player.correctAnswers).toBe(1);
        const statistics = restored.game.getStatistics();
        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).toBe(1);
        expect(restored.reviews).toEqual([{ questionText: 'asked' }]);
        expect(restored.questionerType).toBe('developer');
    });

    it('restores a questioner that can still ask and score the next question', () => {
        const session = playedSession('developer');
        const encoded = encodeSession(session);
        const restored = decodeSession(encoded);

        const [category, question] = restored.game.askQuestion();
        // The played sitting took easy[0], so the restored bank serves easy[1].
        expect(category).toBe('The category is Junior Developer');
        const freshBank = QuestionerFactory.create('developer');
        const secondEasy = freshBank.easy[1];
        const secondEasyMessage = secondEasy.message();
        expect(question[0]).toBe(secondEasyMessage);
        const answer = restored.game.answerQuestion(0);
        expect(answer).toHaveProperty('isCorrect');
    });

    it('restores the personality state of a work-style sitting', () => {
        const session = playedSession('work-style');
        const before = session.game.getPersonalityScores();

        const encoded = encodeSession(session);
        const restored = decodeSession(encoded);

        const scores = restored.game.getPersonalityScores();
        expect(scores).toEqual(before);
        const restoredType = restored.game.getPersonalityType();
        const originalType = session.game.getPersonalityType();
        expect(restoredType).toBe(originalType);
    });

    it('restores a leadership sitting, which keeps its own pools', () => {
        const session = playedSession('leadership');
        const encoded = encodeSession(session);
        const restored = decodeSession(encoded);

        // With the draw fixed, a restored pool serves the item the original serves next.
        const restoredNext = restored.game.askQuestion()[1][0];
        const originalNext = session.game.askQuestion()[1][0];
        expect(restoredNext).toBe(originalNext);
    });

    // QUIZ-1350. With the draw at 0 a sitting asks the junior questions of the mix first.
    it('keeps the part of the difficulty mix that is left', () => {
        const session = sessionOfAPlannedMix();
        session.game.askQuestion();
        session.game.askQuestion();

        const encoded = encodeSession(session);
        const restored = decodeSession(encoded);

        restored.game.askQuestion();
        const category = restored.game.getCurrentCategory();
        expect(category).toBe('medium');
    });

    it('continues a sitting that was stored before the mix existed', () => {
        const session = sessionOfAPlannedMix();
        delete session.game.questioner.slotsLeft;

        const encoded = encodeSession(session);
        const restored = decodeSession(encoded);

        restored.game.askQuestion();
        const category = restored.game.getCurrentCategory();
        expect(category).toBe('easy');
    });
});

/**
A snapshot whose first question key names a question no bank holds, which is
what a deploy that rewords a stem leaves behind. The stem is part of the key,
so rewording one and deleting it are the same event to a snapshot.
*/
function snapshotOfARewordedBank(questionerType) {
    const session = playedSession(questionerType);
    const encoded = encodeSession(session);
    const compressed = Buffer.from(encoded, 'base64');
    const decompressed = gunzipSync(compressed);
    const text = decompressed.toString();

    const reworded = text.replace(/"q":"[^"]+"/, '"q":"gone"');
    const rewordedBytes = Buffer.from(reworded);
    const recompressed = gzipSync(rewordedBytes);
    const rewordedSnapshot = recompressed.toString('base64');
    return rewordedSnapshot;
}

describe('a snapshot taken against a bank that has since changed', () => {
    it('reports the session as gone rather than one with a hole in it', () => {
        const snapshot = snapshotOfARewordedBank('developer');
        const decoded = decodeSession(snapshot);
        expect(decoded).toBeNull();
    });

    it('keeps a sitting whose questions are all still in the bank', () => {
        const session = playedSession('developer');
        const encoded = encodeSession(session);

        const decoded = decodeSession(encoded);
        expect(decoded).toMatchObject({ questionerType: 'developer', reviews: [{ questionText: 'asked' }] });
    });
});
