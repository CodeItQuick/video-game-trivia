import { describe, it, expect } from 'vitest';
import type { Component } from 'vue';
import { quizDefinitionFor, quizRegistry, type QuizDefinition } from '../../src/quiz-registry/quiz-registry';
import TieredStatistics from '../../src/components/TieredStatistics.vue';

// Each quiz folder holds one definition beside its own GameOver.vue and
// QuizStatistics.vue. The folder is found by the definition's id, because the id
// and the folder name differ for `frontend` (frontend-specialisation).
const definitions = import.meta.glob<Record<string, QuizDefinition>>('../../src/quizzes/*/*.definition.ts', { eager: true });
const views = import.meta.glob<Component>('../../src/quizzes/*/{GameOver,QuizStatistics}.vue', { eager: true, import: 'default' });
const definitionEntries = Object.entries(definitions);
const folderEntries = definitionEntries.map(([path, module]) => {
  const { id } = Object.values(module)[0]!;
  const lastSlash = path.lastIndexOf('/');
  const folder = path.slice(0, lastSlash);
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

    const distinctCount = new Set(types).size;
    const typeList = types.join(', ');
    expect(distinctCount, typeList).toBe(types.length);
  });

  for (const quiz of quizRegistry) {
    // QUIZ-717: a folder with no QuizStatistics.vue of its own uses the shared panel.
    const ownStatistics = views[`${folderOf[quiz.id]}/QuizStatistics.vue`];
    const statistics = ownStatistics === undefined
      ? { name: 'the shared statistics panel', component: TieredStatistics }
      : { name: 'its own statistics panel', component: ownStatistics };

    const findsName = `finds ${quiz.id} by its own questionerType, not the fallback`;
    it(findsName, () => {
      const found = quizDefinitionFor(quiz.questionerType);
      expect(found.id).toBe(quiz.id);
    });

    // QUIZ-718: a folder with no GameOver.vue builds its screen from data in
    // its definition, which the uniqueness test below covers.
    const ownGameOver = views[`${folderOf[quiz.id]}/GameOver.vue`];
    if (ownGameOver !== undefined) {
      const gameOverName = `gives ${quiz.id} its own results screen`;
      it(gameOverName, () => {
        expect(quiz.gameOverComponent).toBe(ownGameOver);
      });
    }

    const statisticsName = `gives ${quiz.id} ${statistics.name}`;
    it(statisticsName, () => {
      expect(quiz.statisticsComponent).toBe(statistics.component);
    });
  }

  it('gives no two quizzes the same results screen', () => {
    const screens = quizRegistry.map(quiz => quiz.gameOverComponent);

    const distinctCount = new Set(screens).size;
    expect(distinctCount).toBe(quizRegistry.length);
  });

  it('falls back to the developer quiz only for a type nothing claims', () => {
    // The fallback itself is correct behaviour and stays. What must not happen
    // is a real quiz reaching it, which the case above covers.
    const fallback = quizDefinitionFor('no-questioner-answers-to-this');
    expect(fallback.id).toBe('developer');
  });
});
