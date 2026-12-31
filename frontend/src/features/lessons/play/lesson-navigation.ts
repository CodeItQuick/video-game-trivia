import type { InjectionKey } from 'vue';

/**
QUIZ-1407. How a screen inside the lesson page moves to another step with no page load.
The marks of the head sit deep inside a toy, so the page provides this.
*/
export type LessonNavigation = {
  stepHref: (index: number) => string;
  goToStep: (event: MouseEvent, index: number) => void;
};

export const LESSON_NAVIGATION: InjectionKey<LessonNavigation> = Symbol('lesson navigation');

/**
Outside a lesson page, as in the test of one toy, a mark is a plain link.
*/
export const PLAIN_NAVIGATION: LessonNavigation = {
  stepHref: index => `?step=${index + 1}`,
  goToStep: () => {},
};
