import { describe, it, expect } from 'vitest';
import { LINKABLE_TRACK_IDS, trackFromLocation } from '../src/track-link';

/**
 * QUIZ-129. The whole app is one URL, so this param is the only thing that can
 * carry a link to a track. An id it does not recognise must fall back to the
 * lobby rather than render an empty page.
 */
describe('trackFromLocation', () => {
  it('reads the track a link names', () => {
    expect(trackFromLocation('?track=backend-developer')).toBe('backend-developer');
  });

  it('reads it alongside other params', () => {
    expect(trackFromLocation('?utm_source=slack&track=backend-developer')).toBe('backend-developer');
  });

  it('answers null when no track is named', () => {
    expect(trackFromLocation('')).toBeNull();
    expect(trackFromLocation('?other=1')).toBeNull();
  });

  it('answers null for a track that is not linkable, so the lobby is the fallback', () => {
    expect(trackFromLocation('?track=astronaut')).toBeNull();
  });

  it('answers null for an empty track param rather than requesting an empty id', () => {
    expect(trackFromLocation('?track=')).toBeNull();
  });

  it('names at least the backend developer track as linkable', () => {
    expect(LINKABLE_TRACK_IDS).toContain('backend-developer');
  });
});
