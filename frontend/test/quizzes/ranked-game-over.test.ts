import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { rankedGameOvers, edgesOf } from '../support/quiz-game-over';

// The MMR-ranked game-over wrappers share one shape: an intro line, the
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
  it('covers the quizzes that rank a final MMR', () => {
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
      'vibe-coding',
    ]);
  });
});

describe('the color of a rank', () => {
  const cases = [
    { quizId: 'vibe-coding', mmr: 1999, color: 'text-incorrect' },
    { quizId: 'vibe-coding', mmr: 2399, color: 'text-rose-text' },
    { quizId: 'vibe-coding', mmr: 2849, color: 'text-amber' },
    { quizId: 'vibe-coding', mmr: 3249, color: 'text-accent' },
    { quizId: 'vibe-coding', mmr: 3699, color: 'text-accent' },
    { quizId: 'vibe-coding', mmr: 3700, color: 'text-rose' },
    // This ladder has one rank fewer.
    { quizId: 'software-testing', mmr: 3999, color: 'text-accent' },
    { quizId: 'software-testing', mmr: 4000, color: 'text-rose' },
  ];
  for (const { quizId, mmr, color } of cases) {
    it(`shows ${mmr} MMR in ${quizId} as ${color}`, () => {
      const quiz = rankedGameOvers.find(one => one.id === quizId)!;
      const wrapper = mountAt(quiz.component, mmr);
      const rank = wrapper.find('p.text-2xl');
      expect(rank.classes()).toEqual(['text-2xl', 'font-bold', 'mt-2', color]);
    });
  }
});
