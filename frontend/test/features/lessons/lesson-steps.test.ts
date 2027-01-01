import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { lessonSteps } from '../../../src/features/lessons/lesson-steps';
import type { LessonView } from '../../../src/features/lessons/lesson-types';

const ORDERED_LESSON = 'same-request-different-words';
const stepKeys = (lesson: (typeof allLessons)[number]) => {
  const steps = lessonSteps(lesson as unknown as LessonView);
  const keys = steps.map(step => step.key);
  return keys;
};
// `findings:0`, `findings:1` and so on are the pages of the one `findings` key.
const pagesOf = (lesson: (typeof allLessons)[number]) => {
  const keys = stepKeys(lesson);
  const pageNames = keys.map(key => {
    const keyParts = key.split(':', 1);
    return keyParts[0];
  });
  const pages = new Set(pageNames);
  return [...pages];
};
const stepKeysEntry = (lesson: (typeof allLessons)[number]): [string, string[]] => [lesson.id, stepKeys(lesson)];

describe('lessonSteps', () => {
  for (const lesson of allLessons) {
    const name = `follows the order of ${lesson.id}`;
    it(name, () => {
      const pages = pagesOf(lesson);
      expect(pages).toEqual(lesson.order);
    });
  }

  // QUIZ-744. The snapshot holds the step keys of every lesson from before the old format was deleted.
  it('keeps the steps and their order of every lesson', () => {
    const entries = allLessons.map(lesson => stepKeysEntry(lesson));
    const stepKeysById = Object.fromEntries(entries);
    expect(stepKeysById).toMatchSnapshot();
  });

  it('gives each finding its own page', () => {
    const lesson = allLessons.find(candidate => candidate.id === ORDERED_LESSON)!;

    const keys = stepKeys(lesson);
    expect(keys).toEqual([
      'idea', 'game', 'gapGuesser', 'findings:0', 'findings:1', 'findings:2', 'findings:3', 'findings:4', 'detective', 'show', 'shipIt', 'close', 'sources',
    ]);
  });
});
