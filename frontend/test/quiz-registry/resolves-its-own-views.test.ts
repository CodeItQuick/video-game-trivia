import { describe, it, expect } from 'vitest';
import type { Component } from 'vue';
import { quizDefinitionFor, quizRegistry, type QuizDefinition } from '../../src/quiz-registry/quiz-registry';
import TieredStatistics from '../../src/components/TieredStatistics.vue';

// Each quiz folder holds one definition beside its own GameOver.vue and
// Statistics.vue. The folder is found by the definition's id, because the id
// and the folder name differ for `frontend` (frontend-specialisation).
const definitions = import.meta.glob<Record<string, QuizDefinition>>('../../src/quizzes/*/*.definition.ts', { eager: true });
const views = import.meta.glob<Component>('../../src/quizzes/*/{GameOver,Statistics}.vue', { eager: true, import: 'default' });
const folderEntries = Object.entries(definitions).map(([path, module]) => {
  const { id } = Object.values(module)[0];
  const folder = path.slice(0, path.lastIndexOf('/'));
  return [id, folder];
});
const folderOf = Object.fromEntries(folderEntries);

/**
QUIZ-297. The check `lobby-smoke.spec.ts` used to make, without a browser.

Three views resolve a definition with `quizDefinitionFor(props.questionerType)`,
which falls back to the first quiz in the registry.
A quiz the lookup misses does not fail: it silently renders the Developer
Quiz's results screen and its completion sentence, which reads as the wrong
quiz rather than as a bug.

The smoke test caught that by starting all 16 quizzes the lobby listed.
QUIZ-298 leaves 13 startable, so a browser can no longer reach them all. The
fallback is a registry lookup, so this asserts it over all 20 — the unplaced
quizzes and the hidden ones included, which the lobby never reached either.
*/
describe('every quiz resolves its own views', () => {
  it('answers to a questionerType no other quiz claims', () => {
    const types = quizRegistry.map(quiz => quiz.questionerType);

    expect(new Set(types).size, types.join(', ')).toBe(types.length);
  });

  for (const quiz of quizRegistry) {
    // QUIZ-717: a folder with no Statistics.vue of its own uses the shared panel.
    const ownStatistics = views[`${folderOf[quiz.id]}/Statistics.vue`];
    const statistics = ownStatistics === undefined
      ? { name: 'the shared statistics panel', component: TieredStatistics }
      : { name: 'its own statistics panel', component: ownStatistics };

    it(`finds ${quiz.id} by its own questionerType, not the fallback`, () => {
      expect(quizDefinitionFor(quiz.questionerType).id).toBe(quiz.id);
    });

    // QUIZ-718: a folder with no GameOver.vue builds its screen from data in
    // its definition, which the uniqueness test below covers.
    const ownGameOver = views[`${folderOf[quiz.id]}/GameOver.vue`];
    if (ownGameOver !== undefined) {
      it(`gives ${quiz.id} its own results screen`, () => {
        expect(quiz.gameOverComponent).toBe(ownGameOver);
      });
    }

    it(`gives ${quiz.id} ${statistics.name}`, () => {
      expect(quiz.statisticsComponent).toBe(statistics.component);
    });
  }

  it('gives no two quizzes the same results screen', () => {
    const screens = quizRegistry.map(quiz => quiz.gameOverComponent);

    expect(new Set(screens).size).toBe(quizRegistry.length);
  });

  it('falls back to the developer quiz only for a type nothing claims', () => {
    // The fallback itself is correct behaviour and stays. What must not happen
    // is a real quiz reaching it, which the case above covers.
    expect(quizDefinitionFor('no-questioner-answers-to-this').id).toBe('developer');
  });
});
