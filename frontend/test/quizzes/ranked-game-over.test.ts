import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { rankedGameOvers, edgesOf } from '../support/quiz-game-over';

// The nine MMR-ranked game-over wrappers share one shape: an intro line, the
// final MMR, and a rank read off a ladder. Only the words differ, so the spec
// is parameterised over the catalog and every quiz gets its own named tests.

const mountAt = (component: (typeof rankedGameOvers)[number]['component'], finalMmr: number) =>
  mount(component, { props: { finalMmr } });

for (const quiz of rankedGameOvers) {
  const title = `${quiz.id} game over`;
  describe(title, () => {
    it('names the quiz that was completed', () => {
      const wrapper = mountAt(quiz.component, 2500);
      const text = wrapper.text();
      expect(text).toContain(quiz.intro);
    });

    it('shows the final MMR it was given', () => {
      const wrapper = mountAt(quiz.component, 3142);
      const text = wrapper.text();
      expect(text).toContain('3142');
    });

    const indexedBands = quiz.bands.entries();
    for (const [index, band] of indexedBands) {
      const edges = edgesOf(quiz.bands, index);
      for (const mmr of edges) {
        const name = `ranks ${mmr} MMR as ${band.rank}`;
        it(name, () => {
          const wrapper = mountAt(quiz.component, mmr);
          const text = wrapper.text();
          expect(text).toContain(band.rank);
        });
      }
    }
  });
}

describe('the ranked game-over catalog', () => {
  it('covers the ten quizzes that rank a final MMR', () => {
    const ids = rankedGameOvers.map(quiz => quiz.id);
    expect(ids).toEqual([
      'agile',
      'code-quality',
      'developer',
      'devops',
      'folklore',
      'frontend-specialisation',
      'grade-the-claim',
      'security',
      'software-testing',
      'system-design',
    ]);
  });
});
