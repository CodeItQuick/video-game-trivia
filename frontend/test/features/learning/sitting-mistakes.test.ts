import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import SittingMistakes from '../../../src/features/learning/SittingMistakes.vue';
import { HOST } from '../../support/api';
import { bodiesTo, queriesTo, stubApi } from '../../support/learning-api';
import { listing, mistake } from '../../support/learning-data';
import { textAt, textsAt } from '../../support/lesson-wrapper';
import { mountAndFlush } from '../../support/mounting';

/**
QUIZ-1174. The wrong answers under the results of a quiz.
*/
afterEach(() => vi.unstubAllGlobals());

const mountMistakes = (isPerfect = false) => mountAndFlush(SittingMistakes, { hostAddress: HOST, sitting: 'sitting-1', isPerfect });

describe('SittingMistakes', () => {
  it('lists the wrong answers of the sitting only', async () => {
    stubApi({ 'GET /api/mistakes': { body: listing([mistake('Q1'), mistake('Q2')]) } });
    const wrapper = await mountMistakes();

    const queries = queriesTo('/api/mistakes');
    const text = textAt(wrapper, '.sitting-mistakes');
    expect(queries).toEqual([{ sitting: 'sitting-1' }]);
    expect(text).toMatch(/Q1.*Q2/s);
  });

  it('hands over a practice of them, and names how many', async () => {
    stubApi({ 'GET /api/mistakes': { body: listing([mistake('Q1'), mistake('Q2')]) }, 'POST /api/practice': { body: { id: 'practice-1' } } });
    const wrapper = await mountMistakes();
    const button = wrapper.get('.sitting-mistakes__practice');
    const label = button.text();
    await button.trigger('click');
    await flushPromises();

    const bodies = bodiesTo('/api/practice');
    const handedOver = wrapper.emitted('practice');
    expect(label).toBe('Practice 2 wrong answers');
    expect(bodies).toEqual([{ mode: 'practice', size: 'all', scope: { sitting: 'sitting-1' } }]);
    expect(handedOver).toEqual([['practice-1']]);
  });

  it('says that every one is corrected, with no button', async () => {
    stubApi({ 'GET /api/mistakes': { body: listing([mistake('Q1', { status: 'corrected' })], { practicable: 0 }) } });
    const wrapper = await mountMistakes();

    const message = textAt(wrapper, '.sitting-mistakes__corrected');
    const buttons = wrapper.findAll('.sitting-mistakes__practice');
    expect(message).toBe('You corrected every one of them.');
    expect(buttons).toHaveLength(0);
  });

  it('says that a perfect score leaves nothing to practice', async () => {
    stubApi({});
    const wrapper = await mountMistakes(true);

    const texts = textsAt(wrapper, 'p, button');
    expect(texts).toEqual(['Every answer is right. There is nothing to practice.']);
  });

  it('starts the practice again after a failed start', async () => {
    stubApi({ 'GET /api/mistakes': { body: listing([mistake('Q1')]) }, 'POST /api/practice': [{ status: 503 }, { body: { id: 'practice-1' } }] });
    const wrapper = await mountMistakes();
    await wrapper.get('.sitting-mistakes__practice').trigger('click');
    await flushPromises();
    await wrapper.get('.error-dismiss').trigger('click');
    await flushPromises();

    const handedOver = wrapper.emitted('practice');
    expect(handedOver).toEqual([['practice-1']]);
  });

  it('says that the list did not load', async () => {
    stubApi({ 'GET /api/mistakes': { status: 503 } });
    const wrapper = await mountMistakes();

    const error = textAt(wrapper, '[role="alert"] span');
    expect(error).toBe('Your wrong answers did not load.');
  });
});
