import { describe, it, expect } from 'vitest';
import { createRequire } from 'module';

/**
 * QUIZ-145. A bank draws at random difficulty and a test still climbs.
 *
 * `player-questioner.js` is the one place that knows which kind of sitting is
 * being built, so it is where the two draws are told apart, and it is what this
 * file asserts on. The domain tests own what each draw then does.
 *
 * The app reaches its stores through require, so this file does too.
 */
const require = createRequire(import.meta.url);
const {
    questionerForPlayer,
    roleTrackForPlayer,
    RANDOM_DRAW,
    ADAPTIVE_DRAW,
} = require('../src/player-questioner.js');
const { createAnsweredQuestions } = require('../src/answered-questions.js');

/** The tier each of `count` draws came from. */
function drawnTiers(questioner, count) {
    return Array.from({ length: count }, () => {
        questioner.displayQuestionAndAnswers();
        return questioner.getCurrentCategory();
    });
}

describe('a bank sitting draws at random difficulty', () => {
    it('spreads a single bank across more than one tier', () => {
        const { questioner } = questionerForPlayer('dsa', RANDOM_DRAW, new Set());

        expect(new Set(drawnTiers(questioner, 40)).size).toBeGreaterThan(1);
    });

    it('does not climb when the player answers two in a row correctly', () => {
        const { questioner } = questionerForPlayer('dsa', RANDOM_DRAW, new Set());

        expect(questioner.onAnswerResult(2, 0)).toEqual({ resetCorrect: false, resetWrong: false });
    });
});

describe('a sitting asked for the adaptive draw still climbs', () => {
    it('stays on one tier until the player climbs off it', () => {
        const { questioner } = questionerForPlayer('dsa', ADAPTIVE_DRAW, new Set());

        expect(new Set(drawnTiers(questioner, 6))).toEqual(new Set(['easy']));
    });

    it('climbs a tier on two consecutive correct answers', () => {
        const { questioner } = questionerForPlayer('dsa', ADAPTIVE_DRAW, new Set());

        questioner.onAnswerResult(2, 0);

        expect(questioner.getCurrentCategory()).toBe('medium');
    });
});

describe('the role test keeps the adaptive draw', () => {
    it('climbs across the branches rather than drawing each at random', async () => {
        const { questioner } = await roleTrackForPlayer(
            'backend-developer',
            'draw-mode-player',
            createAnsweredQuestions(),
        );

        questioner.displayQuestionAndAnswers();
        questioner.onAnswerResult(2, 0);

        expect(questioner.getCurrentCategory()).toBe('medium');
    });
});
