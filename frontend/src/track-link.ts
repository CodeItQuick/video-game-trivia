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
 * The tracks this app serves, in the order the chooser lists them. QUIZ-307.
 */
export const LINKABLE_TRACKS: readonly LinkableTrack[] = [
  { id: 'backend-developer', label: 'Backend Developer' },
  { id: 'ai-assisted-developer', label: 'AI-Assisted Developer' },
];

/** The track the app opens on while there is only one. QUIZ-298. */
export const DEFAULT_TRACK: LinkableTrack = LINKABLE_TRACKS[0]!;

/** Track ids that may be linked to. An unknown id is not one of them. */
export const LINKABLE_TRACK_IDS: readonly string[] = LINKABLE_TRACKS.map(track => track.id);

/**
 * What `?track=` asks for. QUIZ-308: an id nothing serves is `unknown`, not
 * `none`, so a mistyped link says it is broken instead of opening another track.
 */
export type TrackLink =
  | { kind: 'none' }
  | { kind: 'unknown' }
  | { kind: 'track'; id: string };

/**
 * Read `?track=`. Never throws: a malformed query string, or an empty param,
 * reads as no track named.
 */
export function trackFromLocation(search: string): TrackLink {
  let requested: string | null;
  try {
    requested = new URLSearchParams(search).get('track');
  } catch {
    return { kind: 'none' };
  }

  if (!requested) return { kind: 'none' };
  return LINKABLE_TRACK_IDS.includes(requested) ? { kind: 'track', id: requested } : { kind: 'unknown' };
}
