import { describe, it, expect } from 'vitest';
import { lessonLinkFromLocation } from '../src/lesson-link';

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
