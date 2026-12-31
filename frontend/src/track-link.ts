/**
Reading a track id out of the page URL. QUIZ-129.

Navigation in this app is boolean state in `GamePage.vue` and there is no
vue-router, so every screen is the same URL and nothing could be linked. A
query param read once at boot is smaller than a router and is enough for a
share link; a router remains the answer the day the back button has to work.
*/

export interface LinkableTrack {
  id: string;
  /**
  For the navbar, which has no track to read. `RoleTrack.vue` renders the
  label the API returns, and that one is authoritative on the page itself.
  */
  label: string;
  /**
  QUIZ-892. False keeps a track out of the navbar and away from `/`, while
  `?track=` still opens it, so an old link does not break.
  */
  listed: boolean;
}

/**
The feature flag of the Forward Deployment Engineer track. It is read when the
site is built, and any value but `true` hides the track.
*/
const isForwardDeploymentEngineerOn = import.meta.env.VITE_FORWARD_DEPLOYMENT_ENGINEER === 'true';

/**
The tracks this app serves, in the order the chooser lists them. QUIZ-307.
QUIZ-892: Backend Developer is unlisted until its branches have lessons.
*/
export const LINKABLE_TRACKS: readonly LinkableTrack[] = [
  { id: 'backend-developer', label: 'Backend Developer', listed: false },
  { id: 'ai-assisted-developer', label: 'AI-Assisted Developer', listed: true },
  { id: 'forward-deployment-engineer', label: 'Forward Deployment Engineer', listed: isForwardDeploymentEngineerOn },
];

/**
The tracks a feature flag turns off. The server still names them as roles, so
a page that offers its roles leaves these out.
*/
export const FLAGGED_OFF_TRACK_IDS: readonly string[] = isForwardDeploymentEngineerOn ? [] : ['forward-deployment-engineer'];

/**
The tracks the navbar names.
*/
export const LISTED_TRACKS: readonly LinkableTrack[] = LINKABLE_TRACKS.filter(track => track.listed);

/**
The track the app opens on at `/`. QUIZ-298, QUIZ-892.
*/
export const DEFAULT_TRACK: LinkableTrack = LISTED_TRACKS[0]!;

/**
Track ids that may be linked to. An unknown id is not one of them.
*/
export const LINKABLE_TRACK_IDS: readonly string[] = LINKABLE_TRACKS.map(track => track.id);

/**
What `?track=` asks for. QUIZ-308: an id nothing serves is `unknown`, not
`none`, so a mistyped link says it is broken instead of opening another track.
*/
export type TrackLink =
  | { kind: 'none' }
  | { kind: 'unknown' }
  | { kind: 'track'; id: string };

/**
Read `?track=`. Never throws: a malformed query string, or an empty param,
reads as no track named.
*/
export function trackFromLocation(search: string): TrackLink {
  let requested: string | null;
  try {
    const parameters = new URLSearchParams(search);
    requested = parameters.get('track');
  } catch {
    return { kind: 'none' };
  }

  if (!requested) {return { kind: 'none' };}
  const isLinkable = LINKABLE_TRACK_IDS.includes(requested);
  return isLinkable ? { kind: 'track', id: requested } : { kind: 'unknown' };
}
