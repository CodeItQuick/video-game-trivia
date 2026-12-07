import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import GapGuesser from '../../../src/features/lessons/GapGuesser.vue';
import type { GapGuesser as Guesser } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';

const GUESSER: Guesser = {
  heading: 'Gap Guesser',
  rounds: [
    { question: 'How many points apart?', min: 0, max: 100, low: 45, high: 45, unit: ' points', claimId: 'prompting-108', reveal: 'Up to 45.' },
    { question: 'How much of the gap is left?', min: 0, max: 100, low: 40, high: 57, unit: '%', claimId: 'prompting-109', reveal: '40 to 57.' },
  ],
};

const guessAndLock = async (wrapper: ReturnType<typeof mount>, guess: number) => {
  await wrapper.find('.gap-slider').setValue(guess);
  await wrapper.find('.gap-lock').trigger('click');
};

describe('GapGuesser', () => {
  it('starts the slider at the middle of its range and hides the answer', () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });

    const guess = wrapper.find('.gap-guess').text();

    expect(guess).toBe('50 points');
    expect(wrapper.findAll('.gap-answer')).toHaveLength(0);
  });

  it('scores 100 for a guess on the answer', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });

    await guessAndLock(wrapper, 45);

    const answer = wrapper.find('.gap-answer').text();
    const reveal = wrapper.find('.gap-reveal').text();
    const total = wrapper.find('.gap-total').text();

    expect(answer).toBe('Answer: 45 points. Score: 100 of 100.');
    expect(reveal).toBe('Up to 45.');
    expect(total).toBe('Score: 100 of 200');
  });

  it('takes 4 points for each unit away from the answer range', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });
    await guessAndLock(wrapper, 0);
    await wrapper.find('.gap-next').trigger('click');

    await guessAndLock(wrapper, 62);

    const answer = wrapper.find('.gap-answer').text();
    expect(answer).toBe('Answer: 40 to 57%. Score: 80 of 100.');
  });

  it('scores 0 for a guess more than 25 units away, then shows the total', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });
    await guessAndLock(wrapper, 0);
    await wrapper.find('.gap-next').trigger('click');
    await guessAndLock(wrapper, 50);

    await wrapper.find('.gap-next').trigger('click');

    const final = wrapper.find('.gap-final').text();
    expect(final).toBe('Score: 100 of 200.');
  });

  // QUIZ-695.
  it('keeps the guess and the counters at a fixed digit width', () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });

    const guessClasses = wrapper.find('.gap-guess').classes();
    const guessStyle = wrapper.find('.gap-guess span').attributes('style');
    const counters = wrapper.find('.gap-round').element.parentElement!;

    expect(guessClasses).toContain('tabular-nums');
    expect(guessStyle).toBe('min-width: 3ch;');
    expect(counters.classList).toContain('tabular-nums');
  });

  // QUIZ-702.
  it('gives the slider its unit and describes it by its question', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });
    const slider = wrapper.find('.gap-slider');

    await slider.setValue(62);

    const descriptionId = slider.attributes('aria-describedby');
    const description = wrapper.find(`#${descriptionId}`).text();

    expect(slider.attributes('aria-valuetext')).toBe('62 points');
    expect(description).toBe('How many points apart?');
  });

  // QUIZ-704.
  it('announces each result from one live region', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });
    const region = wrapper.find('[role="status"]');
    expect(region.text()).toBe('');

    await guessAndLock(wrapper, 45);

    expect(region.text()).toBe('Answer: 45 points. Score: 100 of 100.');
    expect(wrapper.findAll('[role="status"]')).toHaveLength(1);
  });

  // QUIZ-672.
  it('reports finished only after the total shows', async () => {
    const oneRound: Guesser = { heading: 'G', rounds: [GUESSER.rounds[0]!] };
    const wrapper = mount(GapGuesser, { props: { guesser: oneRound } });

    await guessAndLock(wrapper, 45);
    await wrapper.find('.gap-next').trigger('click');

    expect(wrapper.emitted('finished')).toEqual([[false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the next control, then to the slider, then to the total', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER }, attachTo: document.body });

    await guessAndLock(wrapper, 45);
    await flushPromises();
    expect(focused()).toBe('gap-next');
    await wrapper.find('.gap-next').trigger('click');
    await flushPromises();
    expect(focused()).toBe('gap-slider');
    await guessAndLock(wrapper, 45);
    await wrapper.find('.gap-next').trigger('click');
    await flushPromises();

    expect(focused()).toBe('gap-final');
    wrapper.unmount();
  });

  it('steps the slider as finely as a decimal answer, and rounds the score', async () => {
    const decimal: Guesser = { heading: 'G', rounds: [{ ...GUESSER.rounds[0]!, low: 3.97, high: 3.97 }] };
    const wrapper = mount(GapGuesser, { props: { guesser: decimal } });

    await guessAndLock(wrapper, 4.1);

    const step = wrapper.find('.gap-slider').attributes('step');
    const answer = wrapper.find('.gap-answer').text();

    expect(step).toBe('0.01');
    expect(answer).toBe('Answer: 3.97 points. Score: 99 of 100.');
  });

  it('scores a guess on a 0 to 1 slider as hard as one on 0 to 100', async () => {
    const small: Guesser = { heading: 'G', rounds: [{ ...GUESSER.rounds[0]!, min: 0, max: 1, low: 0.613, high: 0.613 }] };
    const wrapper = mount(GapGuesser, { props: { guesser: small } });

    await guessAndLock(wrapper, 0.513);

    const answer = wrapper.find('.gap-answer').text();

    expect(answer).toBe('Answer: 0.613 points. Score: 60 of 100.');
  });
});

// QUIZ-728. A round whose claim a finding page states keeps its answer for that page.
describe('GapGuesser with answers kept for the finding pages', () => {
  const DEFERRED = ['prompting-108', 'prompting-109'];
  const mountDeferred = () => mount(GapGuesser, { props: { guesser: GUESSER, deferredClaimIds: DEFERRED } });

  it('locks a guess in without the answer or a score, and reports the guess', async () => {
    const wrapper = mountDeferred();

    await guessAndLock(wrapper, 20);

    const answer = wrapper.find('.gap-answer').text();

    expect(answer).toBe('Locked in: 20 points. The answer comes on the page that covers it.');
    expect(wrapper.findAll('.gap-reveal, .gap-total')).toHaveLength(0);
    expect(wrapper.emitted('guessed')).toEqual([['prompting-108', 20]]);
  });

  it('lets the reader guess again after the last round, and reports the new guess', async () => {
    const wrapper = mountDeferred();
    await guessAndLock(wrapper, 20);
    await wrapper.find('.gap-next').trigger('click');
    await guessAndLock(wrapper, 30);
    await wrapper.find('.gap-next').trigger('click');
    await flushPromises();

    await wrapper.find('.gap-again').trigger('click');
    await flushPromises();
    await guessAndLock(wrapper, 60);

    expect(wrapper.emitted('guessed')).toEqual([['prompting-108', 20], ['prompting-109', 30], ['prompting-108', 60]]);
  });
});
