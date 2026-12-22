import { enableAutoUnmount, flushPromises } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AnswerAccuracy from '../../../src/features/learning/AnswerAccuracy.vue';
import { HOST } from '../../support/api';
import { queriesTo, stubApi } from '../../support/learning-api';
import { hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { mountAndFlush } from '../../support/mounting';

/**
QUIZ-1188 and QUIZ-1192.
*/
afterEach(() => vi.unstubAllGlobals());
enableAutoUnmount(afterEach);

const TOPICS = ['Personas', 'Chain of Thought', 'Few Shot', 'Format'].map(title => ({ title, href: `?lessons=prompting#${title}` }));
const strength = (topic: string, state: string, answered: number, correct: number, questionerType = 'prompting') =>
  ({ questionerType, topic, state, all: { answered, correct }, recent: { answered, correct } });
const LEARNING = {
  accuracy: { prompting: { answered: 24, correct: 15, topics: { Personas: { answered: 10, correct: 5 }, 'Chain of Thought': { answered: 10, correct: 8 }, 'Few Shot': { answered: 4, correct: 2 } } } },
  strengths: [strength('Sampling', 'weak', 10, 1, 'llm-fundamentals'), strength('Personas', 'weak', 10, 5), strength('Few Shot', 'unsure', 4, 2), strength('Chain of Thought', 'known', 10, 8)],
};
const mountAccuracy = (body: unknown = LEARNING, status = 200) => {
  stubApi({ 'GET /api/learning': { body, status } });
  return mountAndFlush(AnswerAccuracy, { hostAddress: HOST, trackId: 'ai-assisted-developer', questionerType: 'prompting', topics: TOPICS });
};

describe('AnswerAccuracy', () => {
  it('shows the share of the branch with both numbers', async () => {
    const wrapper = await mountAccuracy();

    const share = textAt(wrapper, '.answer-accuracy__branch strong');
    expect(share).toBe('63% (15 of 24)');
  });

  it('loads again when the Back button restores the page', async () => {
    await mountAccuracy();
    const restored = Object.assign(new Event('pageshow'), { persisted: true });
    globalThis.dispatchEvent(restored);
    await flushPromises();

    const queries = queriesTo('/api/learning');
    expect(queries).toHaveLength(2);
  });

  it('says of each topic its share and its state', async () => {
    const wrapper = await mountAccuracy();

    const topics = textsAt(wrapper, '.answer-accuracy__topics li');
    expect(topics).toEqual([
      'Personas50% (5 of 10) · Needs work',
      'Chain of thought80% (8 of 10) · You know this',
      'Few shot50% (2 of 4) · Not enough answers yet (4 of 10)',
      'FormatNo answers yet · Not started',
    ]);
  });

  it('lists the weak topics of this branch, with a way to the lessons and to practice', async () => {
    const wrapper = await mountAccuracy();

    const weak = textsAt(wrapper, '.answer-accuracy__weak li p:first-child');
    const lessons = hrefAt(wrapper, '.answer-accuracy__weak a:first-child');
    const practice = hrefAt(wrapper, '.answer-accuracy__weak a:last-child');
    expect(weak).toEqual(['Personas']);
    expect([lessons, practice]).toEqual(['?lessons=prompting#Personas', '?mistakes=&type=prompting&topic=Personas&from=ai-assisted-developer']);
  });

  it('says that a branch has no answers, and not 0%', async () => {
    const wrapper = await mountAccuracy({ accuracy: {}, strengths: [] });

    const share = textAt(wrapper, '.answer-accuracy__branch strong');
    expect(share).toBe('No answers yet');
  });

  it('says that the answers did not load', async () => {
    const wrapper = await mountAccuracy({}, 503);

    const error = textAt(wrapper, '[role="alert"] span');
    expect(error).toBe('Your answers did not load. Check your connection, then try again.');
  });
});
