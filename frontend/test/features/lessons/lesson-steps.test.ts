import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { lessonSteps } from '../../../src/features/lessons/lesson-steps';
import type { LessonView } from '../../../src/features/lessons/lesson-types';

// QUIZ-725. The snapshot holds the step keys of every lesson from before a lesson could set its own order.
const ORDERED_LESSON = 'how-much-format-moves-a-model';
const stepKeys = (lesson: (typeof allLessons)[number]) => lessonSteps(lesson as unknown as LessonView).map(step => step.key);

describe('lessonSteps', () => {
  it('keeps the steps and their order for every lesson that sets no order', () => {
    const others = allLessons.filter(lesson => lesson.id !== ORDERED_LESSON);

    expect(others).toHaveLength(60);
    expect(Object.fromEntries(others.map(lesson => [lesson.id, stepKeys(lesson)]))).toMatchSnapshot();
  });

  it('follows the order of a lesson that sets one', () => {
    const lesson = allLessons.find(candidate => candidate.id === ORDERED_LESSON)!;

    expect(stepKeys(lesson)).toEqual([
      'idea', 'gapGuesser', 'findings:0', 'findings:1', 'findings:2', 'findings:3', 'findings:4', 'show', 'apply', 'shipIt', 'close', 'sources',
    ]);
  });
});
