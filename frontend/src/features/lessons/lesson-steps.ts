import type { LessonView, StepKey } from './lesson-types';
import { forgetBets } from './play/lesson-bet';

export type LessonStep = { key: string; title: string };

const TITLES: Record<Exclude<StepKey, 'findings'>, (lesson: LessonView) => string> = {
  bet: lesson => lesson.bet?.belief ?? '',
  play: () => 'Play',
  decide: () => 'Decide',
  idea: lesson => lesson.headings?.idea ?? '',
  game: lesson => lesson.game?.heading ?? '',
  show: lesson => lesson.headings?.show ?? '',
  gapGuesser: lesson => lesson.gapGuesser?.heading ?? '',
  detective: lesson => lesson.detective?.heading ?? '',
  myth: lesson => lesson.myth?.heading ?? '',
  apply: lesson => lesson.headings?.apply ?? '',
  shipIt: lesson => lesson.shipIt?.heading ?? '',
  // QUIZ-1410. With claims to prove, the page asks three questions in place of five.
  close: lesson => (lesson.prove ? 'Prove it in 3 questions' : lesson.headings?.close ?? ''),
  sources: () => 'Sources',
};

/**
The pages of a lesson, in its `order`. QUIZ-603, QUIZ-725. The domain build checks that the order names
each page of the lesson once (`stepKeysOf`). `findings` is one page for each finding, keyed `findings:<index>`. QUIZ-726.
*/
export function lessonSteps(lesson: LessonView): LessonStep[] {
  const steps = lesson.order.flatMap(key => {
    if (key === 'findings') {
      const findingSteps = (lesson.findings ?? []).map((finding, index) => ({ key: `findings:${index}`, title: finding.heading }));
      return findingSteps;
    }
    const title = TITLES[key](lesson);
    const step: LessonStep = { key, title };
    return step;
  });
  return steps;
}

/**
QUIZ-675. The step where this browser left each lesson. The server keeps the
step too (QUIZ-1186), and wins. This copy covers a lesson that was started
before it did. Storage that throws reads as step 1.
*/
const STEP_PREFIX = 'quiz.lessonStep.';
const storageKey = (lessonId: string) => `${STEP_PREFIX}${lessonId}`;

/**
QUIZ-1193. A reset starts every lesson at step 1 here too, with no bet. QUIZ-1407.
*/
export function forgetSteps(): void {
  forgetBets();
  try {
    const keys = Object.keys(localStorage).filter(key => key.startsWith(STEP_PREFIX));
    for (const key of keys) {localStorage.removeItem(key);}
  } catch {
    // Private mode. There is nothing stored to forget.
  }
}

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
