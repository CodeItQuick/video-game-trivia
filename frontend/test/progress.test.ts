import { describe, it, expect } from 'vitest';
import { attemptsText, scoreText, spokenScore, topicState } from '../src/progress';

/**
E78 to E81. One form for a score and one rule for a topic's state.
*/
describe('scoreText', () => {
  it('writes a score with its share', () => {
    const text = scoreText({ correct: 7, total: 10, finishedAt: '2026-12-19T09:12:00.000Z' });

    expect(text).toBe('7/10 (70%)');
  });

  it('rounds a share to the nearest whole percent', () => {
    const text = scoreText({ correct: 2, total: 3, finishedAt: '2026-12-19T09:12:00.000Z' });

    expect(text).toBe('2/3 (67%)');
  });
});

describe('spokenScore', () => {
  it('says a score in words', () => {
    const spoken = spokenScore({ correct: 7, total: 10, finishedAt: '2026-12-19T09:12:00.000Z' });

    expect(spoken).toBe('7 out of 10, 70 percent');
  });
});

describe('attemptsText', () => {
  it.each([
    [1, '1 attempt'],
    [2, '2 attempts'],
  ])('counts %i attempts', (count, text) => {
    const counted = attemptsText(count);

    expect(counted).toBe(text);
  });
});

describe('topicState', () => {
  it.each([
    ['not started with nothing done', { title: 'T', lessonCount: 5, lessonsCompleted: 0 }, 'not-started'],
    ['in progress after one lesson', { title: 'T', lessonCount: 5, lessonsCompleted: 1 }, 'in-progress'],
    ['in progress after its quiz alone', { title: 'T', lessonCount: 5, lessonsCompleted: 0, taken: true }, 'in-progress'],
    ['in progress with every lesson and no pass', { title: 'T', lessonCount: 5, lessonsCompleted: 5, taken: true }, 'in-progress'],
    ['complete with every lesson and a pass', { title: 'T', lessonCount: 5, lessonsCompleted: 5, passed: true, taken: true }, 'complete'],
    ['complete with no lessons and a pass', { title: 'T', lessonCount: 0, lessonsCompleted: 0, passed: true, taken: true }, 'complete'],
  ])('is %s', (_name, topic, state) => {
    const topicStateValue = topicState(topic);

    expect(topicStateValue).toBe(state);
  });
});
