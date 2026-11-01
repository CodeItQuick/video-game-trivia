import { describe, it, expect } from 'vitest';
import { LINKABLE_TRACK_IDS, trackFromLocation } from '../src/track-link';

/**
 * QUIZ-129. The whole app is one URL, so this param is the only thing that can
 * carry a link to a track. QUIZ-308: an id it does not recognise is reported
 * as unknown, so the page can say the link is broken.
 */
describe('trackFromLocation', () => {
  it('reads the track a link names', () => {
    expect(trackFromLocation('?track=backend-developer')).toEqual({ kind: 'track', id: 'backend-developer' });
  });

  it('reads it alongside other params', () => {
    expect(trackFromLocation('?utm_source=slack&track=backend-developer')).toEqual({ kind: 'track', id: 'backend-developer' });
  });

  it('answers none when no track is named', () => {
    expect(trackFromLocation('')).toEqual({ kind: 'none' });
    expect(trackFromLocation('?other=1')).toEqual({ kind: 'none' });
  });

  it('answers unknown for a track that is not linkable', () => {
    expect(trackFromLocation('?track=astronaut')).toEqual({ kind: 'unknown' });
  });

  it('answers none for an empty track param rather than requesting an empty id', () => {
    expect(trackFromLocation('?track=')).toEqual({ kind: 'none' });
  });

  it('names at least the backend developer track as linkable', () => {
    expect(LINKABLE_TRACK_IDS).toContain('backend-developer');
  });
});
