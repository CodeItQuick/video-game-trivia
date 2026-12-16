import type { LessonView, StepKey } from './lesson-types';

export type LessonStep = { key: string; title: string };

const TITLES: Record<Exclude<StepKey, 'findings'>, (lesson: LessonView) => string> = {
  idea: lesson => lesson.headings.idea,
  game: lesson => lesson.game?.heading ?? '',
  show: lesson => lesson.headings.show,
  gapGuesser: lesson => lesson.gapGuesser?.heading ?? '',
  detective: lesson => lesson.detective?.heading ?? '',
  myth: lesson => lesson.myth?.heading ?? '',
  apply: lesson => lesson.headings.apply,
  shipIt: lesson => lesson.shipIt?.heading ?? '',
  close: lesson => lesson.headings.close,
  sources: () => 'Sources',
};

/**
The pages of a lesson, in its `order`. QUIZ-603, QUIZ-725. The domain build checks that the order names
each page of the lesson once (`stepKeysOf`). `findings` is one page for each finding, keyed `findings:<index>`. QUIZ-726.
*/
export function lessonSteps(lesson: LessonView): LessonStep[] {
  const steps = lesson.order.flatMap(key => {
    if (key === 'findings') {
      const findingSteps = lesson.findings.map((finding, index) => ({ key: `findings:${index}`, title: finding.heading }));
      return findingSteps;
    }
    const title = TITLES[key](lesson);
    const step: LessonStep = { key, title };
    return step;
  });
  return steps;
}

/**
QUIZ-675. The step where this browser left each lesson, so a card opens a
started lesson there. The server stores only started and completed, so a
second device opens on step 1. Storage that throws reads as step 1.
*/
const storageKey = (lessonId: string) => `quiz.lessonStep.${lessonId}`;

export function rememberStep(lessonId: string, step: number): void {
  try {
    const key = storageKey(lessonId);
    const storedStep = String(step);
    localStorage.setItem(key, storedStep);
  } catch {
    // Private mode or full storage. The card opens on step 1.
  }
}

export function rememberedStep(lessonId: string): number {
  try {
    const key = storageKey(lessonId);
    const storedStep = localStorage.getItem(key);
    const step = Number(storedStep);
    const isWholeStep = Number.isSafeInteger(step);
    const isPastFirst = step >= 1;
    const isUsableStep = isWholeStep && isPastFirst;
    const rememberedOrFirst = isUsableStep ? step : 1;
    return rememberedOrFirst;
  } catch {
    return 1;
  }
}
