import type { LessonView } from './lesson-types';

export type LessonStep = { key: string; title: string };

/** The pages of a lesson, in page order. QUIZ-603. Every lesson is a game, so every lesson has steps. QUIZ-620. */
export function lessonSteps(lesson: LessonView): LessonStep[] {
  const steps: (LessonStep | false)[] = [
    { key: 'idea', title: lesson.headings.idea },
    Boolean(lesson.game) && { key: 'game', title: lesson.game?.heading ?? '' },
    { key: 'show', title: lesson.headings.show },
    Boolean(lesson.gapGuesser) && { key: 'gapGuesser', title: lesson.gapGuesser?.heading ?? '' },
    { key: 'why', title: lesson.headings.why },
    { key: 'evidence', title: lesson.headings.evidence },
    Boolean(lesson.detective) && { key: 'detective', title: lesson.detective?.heading ?? '' },
    Boolean(lesson.myth) && { key: 'myth', title: lesson.myth?.heading ?? '' },
    { key: 'apply', title: lesson.headings.apply },
    Boolean(lesson.shipIt) && { key: 'shipIt', title: lesson.shipIt?.heading ?? '' },
    { key: 'close', title: lesson.headings.close },
    { key: 'sources', title: 'Sources' },
  ];
  return steps.filter((step): step is LessonStep => step !== false);
}
