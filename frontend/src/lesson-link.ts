/**
 * Reading a lesson id out of the page URL. QUIZ-539. The same query-param
 * approach as `track-link.ts`, since the app has no router.
 */
export type LessonLink =
  | { kind: 'none' }
  | { kind: 'lesson'; id: string };

/** Read `?lesson=`. Never throws: a malformed query string or an empty param reads as none. */
export function lessonLinkFromLocation(search: string): LessonLink {
  let requested: string | null;
  try {
    requested = new URLSearchParams(search).get('lesson');
  } catch {
    return { kind: 'none' };
  }

  return requested ? { kind: 'lesson', id: requested } : { kind: 'none' };
}
