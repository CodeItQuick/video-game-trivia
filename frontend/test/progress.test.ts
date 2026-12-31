import { describe, it, expect } from 'vitest';
import { attemptsText, scoreText, spokenScore, subjectStatus, topicNote, topicState } from '../src/progress';
import { unbuiltBranchStanding } from './fixtures/api.json';
import { attemptAt, summaryOf } from './support/quiz-attempts';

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

// QUIZ-1396. One case for each row of the two tables in docs/design/catalogue.md.
describe('subjectStatus', () => {
  const PROMPTING = { id: 'prompting', label: 'Prompting', questionerType: 'prompting', built: true, lessonCount: 35, lessonsCompleted: 0, progress: { complete: false } };

  it.each([
    ['a subject with no quiz', { ...PROMPTING, ...unbuiltBranchStanding }, 'No bank yet'],
    ['a subject with no lessons', { ...PROMPTING, lessonCount: 0 }, 'Quizzes only for now'],
    ['a subject with no lessons and its quiz taken', { ...PROMPTING, lessonCount: 0, branchQuiz: summaryOf([attemptAt(4)]) }, 'Quiz taken'],
    ['a subject with no lessons and one topic quiz taken', { ...PROMPTING, lessonCount: 0, topics: [{ title: 'T', lessonCount: 0, lessonsCompleted: 0, taken: true }] }, 'Quiz taken'],
    ['a complete subject with no lessons', { ...PROMPTING, lessonCount: 0, progress: { complete: true } }, 'Complete'],
    ['a complete subject', { ...PROMPTING, lessonCount: 29, lessonsCompleted: 29, progress: { complete: true } }, 'Complete, 29 lessons'],
    ['a started subject', { ...PROMPTING, lessonsCompleted: 8 }, '8 of 35 lessons'],
    ['a subject with every lesson read and a quiz to take', { ...PROMPTING, lessonCount: 29, lessonsCompleted: 29 }, '29 of 29 lessons'],
    ['an untouched subject', { ...PROMPTING, lessonCount: 37 }, '37 lessons'],
    ['a subject with one lesson', { ...PROMPTING, lessonCount: 1 }, '1 lesson'],
  ])('says the state of %s', (_name, subject, text) => {
    const status = subjectStatus(subject);

    expect(status).toBe(text);
  });
});

describe('topicNote', () => {
  const TOPIC = { title: 'T', lessonCount: 6, lessonsCompleted: 0 };

  it.each([
    ['a topic with a quiz attempt', { ...TOPIC, taken: true, quiz: summaryOf([attemptAt(8), attemptAt(5)]) }, 'Quiz 8 of 10'],
    ['a topic passed before attempts were kept', { ...TOPIC, taken: true, passed: true }, 'Quiz passed'],
    ['a topic with no lessons', { ...TOPIC, lessonCount: 0 }, 'Quiz'],
    ['a started topic', { ...TOPIC, lessonsCompleted: 3 }, '3 of 6'],
    ['an untouched topic', TOPIC, '6 lessons'],
    ['a topic with one lesson', { ...TOPIC, lessonCount: 1 }, '1 lesson'],
  ])('says the state of %s', (_name, topic, text) => {
    const note = topicNote(topic);

    expect(note).toBe(text);
  });
});
