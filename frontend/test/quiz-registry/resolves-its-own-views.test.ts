import { describe, it, expect } from 'vitest';
import { quizDefinitionFor, quizRegistry } from '../../src/quiz-registry/quiz-registry';

/**
 * QUIZ-297. The check `lobby-smoke.spec.ts` used to make, without a browser.
 *
 * Three views resolve a definition with `quizDefinitionFor(props.questionerType)`,
 * which falls back to the first quiz in the registry.
 * A quiz the lookup misses does not fail: it silently renders the Developer
 * Quiz's results screen and its completion sentence, which reads as the wrong
 * quiz rather than as a bug.
 *
 * The smoke test caught that by starting all 16 quizzes the lobby listed.
 * QUIZ-298 leaves 13 startable, so a browser can no longer reach them all. The
 * fallback is a registry lookup, so this asserts it over all 20 — the unplaced
 * quizzes and the hidden ones included, which the lobby never reached either.
 */
describe('every quiz resolves its own views', () => {
  it('answers to a questionerType no other quiz claims', () => {
    const types = quizRegistry.map(quiz => quiz.questionerType);

    expect(new Set(types).size, types.join(', ')).toBe(types.length);
  });

  it('finds itself by its own questionerType, not the fallback', () => {
    for (const quiz of quizRegistry) {
      expect(quizDefinitionFor(quiz.questionerType).id, quiz.id).toBe(quiz.id);
    }
  });

  it('carries both result views, so neither renders the wrong one', () => {
    for (const quiz of quizRegistry) {
      expect(quiz.gameOverComponent, `${quiz.id} gameOverComponent`).toBeTruthy();
      expect(quiz.statisticsComponent, `${quiz.id} statisticsComponent`).toBeTruthy();
    }
  });

  it('falls back to the developer quiz only for a type nothing claims', () => {
    // The fallback itself is correct behaviour and stays. What must not happen
    // is a real quiz reaching it, which the case above covers.
    expect(quizDefinitionFor('no-questioner-answers-to-this').id).toBe('developer');
  });
});
