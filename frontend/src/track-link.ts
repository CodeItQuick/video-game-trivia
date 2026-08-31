/**
 * Reading a track id out of the page URL. QUIZ-129.
 *
 * Navigation in this app is boolean state in `GamePage.vue` and there is no
 * vue-router, so every screen is the same URL and nothing could be linked. A
 * query param read once at boot is smaller than a router and is enough for a
 * share link; a router remains the answer the day the back button has to work.
 */

/** Track ids that may be linked to. An unknown id must land on the lobby. */
export const LINKABLE_TRACK_IDS: readonly string[] = ['backend-developer'];

/**
 * The track named by `?track=`, or null when none is named or the name is not
 * one we serve. Never throws: a malformed query string reads as no track.
 */
export function trackFromLocation(search: string): string | null {
  let requested: string | null;
  try {
    requested = new URLSearchParams(search).get('track');
  } catch {
    return null;
  }

  if (requested === null) return null;
  return LINKABLE_TRACK_IDS.includes(requested) ? requested : null;
}
