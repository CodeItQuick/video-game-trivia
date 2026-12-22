/**
Reading a lesson id out of the page URL. QUIZ-539. The same query-param
approach as `track-link.ts`, since the app has no router.
*/
export type LessonLink =
  | { kind: 'none' }
  | { kind: 'lesson'; id: string; step: number }
  | { kind: 'list'; area: string }
  | { kind: 'folklore'; area: string }
  | { kind: 'progress'; area: string }
  // QUIZ-1171, QUIZ-1173, QUIZ-1184.
  | { kind: 'mistakes' }
  | { kind: 'reviews' }
  | { kind: 'practice'; id: string };

/**
Read `?lesson=`. Never throws: a malformed query string or an empty param reads as none.
*/
export function lessonLinkFromLocation(search: string): LessonLink {
  let requested: string | null;
  let area: string | null;
  let folklore: string | null;
  let progress: string | null;
  let practice: string | null;
  let isMistakes: boolean;
  let isReviews: boolean;
  let step: number;
  try {
    const parameters = new URLSearchParams(search);
    requested = parameters.get('lesson');
    area = parameters.get('lessons');
    folklore = parameters.get('folklore');
    progress = parameters.get('progress');
    practice = parameters.get('practice');
    isMistakes = parameters.has('mistakes');
    isReviews = parameters.has('reviews');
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
  // QUIZ-1126. The progress page of one branch.
  if (progress) {return { kind: 'progress', area: progress };}
  if (practice) {return { kind: 'practice', id: practice };}
  if (isMistakes) {return { kind: 'mistakes' };}
  if (isReviews) {return { kind: 'reviews' };}
  // QUIZ-492. The folklore of one area.
  return folklore ? { kind: 'folklore', area: folklore } : { kind: 'none' };
}

/**
QUIZ-994. `?track=` beside a lesson link: the track the player came from.
A branch that two tracks share links back to it.
*/
export function lessonTrackFromLocation(search: string): string | undefined {
  try {
    const track = new URLSearchParams(search).get('track');
    return track || undefined;
  } catch {
    return undefined;
  }
}

/**
QUIZ-994. A link or API path that keeps the track the player came from.
No track leaves it as it is.
*/
export function withTrack(href: string, trackId: string | null | undefined): string {
  if (!trackId) {return href;}
  const separator = href.includes('?') ? '&' : '?';
  return `${href}${separator}track=${encodeURIComponent(trackId)}`;
}
