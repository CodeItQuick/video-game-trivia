import { describe, it, expect, afterEach, vi } from 'vitest';
import ProgressPage from '../../../src/features/progress/ProgressPage.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath } from '../../support/fetch-stubs';
import { setAuth0Hook } from '../../../src/auth';
import { fakeAuth } from '../../support/auth';
import { noAuth0Hook } from '../../fixtures/auth.json';
import { mountAndFlush } from '../../support/mounting';
import { textAt, textsAt } from '../../support/lesson-wrapper';
import { attemptAt } from '../../support/quiz-attempts';
import absentValues from '../../../src/absent.json';

const { absent } = absentValues;

// It has its own spec, and its own request. QUIZ-1192.
vi.mock('../../../src/features/learning/AnswerAccuracy.vue', () => ({
  default: { name: 'AnswerAccuracy', props: ['hostAddress', 'trackId', 'questionerType', 'topics'], template: '<div />' },
}));

/**
E79 to E81. The progress page of one branch, from `/api/lessons` and `/api/track`.
*/
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  setAuth0Hook(noAuth0Hook);
});

const LATER = '2026-12-21T14:05:00.000Z';
const lesson = (id: string, completedAt: string | null) => ({ id, title: `Lesson ${id}`, completed: completedAt !== absent, completedAt });

const SAMPLING = {
  title: 'Sampling & Reproducibility',
  lessonCount: 5,
  lessonsCompleted: 1,
  passed: true,
  taken: true,
  quiz: { attempts: 2, latest: attemptAt(5, LATER), best: attemptAt(7), history: [attemptAt(5, LATER), attemptAt(7)] },
  lessons: [lesson('a', '2026-12-18T08:00:00.000Z'), lesson('b', absent), lesson('c', absent), lesson('d', absent), lesson('e', absent)],
};
const TOKENS = { title: 'Tokens', lessonCount: 2, lessonsCompleted: 0, passed: false, taken: false, quiz: absent, lessons: [lesson('f', absent), lesson('g', absent)] };
const BRANCH = {
  id: 'llm-fundamentals',
  label: 'How LLMs Work',
  questionerType: 'llm-fundamentals',
  lessonCount: 7,
  lessonsCompleted: 1,
  topics: [SAMPLING, TOKENS],
  branchQuiz: absent,
  nextLesson: { id: 'b', title: 'Lesson b', topic: 'Sampling & Reproducibility' },
  progress: { complete: false },
};
const LISTING = {
  branchId: 'llm-fundamentals',
  trackId: 'ai-assisted-developer',
  lessons: [{ id: 'b', title: 'Lesson b', minutes: 6, group: 'Sampling & Reproducibility', status: absent }],
};

const mountProgress = ({ branch = BRANCH, listing = LISTING }: { branch?: Record<string, unknown>; listing?: Record<string, unknown> } = {}) => {
  mockFetchByPath({ '/api/track': { id: 'ai-assisted-developer', label: 'AI', branches: [branch] } }, listing);
  const mounting = mountAndFlush(ProgressPage, { hostAddress: HOST, area: 'llm_fundamentals' });
  return mounting;
};

describe('ProgressPage', () => {
  // QUIZ-1126, QUIZ-1122.
  it('shows the five measures of the branch, each with its label', async () => {
    const wrapper = await mountProgress();

    const measures = wrapper.findAll('.progress-measures:not(.progress-role) .progress-measure').map(measure => [measure.find('dt').text(), measure.find('dd').text()]);
    expect(measures).toEqual([
      ['Lessons completed', '1/7'],
      ['Topic quizzes taken', '1/2'],
      ['Average latest topic score', '50%'],
      ['Topics complete', '0/2'],
      ['Whole-branch quiz', 'Not attempted'],
    ]);
  });

  it('links back to the lessons of the branch', async () => {
    const wrapper = await mountProgress();

    const href = wrapper.find('.progress-back').attributes('href');
    expect(href).toBe('?lessons=llm_fundamentals');
  });

  it('says there are no lessons for an area on no track', async () => {
    const wrapper = await mountProgress({ listing: { lessons: [], branchId: absent, trackId: absent } });

    const text = textAt(wrapper, '.progress-empty p');
    expect(text).toBe('No lessons yet');
  });

  // QUIZ-1127.
  it('shows each topic as a row of a table with a header row', async () => {
    const wrapper = await mountProgress();

    const headers = textsAt(wrapper, '.progress-topics thead th');
    expect(headers).toEqual(['Topic', 'Lessons', 'Quiz', 'Latest', 'Best', 'Status']);
  });

  it('shows the latest and the best score with its tries', async () => {
    const wrapper = await mountProgress();

    const firstRow = wrapper.find('.progress-topic');
    const scores = [firstRow.find('.progress-topic__latest').text(), firstRow.find('.progress-topic__best').text()];
    expect(scores).toEqual(['5/10 (50%)', '7/10 (70%) · 2 tries']);
  });

  it('shows Not attempted and no scores on a topic never quizzed', async () => {
    const wrapper = await mountProgress();

    const secondRow = wrapper.findAll('.progress-topic')[1]!;
    const quizWord = secondRow.find('.quiz-status__word').text();
    const latest = secondRow.find('.progress-topic__latest').text();
    const best = secondRow.find('.progress-topic__best').text();
    expect([quizWord, latest, best]).toEqual(['Not attempted', '—', '—']);
  });

  // QUIZ-1136. Each cell says its own fact once.
  it('names the topic link by the topic alone', async () => {
    const wrapper = await mountProgress();

    const link = wrapper.find('.progress-topic__name a');
    expect([link.text(), link.attributes('aria-label')]).toEqual(['Sampling & reproducibility', undefined]);
  });

  it('names the quiz mark without the score that its own cell shows', async () => {
    const wrapper = await mountProgress();

    const mark = wrapper.find('.progress-topic__quiz .quiz-status__mark');
    expect(mark.attributes('aria-label')).toBe('Topic quiz on Sampling & reproducibility taken');
  });

  it('names the lesson bars of a topic once, as one picture', async () => {
    const wrapper = await mountProgress();

    const bars = wrapper.find('.progress-topic__bars');
    expect([bars.attributes('role'), bars.attributes('aria-label')]).toEqual(['img', '1 of 5 lessons completed']);
  });

  // QUIZ-1128.
  it('says how each number is calculated', async () => {
    const wrapper = await mountProgress();

    const lines = textsAt(wrapper, '.progress-formulas li');
    expect(lines).toHaveLength(7);
    expect(lines[6]).toBe('A lesson never changes a score, and a quiz never marks a lesson complete.');
  });

  // QUIZ-1130.
  it('tells a guest that progress is saved on this device', async () => {
    const wrapper = await mountProgress();

    const text = textAt(wrapper, '.progress-saved');
    expect(text).toBe('Saved on this device. Log in to keep it on every device.');
  });

  it('tells a signed-in player that progress is saved to the account', async () => {
    setAuth0Hook(() => fakeAuth());
    const wrapper = await mountProgress();

    const text = textAt(wrapper, '.progress-saved');
    expect(text).toBe('Saved to your account');
  });

  // QUIZ-1132.
  it('lists the saved activity, newest first', async () => {
    vi.stubEnv('TZ', 'UTC');
    const wrapper = await mountProgress();

    const rows = textsAt(wrapper, '.progress-activity__row');
    expect(rows).toEqual([
      '21 Dec 2026, 14:05Topic quiz: Sampling & Reproducibility5/10 (50%)',
      '19 Dec 2026, 09:12Topic quiz: Sampling & Reproducibility7/10 (70%)',
      '18 Dec 2026, 08:00Completed Lesson a',
    ]);
  });

  // QUIZ-1138.
  it('leads with the next lesson, its topic and its minutes', async () => {
    const wrapper = await mountProgress();

    const banner = [textAt(wrapper, '.progress-next__title'), textAt(wrapper, '.progress-next__detail')];
    expect(banner).toEqual(['Lesson b', 'Sampling & reproducibility · 6 min']);
  });

  it('leads with the first topic quiz not passed once every lesson is complete', async () => {
    const wrapper = await mountProgress({ branch: { ...BRANCH, nextLesson: absent } });

    const title = textAt(wrapper, '.progress-next__title');
    expect(title).toBe('Topic quiz: Tokens');
  });

  // QUIZ-1123.
  it('ends with the four counts of the role', async () => {
    const wrapper = await mountProgress();

    const counts = wrapper.findAll('.progress-role .progress-measure').map(measure => measure.find('dd').text());
    expect(counts).toEqual(['1/7', '0/2', '1/3', '0/1']);
  });
});
