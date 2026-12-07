import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { lessonSteps } from '../../../src/features/lessons/lesson-steps';
import type { LessonView } from '../../../src/features/lessons/lesson-types';

const ORDERED_LESSON = 'how-much-format-moves-a-model';
const stepKeys = (lesson: (typeof allLessons)[number]) => lessonSteps(lesson as unknown as LessonView).map(step => step.key);
// `findings:0`, `findings:1` and so on are the pages of the one `findings` key.
const pagesOf = (lesson: (typeof allLessons)[number]) => {
  const pageNames = stepKeys(lesson).map(key => key.split(':', 1)[0]);
  return [...new Set(pageNames)];
};
const stepKeysEntry = (lesson: (typeof allLessons)[number]): [string, string[]] => [lesson.id, stepKeys(lesson)];

describe('lessonSteps', () => {
  for (const lesson of allLessons) {
    it(`follows the order of ${lesson.id}`, () => {
      expect(pagesOf(lesson)).toEqual(lesson.order);
    });
  }

  // QUIZ-744. The snapshot holds the step keys of every lesson from before the old format was deleted.
  it('keeps the steps and their order of every lesson', () => {
    const entries = allLessons.map(lesson => stepKeysEntry(lesson));
    expect(Object.fromEntries(entries)).toMatchSnapshot();
  });

  it('gives each finding its own page', () => {
    const lesson = allLessons.find(candidate => candidate.id === ORDERED_LESSON)!;

    expect(stepKeys(lesson)).toEqual([
      'idea', 'gapGuesser', 'findings:0', 'findings:1', 'findings:2', 'findings:3', 'findings:4', 'show', 'shipIt', 'close', 'sources',
    ]);
  });
});
