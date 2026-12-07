import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { rankedGameOvers, edgesOf } from '../support/quiz-game-over';

// The nine MMR-ranked game-over wrappers share one shape: an intro line, the
// final MMR, and a rank read off a ladder. Only the words differ, so the spec
// is parameterised over the catalog and every quiz gets its own named tests.

const mountAt = (component: (typeof rankedGameOvers)[number]['component'], finalMmr: number) =>
  mount(component, { props: { finalMmr } });

for (const quiz of rankedGameOvers) {
  describe(`${quiz.id} game over`, () => {
    it('names the quiz that was completed', () => {
      const text = mountAt(quiz.component, 2500).text();
      expect(text).toContain(quiz.intro);
    });

    it('shows the final MMR it was given', () => {
      const text = mountAt(quiz.component, 3142).text();
      expect(text).toContain('3142');
    });

    for (const [index, band] of quiz.bands.entries()) {
      for (const mmr of edgesOf(quiz.bands, index)) {
        it(`ranks ${mmr} MMR as ${band.rank}`, () => {
          const text = mountAt(quiz.component, mmr).text();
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
