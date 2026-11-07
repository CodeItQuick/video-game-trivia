import { describe, it, expect } from 'vitest';
import { lessonLinkFromLocation } from '../src/lesson-link';

describe('lessonLinkFromLocation', () => {
  it('reads the lesson a link names', () => {
    expect(lessonLinkFromLocation('?lesson=tool-selection')).toEqual({ kind: 'lesson', id: 'tool-selection' });
  });

  it('answers none for an empty param', () => {
    expect(lessonLinkFromLocation('?lesson=')).toEqual({ kind: 'none' });
  });

  it('answers none for an empty query string', () => {
    expect(lessonLinkFromLocation('')).toEqual({ kind: 'none' });
  });
});
