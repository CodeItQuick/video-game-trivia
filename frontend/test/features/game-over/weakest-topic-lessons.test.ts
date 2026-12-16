import { describe, it, expect, afterEach, vi } from 'vitest';
import WeakestTopicLessons from '../../../src/features/game-over/WeakestTopicLessons.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchRejected } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';
import { unknownAreaListing } from '../../fixtures/api.json';

afterEach(() => {
  vi.unstubAllGlobals();
});

const lesson = (group: string | null) => ({ id: 'a', title: 'A', questionCount: 1, opening: '', minutes: 4, group });

const PROMPTING_LISTING = { lessons: [lesson('Chain of Thought & Faithfulness'), lesson('Personas & Tone')], branchId: 'prompting', trackId: 'ai' };

const mountLink = (questionerType: string) =>
  mountAndFlush(WeakestTopicLessons, { sessionId: 's1', hostAddress: HOST, questionerType });

describe('WeakestTopicLessons', () => {
  it('links to the lesson group of the weakest topic that has one', async () => {
    mockFetchByPath({
      '/api/statistics': { weakestTopics: [{ tag: 'Expert Personas', correct: 0, total: 2, percentage: 0 }, { tag: 'Personas & Tone', correct: 1, total: 3, percentage: 33 }] },
      '/api/lessons': PROMPTING_LISTING,
    }, {});

    const wrapper = await mountLink('prompting');

    const link = wrapper.find('a');
    const href = link.attributes('href');
    const linkText = link.text();
    expect(href).toBe('?lessons=prompting#Personas%20%26%20Tone');
    expect(linkText).toBe('Read the lessons for your weakest topic: Personas & Tone');
  });

  it('turns the hyphens of the questioner type into the underscores of the lesson area', async () => {
    const agenticListing = { ...PROMPTING_LISTING, lessons: [lesson('Multi-Agent Coordination')] };
    mockFetchByPath({
      '/api/statistics': { weakestTopics: [{ tag: 'Multi-Agent Coordination', correct: 0, total: 2, percentage: 0 }] },
      '/api/lessons': agenticListing,
    }, {});

    const wrapper = await mountLink('agentic-coding');

    const link = wrapper.find('a');
    const href = link.attributes('href');
    expect(href).toBe('?lessons=agentic_coding#Multi-Agent%20Coordination');
  });

  it('draws nothing when no topic is weak', async () => {
    mockFetchByPath({ '/api/statistics': { weakestTopics: [] }, '/api/lessons': PROMPTING_LISTING }, {});

    const wrapper = await mountLink('prompting');

    const lessonsLink = wrapper.find('.weakest-topic-lessons');
    const linkShown = lessonsLink.exists();
    expect(linkShown).toBe(false);
  });

  it('draws nothing when the area has no lessons', async () => {
    mockFetchByPath({
      '/api/statistics': { weakestTopics: [{ tag: 'Testing', correct: 0, total: 2, percentage: 0 }] },
      '/api/lessons': unknownAreaListing,
    }, {});

    const wrapper = await mountLink('backend-developer');

    const lessonsLink = wrapper.find('.weakest-topic-lessons');
    const linkShown = lessonsLink.exists();
    expect(linkShown).toBe(false);
  });

  it('draws nothing when a request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountLink('prompting');

    const lessonsLink = wrapper.find('.weakest-topic-lessons');
    const linkShown = lessonsLink.exists();
    expect(linkShown).toBe(false);
  });
});
