import { describe, it, expect, afterEach, vi } from 'vitest';
import QuestionHistory from '../../../src/features/game-over/QuestionHistory.vue';
import { mountAndFlush } from '../../support/mounting';
import { mockFetchRejectingPath } from '../../support/fetch-stubs';

afterEach(() => {
  vi.unstubAllGlobals();
});

const reviews = [
  { questionText: 'First question?', answers: ['a', 'b'], userAnswerIndex: 0, correctAnswerIndex: 1 },
  { questionText: 'Second question?', answers: ['a', 'b'], userAnswerIndex: 1, correctAnswerIndex: 1 },
];

describe('QuestionHistory lesson index', () => {
  it('renders each review and shows no error when the index request fails', async () => {
    mockFetchRejectingPath('/api/lesson-index', { reviews });

    const wrapper = await mountAndFlush(QuestionHistory, { show: true, sessionId: 's1', hostAddress: '' });

    expect({
      text: wrapper.text().includes('First question?') && wrapper.text().includes('Second question?'),
      errorBanners: wrapper.findAll('.error-banner').length,
    }).toEqual({ text: true, errorBanners: 0 });
  });
});
