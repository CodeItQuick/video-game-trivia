import type { LessonView } from './lesson-types';

export type LessonStep = { key: string; title: string };

/** The pages of a lesson, in page order. QUIZ-603. The domain lists the same pages in `stepKeysOf`. Every lesson is a game, so every lesson has steps. QUIZ-620. */
export function lessonSteps(lesson: LessonView): LessonStep[] {
  // QUIZ-726. Findings take the place of the why and evidence pages, one page each, keyed `findings:<index>`.
  const findings = lesson.findings?.map((finding, index) => ({ key: `findings:${index}`, title: finding.heading }));
  const mythOnFinding = Boolean(lesson.findings?.some(finding => finding.withMyth));
  const steps: (LessonStep | false)[] = [
    { key: 'idea', title: lesson.headings.idea },
    Boolean(lesson.game) && { key: 'game', title: lesson.game?.heading ?? '' },
    { key: 'show', title: lesson.headings.show },
    Boolean(lesson.gapGuesser) && { key: 'gapGuesser', title: lesson.gapGuesser?.heading ?? '' },
    ...(findings ?? [{ key: 'why', title: lesson.headings.why }, { key: 'evidence', title: lesson.headings.evidence }]),
    Boolean(lesson.detective) && { key: 'detective', title: lesson.detective?.heading ?? '' },
    Boolean(lesson.myth) && !mythOnFinding && { key: 'myth', title: lesson.myth?.heading ?? '' },
    Boolean(lesson.apply) && { key: 'apply', title: lesson.headings.apply },
    Boolean(lesson.shipIt) && { key: 'shipIt', title: lesson.shipIt?.heading ?? '' },
    { key: 'close', title: lesson.headings.close },
    { key: 'sources', title: 'Sources' },
  ];
  const present = steps.filter((step): step is LessonStep => step !== false);
  // QUIZ-725. A lesson can set its own order. The domain build checks that it names each page once.
  return lesson.order ? lesson.order.flatMap(key => present.filter(step => step.key.split(':')[0] === key)) : present;
}

/**
 * QUIZ-675. The step where this browser left each lesson, so a card opens a
 * started lesson there. The server stores only started and completed, so a
 * second device opens on step 1. Storage that throws reads as step 1.
 */
const storageKey = (lessonId: string) => `quiz.lessonStep.${lessonId}`;

export function rememberStep(lessonId: string, step: number): void {
  try {
    localStorage.setItem(storageKey(lessonId), String(step));
  } catch {
    // Private mode or full storage. The card opens on step 1.
  }
}

export function rememberedStep(lessonId: string): number {
  try {
    const step = Number(localStorage.getItem(storageKey(lessonId)));
    return Number.isInteger(step) && step >= 1 ? step : 1;
  } catch {
    return 1;
  }
}
