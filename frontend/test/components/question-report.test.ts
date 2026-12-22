import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import QuestionReview from '../../src/components/QuestionReview.vue';
import { HOST } from '../support/api';
import { bodiesTo, stubApi } from '../support/learning-api';
import { review } from '../support/learning-data';
import { textAt } from '../support/lesson-wrapper';

/**
QUIZ-1178. The Report control of a question review.
*/
afterEach(() => vi.unstubAllGlobals());

const sendReport = async (status: number) => {
  stubApi({ 'POST /api/question-reports': { status, body: {} } });
  const wrapper = mount(QuestionReview, { props: { review: review('Q1'), hostAddress: HOST } });
  await wrapper.get('.question-report__reason').setValue('unclear');
  await wrapper.get('.question-report__comment').setValue('Two answers fit.');
  await wrapper.get('.question-report form').trigger('submit');
  await flushPromises();
  return wrapper;
};

describe('QuestionReport', () => {
  it('sends the question, the reason and the comment', async () => {
    const wrapper = await sendReport(200);

    const bodies = bodiesTo('/api/question-reports');
    const message = textAt(wrapper, '.question-report__received');
    expect(bodies).toEqual([{ questionerType: 'llm-fundamentals', questionKey: 'key-Q1', reason: 'unclear', comment: 'Two answers fit.' }]);
    expect(message).toBe('Report received. Thank you.');
  });

  it('says that the report was not sent, and keeps the comment', async () => {
    const wrapper = await sendReport(503);

    const error = textAt(wrapper, '[role="alert"]');
    const comment = wrapper.get<HTMLTextAreaElement>('.question-report__comment').element.value;
    expect([error, comment]).toEqual(['The report was not sent. Try again.', 'Two answers fit.']);
  });

  it('is not offered for a review with no question key', () => {
    const wrapper = mount(QuestionReview, { props: { review: { ...review('Q1'), questionKey: undefined }, hostAddress: HOST } });

    const controls = wrapper.findAll('.question-report');
    expect(controls).toHaveLength(0);
  });
});
