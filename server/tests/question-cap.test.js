import { describe, it, expect } from 'vitest';
import { createRequire } from 'module';

/**
 * QUIZ-148. One player is ever asked forty questions of a bank.
 *
 * `dev_questions` holds 550 and every other branch of the Backend Developer
 * track holds 40, so without a cap Staff on Fundamentals costs fourteen times
 * what Staff on Security costs. The cap is what makes the ladder even, and it
 * is the denominator QUIZ-147 divides by.
 */
const require = createRequire(import.meta.url);
const {
    questionerForPlayer,
    bankQuestions,
    bankSize,
    ADAPTIVE_DRAW,
} = require('../src/player-questioner.js');
const { QUESTION_CAP } = require('../src/domain/dist/role-track.js');
const { questionKey } = require('../src/question-key.js');

/** Every question left in a player's bank, by key. */
function bankFor(questionerType, playerId) {
    const { questioner } = questionerForPlayer(
        questionerType, ADAPTIVE_DRAW, new Set(), new Set(), [], playerId,
    );
    return ['easy', 'medium', 'hard', 'extreme']
        .flatMap(tier => questioner[tier])
        .map(question => questionKey(question));
}

describe('a bank larger than the cap', () => {
    it('is cut to the cap, not served whole', () => {
        expect(bankQuestions('developer').length).toBeGreaterThan(QUESTION_CAP);

        expect(bankFor('developer', 'capped-player')).toHaveLength(QUESTION_CAP);
    });

    it('is the same forty on every visit, so the denominator does not move', () => {
        const first = bankFor('developer', 'steady-player');
        const second = bankFor('developer', 'steady-player');

        expect(second).toEqual(first);
    });

    it('is a different forty for the next player, so the rest of the bank stays in use', () => {
        const mine = new Set(bankFor('developer', 'player-one'));
        const theirs = bankFor('developer', 'player-two');

        expect(theirs.some(key => !mine.has(key))).toBe(true);
    });

    it('gives a visitor with no id a bank of the same size as everyone else', () => {
        expect(bankFor('developer', '')).toHaveLength(QUESTION_CAP);
    });
});

describe('a bank at or under the cap', () => {
    it('is served whole', () => {
        const authored = bankQuestions('security').length;

        expect(authored).toBeLessThanOrEqual(QUESTION_CAP);
        expect(bankFor('security', 'small-bank-player')).toHaveLength(authored);
    });
});

describe('the bank size QUIZ-147 divides by', () => {
    it('is the cap for a bank larger than it', () => {
        expect(bankSize('developer')).toBe(QUESTION_CAP);
    });

    it('is its own size for a bank smaller than the cap', () => {
        expect(bankSize('security')).toBe(bankQuestions('security').length);
    });

    it('is null for a quiz with no tiers to count', () => {
        expect(bankSize('leadership')).toBeNull();
    });
});
