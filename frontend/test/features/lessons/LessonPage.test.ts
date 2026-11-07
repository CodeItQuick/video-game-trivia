import { describe, it, expect, afterEach, vi } from 'vitest';
import LessonPage from '../../../src/features/lessons/LessonPage.vue';
import { HOST } from '../../support/api';
import { mockFetchJson, mockFetchStatus } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';

afterEach(() => {
  vi.unstubAllGlobals();
});

const claim = (grade: string) => ({
  claimId: 'agentic_coding-26',
  claim: 'Tool selection degrades as the set of visible tools grows',
  grade,
  boundary: '',
  sources: [{ n: 1, title: 'A Study', url: 'https://example.com/study', authors: 'A. Author', year: 2026 }],
});

const LESSON = {
  id: 'tool-selection',
  area: 'agentic_coding',
  title: 'How an agent chooses a tool',
  claimIds: ['agentic_coding-26'],
  idea: 'An agent reads every tool that it can see.',
  show: {
    illustrative: true,
    alt: 'With 80 tools visible, 7 tools search code.',
    graphic: { kind: 'table', columns: ['a'], rows: [['b']] },
  },
  why: ['Many tools do almost the same job.'],
  evidence: [],
  apply: [
    { text: 'Merge tools that do the same job.', claimId: 'agentic_coding-26' },
    { text: 'Rewrite each description.' },
  ],
  claims: [claim('strong')],
  questionCount: 1,
  branchId: 'agentic-coding',
  trackId: 'ai-assisted-developer',
};

const mountLesson = () => mountAndFlush(LessonPage, { hostAddress: HOST, lessonId: 'tool-selection' });

describe('LessonPage', () => {
  it('labels an apply step without a claim as ungraded advice, once', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson();

    expect(wrapper.findAll('.lesson-apply li')[1]!.text()).toContain('Ungraded advice');
    expect(wrapper.text().split('Ungraded advice')).toHaveLength(2);
  });

  it('labels a contested claim as disagreement', async () => {
    mockFetchJson({ ...LESSON, claims: [claim('contested')] });

    const wrapper = await mountLesson();

    expect(wrapper.text()).toContain('The evidence disagrees');
  });

  it('shows the question count and the link to the track', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson();

    expect(wrapper.text()).toContain('1 question');
    expect(wrapper.find('a.lesson-back').attributes('href')).toBe('?track=ai-assisted-developer');
  });

  it('shows a not-found notice and no lesson content on a 404', async () => {
    mockFetchStatus(404);

    const wrapper = await mountLesson();

    expect(wrapper.text()).toContain('Lesson not found');
    expect(wrapper.text()).not.toContain('An agent reads every tool');
  });
});
