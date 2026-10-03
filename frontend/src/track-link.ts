/**
 * Reading a track id out of the page URL. QUIZ-129.
 *
 * Navigation in this app is boolean state in `GamePage.vue` and there is no
 * vue-router, so every screen is the same URL and nothing could be linked. A
 * query param read once at boot is smaller than a router and is enough for a
 * share link; a router remains the answer the day the back button has to work.
 */

export interface LinkableTrack {
  id: string;
  /**
   * For the navbar, which has no track to read. `RoleTrack.vue` renders the
   * label the API returns, and that one is authoritative on the page itself.
   */
  label: string;
}

/**
 * The tracks this app serves. An unknown id falls back to the first of them,
 * because the track is the only page there is. QUIZ-298.
 */
export const LINKABLE_TRACKS: readonly LinkableTrack[] = [
  { id: 'backend-developer', label: 'Backend Developer' },
];

/** The track the app opens on while there is only one. QUIZ-298. */
export const DEFAULT_TRACK: LinkableTrack = LINKABLE_TRACKS[0]!;

/** Track ids that may be linked to. An unknown id is not one of them. */
export const LINKABLE_TRACK_IDS: readonly string[] = LINKABLE_TRACKS.map(track => track.id);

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
