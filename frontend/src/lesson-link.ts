/**
 * Reading a lesson id out of the page URL. QUIZ-539. The same query-param
 * approach as `track-link.ts`, since the app has no router.
 */
export type LessonLink =
  | { kind: 'none' }
  | { kind: 'lesson'; id: string }
  | { kind: 'list'; area: string }
  | { kind: 'folklore'; area: string };

/** Read `?lesson=`. Never throws: a malformed query string or an empty param reads as none. */
export function lessonLinkFromLocation(search: string): LessonLink {
  let requested: string | null;
  let area: string | null;
  let folklore: string | null;
  try {
    const params = new URLSearchParams(search);
    requested = params.get('lesson');
    area = params.get('lessons');
    folklore = params.get('folklore');
  } catch {
    return { kind: 'none' };
  }

  // QUIZ-540. One lesson wins over the list of a branch.
  if (requested) return { kind: 'lesson', id: requested };
  if (area) return { kind: 'list', area };
  // QUIZ-492. The folklore of one area.
  return folklore ? { kind: 'folklore', area: folklore } : { kind: 'none' };
}
