import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import QuestionReview from '../../src/components/QuestionReview.vue';
import { review } from '../support/learning-data';

/**
QUIZ-1336. The setup is normal text above the question.
*/
describe('QuestionReview', () => {
  it('puts the setup before the question', () => {
    const wrapper = mount(QuestionReview, { props: { review: { ...review('Q1'), setup: 'A scenario. It has two sentences.' } } });
    const texts = wrapper.findAll('.question-setup, .question-setup + p').map(element => element.text());
    expect(texts).toEqual(['A scenario. It has two sentences.', 'Q1']);
  });

  it('shows no setup for a question without one', () => {
    const wrapper = mount(QuestionReview, { props: { review: review('Q1') } });
    const setups = wrapper.findAll('.question-setup');
    expect(setups).toHaveLength(0);
  });
});
