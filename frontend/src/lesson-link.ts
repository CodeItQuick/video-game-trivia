/**
 * Reading a lesson id out of the page URL. QUIZ-539. The same query-param
 * approach as `track-link.ts`, since the app has no router.
 */
export type LessonLink =
  | { kind: 'none' }
  | { kind: 'lesson'; id: string }
  | { kind: 'list'; area: string };

/** Read `?lesson=`. Never throws: a malformed query string or an empty param reads as none. */
export function lessonLinkFromLocation(search: string): LessonLink {
  let requested: string | null;
  let area: string | null;
  try {
    const params = new URLSearchParams(search);
    requested = params.get('lesson');
    area = params.get('lessons');
  } catch {
    return { kind: 'none' };
  }

  // QUIZ-540. One lesson wins over the list of a branch.
  if (requested) return { kind: 'lesson', id: requested };
  return area ? { kind: 'list', area } : { kind: 'none' };
}
