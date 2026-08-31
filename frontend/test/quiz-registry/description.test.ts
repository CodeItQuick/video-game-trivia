import { describe, it, expect } from 'vitest';
import { quizRegistry } from '../../src/quiz-registry/quiz-registry';

/**
 * QUIZ-121. The field is only worth adding if every entry fills it, the three
 * hidden ones included: four views look a definition up by questionerType, and
 * a miss falls through to the developer entry.
 */
describe('every quiz description', () => {
  it('exists and is one sentence', () => {
    for (const quiz of quizRegistry) {
      expect(quiz.description, quiz.id).toBeTruthy();
      expect(quiz.description.trim().endsWith('.'), quiz.id).toBe(true);
    }
  });

  it('is distinct, so no two quizzes claim to measure the same thing', () => {
    const descriptions = quizRegistry.map(quiz => quiz.description);

    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('names what the score measures rather than restating the label', () => {
    for (const quiz of quizRegistry) {
      expect(/^(Measures|Maps)\b/.test(quiz.description), quiz.id).toBe(true);
    }
  });

  it('says a survey has no score, so it cannot be read as a test', () => {
    const surveys = quizRegistry.filter(quiz => quiz.answerStyle === 'likert');

    expect(surveys).not.toHaveLength(0);
    for (const survey of surveys) {
      expect(survey.description, survey.id).toContain('no right answer');
    }
  });
});
