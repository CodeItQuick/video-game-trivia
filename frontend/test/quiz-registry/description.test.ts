import { describe, it, expect } from 'vitest';
import { quizRegistry } from '../../src/quiz-registry/quiz-registry';

/**
QUIZ-121. The field is only worth adding if every entry fills it, the three
hidden ones included: four views look a definition up by questionerType, and
a miss falls through to the developer entry.
*/
describe('every quiz description', () => {
  for (const quiz of quizRegistry) {
    const name = `exists and ends as a sentence for ${quiz.id}`;
    it(name, () => {
      const description = quiz.description.trim();
      expect(description).toMatch(/^\S.*\.$/s);
    });
  }

  it('is distinct, so no two quizzes claim to measure the same thing', () => {
    const descriptions = quizRegistry.map(quiz => quiz.description);

    const distinctCount = new Set(descriptions).size;
    expect(distinctCount).toBe(descriptions.length);
  });

  // QUIZ-669 dropped the "Measures whether you" prefix: on the track page it
  // started twelve cards with the same words, and the subtitle now says it once.
  for (const quiz of quizRegistry) {
    const name = `names what the score of ${quiz.id} measures rather than restating the label`;
    it(name, () => {
      const openingAsWritten = quiz.description.slice(0, quiz.label.length);
      const opening = openingAsWritten.toLowerCase();
      const label = quiz.label.toLowerCase();
      expect(opening).not.toBe(label);
    });
  }

  const surveys = quizRegistry.filter(quiz => quiz.answerStyle === 'likert');

  it('includes at least one survey', () => {
    expect(surveys).not.toHaveLength(0);
  });

  for (const survey of surveys) {
    const name = `says ${survey.id} has no score, so it cannot be read as a test`;
    it(name, () => {
      expect(survey.description).toContain('no right answer');
    });
  }
});
