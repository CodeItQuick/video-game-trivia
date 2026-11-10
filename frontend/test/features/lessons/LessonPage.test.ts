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
  headings: {
    idea: 'The Problem',
    show: 'What the Agent Sees',
    why: 'Why It Happens',
    evidence: 'What the Studies Measured',
    apply: 'What We Can Do',
    close: 'The Short Version',
  },
  idea: 'An agent reads every tool that it can see.',
  show: {
    illustrative: true,
    alt: 'With 80 tools visible, 7 tools search code.',
    graphic: { kind: 'table', columns: ['a'], rows: [['b']] },
  },
  why: ['Many tools do almost the same job.'],
  evidence: [],
  applyIntro: 'Two steps follow.',
  apply: [
    { text: 'Merge tools that do the same job.', claimId: 'agentic_coding-26' },
    { text: 'Rewrite each description.' },
  ],
  close: 'An agent picks from what it sees.',
  claims: [claim('strong')],
  questionCount: 1,
  branchId: 'agentic-coding',
  trackId: 'ai-assisted-developer',
};

const mountLesson = () => mountAndFlush(LessonPage, { hostAddress: HOST, lessonId: 'tool-selection' });

describe('LessonPage', () => {
  it('lists the graded steps, then shows the step without a claim as the takeaway', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson();

    expect(wrapper.findAll('.lesson-apply li').map(step => step.text())).toEqual(['Merge tools that do the same job.']);
    expect(wrapper.findAll('.lesson-takeaway h3, .lesson-takeaway p').map(part => part.text())).toEqual([
      'So what do you do?',
      'Rewrite each description.',
      'Our conclusion from the findings above. No study tested it directly.',
    ]);
    expect(wrapper.findAll('.lesson-apply input')).toHaveLength(0);
  });

  it('shows no takeaway for a lesson whose steps all have a claim', async () => {
    mockFetchJson({ ...LESSON, apply: [LESSON.apply[0]] });

    const wrapper = await mountLesson();

    expect(wrapper.findAll('.lesson-takeaway')).toHaveLength(0);
  });

  it('draws graded steps with cards as a deck, and holds the takeaway back', async () => {
    const card = { scenario: 'Merge tools?', choices: ['Yes', 'No'], answer: 0, headline: 'Merge tools that do the same job' };
    mockFetchJson({ ...LESSON, apply: [{ ...LESSON.apply[0], card }, LESSON.apply[1]] });

    const wrapper = await mountLesson();

    expect(wrapper.find('.lesson-apply .deck-progress').text()).toBe('Card 1 of 1');
    expect(wrapper.find('.lesson-apply .card-scenario').text()).toBe('Merge tools?');
    expect(wrapper.findAll('.lesson-apply li')).toHaveLength(0);
    expect(wrapper.findAll('.lesson-takeaway')).toHaveLength(0);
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

  it('links back to the lessons of its area', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson();

    expect(wrapper.find('a.lesson-list-back').text()).toBe('Back to the lessons');
    expect(wrapper.find('a.lesson-list-back').attributes('href')).toBe('?lessons=agentic_coding');
  });

  it('shows the stored heading of each section, then the sources heading', async () => {
    mockFetchJson({ ...LESSON, myth: { claimId: 'agentic_coding-31', heading: 'The Myth of the Everything Agent', text: 'A myth.' } });

    const wrapper = await mountLesson();

    expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual([
      'The Problem',
      'What the Agent Sees',
      'Why It Happens',
      'What the Studies Measured',
      'The Myth of the Everything Agent',
      'What We Can Do',
      'The Short Version',
      'Sources',
    ]);
  });

  it('shows the game heading after the idea heading', async () => {
    const game = {
      heading: 'Paraphrase Roulette', question: 'Q', unit: '%', finding: 'F', claimId: 'agentic_coding-26', illustrative: true,
      rounds: [{ task: 't', options: [{ text: 'A', value: 1 }, { text: 'B', value: 2 }] }],
    };
    mockFetchJson({ ...LESSON, game });

    const wrapper = await mountLesson();

    expect(wrapper.findAll('h2').map(heading => heading.text()).slice(0, 3))
      .toEqual(['The Problem', 'Paraphrase Roulette', 'What the Agent Sees']);
  });

  it('shows the paragraph above the apply steps and the closing paragraph', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson();

    expect(wrapper.find('.lesson-apply p').text()).toBe('Two steps follow.');
    expect(wrapper.find('.lesson-close p').text()).toBe('An agent picks from what it sees.');
  });

  it('shows a not-found notice and no lesson content on a 404', async () => {
    mockFetchStatus(404);

    const wrapper = await mountLesson();

    expect(wrapper.text()).toContain('Lesson not found');
    expect(wrapper.text()).not.toContain('An agent reads every tool');
  });
});
