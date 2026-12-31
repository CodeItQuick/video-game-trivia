import { afterEach, describe, it, expect, vi } from 'vitest';
import { LINKABLE_TRACK_IDS, trackFromLocation } from '../src/track-link';

/**
QUIZ-129. The whole app is one URL, so this param is the only thing that can
carry a link to a track. QUIZ-308: an id it does not recognise is reported
as unknown, so the page can say the link is broken.
*/
describe('trackFromLocation', () => {
  it('reads the track a link names', () => {
    const track = trackFromLocation('?track=backend-developer');
    expect(track).toEqual({ kind: 'track', id: 'backend-developer' });
  });

  it('reads it alongside other params', () => {
    const track = trackFromLocation('?utm_source=slack&track=backend-developer');
    expect(track).toEqual({ kind: 'track', id: 'backend-developer' });
  });

  it('answers none when no track is named', () => {
    const emptyQuery = trackFromLocation('');
    const unrelatedQuery = trackFromLocation('?other=1');
    expect(emptyQuery).toEqual({ kind: 'none' });
    expect(unrelatedQuery).toEqual({ kind: 'none' });
  });

  it('answers unknown for a track that is not linkable', () => {
    const track = trackFromLocation('?track=astronaut');
    expect(track).toEqual({ kind: 'unknown' });
  });

  it('answers none for an empty track param rather than requesting an empty id', () => {
    const track = trackFromLocation('?track=');
    expect(track).toEqual({ kind: 'none' });
  });

  it('names at least the backend developer track as linkable', () => {
    expect(LINKABLE_TRACK_IDS).toContain('backend-developer');
  });
});

const loadWithFlag = (value: string) => {
  vi.stubEnv('VITE_FORWARD_DEPLOYMENT_ENGINEER', value);
  vi.resetModules();
  return import('../src/track-link');
};

describe('the Forward Deployment Engineer flag', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it.each(['', 'false', '1'])('hides the track when it is "%s"', async value => {
    const { FLAGGED_OFF_TRACK_IDS, LISTED_TRACKS } = await loadWithFlag(value);

    const listedIds = LISTED_TRACKS.map(track => track.id);
    expect(listedIds).toEqual(['ai-assisted-developer']);
    expect(FLAGGED_OFF_TRACK_IDS).toEqual(['forward-deployment-engineer']);
  });

  it('shows the track when it is "true"', async () => {
    const { FLAGGED_OFF_TRACK_IDS, LISTED_TRACKS } = await loadWithFlag('true');

    const listedIds = LISTED_TRACKS.map(track => track.id);
    expect(listedIds).toEqual(['ai-assisted-developer', 'forward-deployment-engineer']);
    expect(FLAGGED_OFF_TRACK_IDS).toEqual([]);
  });

  it('still opens the track from a link when it is off', async () => {
    const flaggedOff = await loadWithFlag('');

    const track = flaggedOff.trackFromLocation('?track=forward-deployment-engineer');
    expect(track).toEqual({ kind: 'track', id: 'forward-deployment-engineer' });
  });
});
