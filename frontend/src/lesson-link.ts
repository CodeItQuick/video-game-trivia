/**
Reading a lesson id out of the page URL. QUIZ-539. The same query-param
approach as `track-link.ts`, since the app has no router.
*/
export type LessonLink =
  | { kind: 'none' }
  | { kind: 'lesson'; id: string; step: number }
  | { kind: 'list'; area: string }
  | { kind: 'folklore'; area: string };

/**
Read `?lesson=`. Never throws: a malformed query string or an empty param reads as none.
*/
export function lessonLinkFromLocation(search: string): LessonLink {
  let requested: string | null;
  let area: string | null;
  let folklore: string | null;
  let step: number;
  try {
    const parameters = new URLSearchParams(search);
    requested = parameters.get('lesson');
    area = parameters.get('lessons');
    folklore = parameters.get('folklore');
    const requestedStep = parameters.get('step');
    step = Number(requestedStep);
  } catch {
    return { kind: 'none' };
  }

  // QUIZ-540. One lesson wins over the list of a branch.
  // QUIZ-603. A missing or malformed step reads as the first.
  if (requested) {
    const isWholeStep = Number.isSafeInteger(step);
    const isPastFirst = step >= 1;
    const isUsableStep = isWholeStep && isPastFirst;
    const lessonStep = isUsableStep ? step : 1;
    return { kind: 'lesson', id: requested, step: lessonStep };
  }
  if (area) {return { kind: 'list', area };}
  // QUIZ-492. The folklore of one area.
  return folklore ? { kind: 'folklore', area: folklore } : { kind: 'none' };
}
