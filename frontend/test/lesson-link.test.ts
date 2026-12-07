import { describe, it, expect } from 'vitest';
import { lessonLinkFromLocation } from '../src/lesson-link';

describe('lessonLinkFromLocation', () => {
  it('reads the lesson a link names', () => {
    expect(lessonLinkFromLocation('?lesson=tool-selection')).toEqual({ kind: 'lesson', id: 'tool-selection', step: 1 });
  });

  it('reads the step a link names', () => {
    expect(lessonLinkFromLocation('?lesson=a&step=4')).toEqual({ kind: 'lesson', id: 'a', step: 4 });
  });

  it('reads a zero, negative, fractional or non-numeric step as the first', () => {
    const links = ['0', '-2', '1.5', 'x'].map(step => lessonLinkFromLocation(`?lesson=a&step=${step}`));
    const firstStep = { kind: 'lesson', id: 'a', step: 1 };
    expect(links).toEqual([firstStep, firstStep, firstStep, firstStep]);
  });

  it('answers none for an empty param', () => {
    expect(lessonLinkFromLocation('?lesson=')).toEqual({ kind: 'none' });
  });

  it('answers none for an empty query string', () => {
    expect(lessonLinkFromLocation('')).toEqual({ kind: 'none' });
  });
});

describe('lessonLinkFromLocation list', () => {
  it('reads the area a list link names', () => {
    expect(lessonLinkFromLocation('?lessons=agentic_coding')).toEqual({ kind: 'list', area: 'agentic_coding' });
  });

  it('lets a lesson win over a list', () => {
    expect(lessonLinkFromLocation('?lesson=a&lessons=b')).toEqual({ kind: 'lesson', id: 'a', step: 1 });
  });
});

describe('lessonLinkFromLocation folklore', () => {
  it('reads the area a folklore link names', () => {
    expect(lessonLinkFromLocation('?folklore=agent_specs')).toEqual({ kind: 'folklore', area: 'agent_specs' });
  });

  it('answers none for an empty folklore param', () => {
    expect(lessonLinkFromLocation('?folklore=')).toEqual({ kind: 'none' });
  });
});
