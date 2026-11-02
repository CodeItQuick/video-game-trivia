import { describe, it, expect } from 'vitest';
import { quizRegistry } from '../../src/quiz-registry/quiz-registry';

/**
 * QUIZ-121. The field is only worth adding if every entry fills it, the three
 * hidden ones included: four views look a definition up by questionerType, and
 * a miss falls through to the developer entry.
 */
describe('every quiz description', () => {
  for (const quiz of quizRegistry) {
    it(`exists and ends as a sentence for ${quiz.id}`, () => {
      expect(quiz.description.trim()).toMatch(/^\S.*\.$/s);
    });
  }

  it('is distinct, so no two quizzes claim to measure the same thing', () => {
    const descriptions = quizRegistry.map(quiz => quiz.description);

    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  for (const quiz of quizRegistry) {
    it(`names what the score of ${quiz.id} measures rather than restating the label`, () => {
      expect(quiz.description).toMatch(/^(Measures|Maps)\b/);
    });
  }

  const surveys = quizRegistry.filter(quiz => quiz.answerStyle === 'likert');

  it('includes at least one survey', () => {
    expect(surveys).not.toHaveLength(0);
  });

  for (const survey of surveys) {
    it(`says ${survey.id} has no score, so it cannot be read as a test`, () => {
      expect(survey.description).toContain('no right answer');
    });
  }
});
