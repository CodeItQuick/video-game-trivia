import { describe, it, expect } from 'vitest';
import { lessonLinkFromLocation, lessonTrackFromLocation, withTrack } from '../src/lesson-link';

describe('lessonLinkFromLocation', () => {
  it('reads the lesson a link names', () => {
    const link = lessonLinkFromLocation('?lesson=tool-selection');
    expect(link).toEqual({ kind: 'lesson', id: 'tool-selection', step: 1 });
  });

  it('reads the step a link names', () => {
    const link = lessonLinkFromLocation('?lesson=a&step=4');
    expect(link).toEqual({ kind: 'lesson', id: 'a', step: 4 });
  });

  it('reads a zero, negative, fractional or non-numeric step as the first', () => {
    const steps = ['0', '-2', '1.5', 'x'];
    const links = steps.map(step => {
      const search = `?lesson=a&step=${step}`;
      const link = lessonLinkFromLocation(search);
      return link;
    });
    const firstStep = { kind: 'lesson', id: 'a', step: 1 };
    expect(links).toEqual([firstStep, firstStep, firstStep, firstStep]);
  });

  it.each([
    ['?mistakes', { kind: 'mistakes' }],
    ['?mistakes=&type=prompting', { kind: 'mistakes' }],
    ['?reviews&track=ai-assisted-developer', { kind: 'reviews' }],
    ['?practice=review-1', { kind: 'practice', id: 'review-1' }],
  ])('reads the learning page of %s', (search, expected) => {
    const link = lessonLinkFromLocation(search);
    expect(link).toEqual(expected);
  });

  it('answers none for an empty param', () => {
    const link = lessonLinkFromLocation('?lesson=');
    expect(link).toEqual({ kind: 'none' });
  });

  it('answers none for an empty query string', () => {
    const link = lessonLinkFromLocation('');
    expect(link).toEqual({ kind: 'none' });
  });
});

describe('lessonLinkFromLocation list', () => {
  it('reads the area a list link names', () => {
    const link = lessonLinkFromLocation('?lessons=agentic_coding');
    expect(link).toEqual({ kind: 'list', area: 'agentic_coding' });
  });

  it('lets a lesson win over a list', () => {
    const link = lessonLinkFromLocation('?lesson=a&lessons=b');
    expect(link).toEqual({ kind: 'lesson', id: 'a', step: 1 });
  });
});

// QUIZ-1126.
describe('lessonLinkFromLocation progress', () => {
  it('reads the area a progress link names', () => {
    const link = lessonLinkFromLocation('?progress=llm_fundamentals&track=ai-assisted-developer');
    expect(link).toEqual({ kind: 'progress', area: 'llm_fundamentals' });
  });

  it('opens the chapter when a link names both the chapter and the progress page', () => {
    const link = lessonLinkFromLocation('?lessons=llm_fundamentals&progress=llm_fundamentals');
    expect(link).toEqual({ kind: 'list', area: 'llm_fundamentals' });
  });
});

describe('lessonLinkFromLocation folklore', () => {
  it('reads the area a folklore link names', () => {
    const link = lessonLinkFromLocation('?folklore=agent_specs');
    expect(link).toEqual({ kind: 'folklore', area: 'agent_specs' });
  });

  it('answers none for an empty folklore param', () => {
    const link = lessonLinkFromLocation('?folklore=');
    expect(link).toEqual({ kind: 'none' });
  });
});

// QUIZ-994. A lesson link carries the track the player came from.
describe('lessonTrackFromLocation', () => {
  it('reads the track beside a lesson link', () => {
    const track = lessonTrackFromLocation('?lesson=a&track=forward-deployment-engineer');
    expect(track).toBe('forward-deployment-engineer');
  });

  it('answers undefined for a link with no track', () => {
    const track = lessonTrackFromLocation('?lesson=a');
    expect(track).toBeUndefined();
  });
});

describe('withTrack', () => {
  it.each([
    { href: '?lesson=a', trackId: 'forward-deployment-engineer', expected: '?lesson=a&track=forward-deployment-engineer' },
    { href: '/api/lessons/a', trackId: 'forward-deployment-engineer', expected: '/api/lessons/a?track=forward-deployment-engineer' },
    { href: '?lesson=a', trackId: undefined, expected: '?lesson=a' },
  ])('turns $href with track $trackId into $expected', ({ href, trackId, expected }) => {
    const link = withTrack(href, trackId);
    expect(link).toBe(expected);
  });
});
