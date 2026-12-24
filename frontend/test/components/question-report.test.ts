import { afterEach, describe, expect, it, vi } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import QuestionReview from '../../src/components/QuestionReview.vue';
import { HOST } from '../support/api';
import { focused } from '../support/focus';
import { bodiesTo, stubApi } from '../support/learning-api';
import { review } from '../support/learning-data';
import { textAt } from '../support/lesson-wrapper';

/**
QUIZ-1178, QUIZ-1243. The feedback control of a question review.
*/
afterEach(() => vi.unstubAllGlobals());
enableAutoUnmount(afterEach);

const sendReport = async (status: number) => {
  stubApi({ 'POST /api/question-reports': { status, body: {} } });
  const wrapper = mount(QuestionReview, { props: { review: review('Q1'), hostAddress: HOST } });
  await wrapper.get('.question-report__reason').setValue('several-correct');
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
    expect(bodies).toEqual([{ questionerType: 'llm-fundamentals', questionKey: 'key-Q1', reason: 'several-correct', comment: 'Two answers fit.' }]);
    expect(message).toBe('Your feedback is saved. Thank you.');
  });

  it('says that the feedback was not saved, and keeps the comment', async () => {
    const wrapper = await sendReport(503);

    const error = textAt(wrapper, '[role="alert"]');
    const comment = wrapper.get<HTMLTextAreaElement>('.question-report__comment').element.value;
    expect([error, comment]).toEqual(['Your feedback was not saved. Send it again.', 'Two answers fit.']);
  });

  it('starts with no category, and needs one', () => {
    stubApi({});
    const wrapper = mount(QuestionReview, { props: { review: review('Q1'), hostAddress: HOST } });

    const { value, required } = wrapper.get<HTMLSelectElement>('.question-report__reason').element;
    expect([value, required]).toEqual(['', true]);
  });

  it('moves the focus to the message when the feedback is saved', async () => {
    stubApi({ 'POST /api/question-reports': { body: {} } });
    const wrapper = mount(QuestionReview, { props: { review: review('Q1'), hostAddress: HOST }, attachTo: document.body });
    await wrapper.get('.question-report__reason').setValue('clear');
    await wrapper.get('.question-report form').trigger('submit');
    await flushPromises();

    expect(focused()).toBe('question-report__received');
  });

  it('is not offered for a review with no question key', () => {
    const wrapper = mount(QuestionReview, { props: { review: { ...review('Q1'), questionKey: undefined }, hostAddress: HOST } });

    const controls = wrapper.findAll('.question-report');
    expect(controls).toHaveLength(0);
  });
});
