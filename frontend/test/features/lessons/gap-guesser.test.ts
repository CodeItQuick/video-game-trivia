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
  const slider = wrapper.find('.gap-slider');
  await slider.setValue(guess);
  const lock = wrapper.find('.gap-lock');
  await lock.trigger('click');
};

const pressGapNext = (wrapper: ReturnType<typeof mount>) => {
  const next = wrapper.find('.gap-next');
  const clicked = next.trigger('click');
  return clicked;
};

describe('GapGuesser', () => {
  it('starts the slider at the middle of its range and hides the answer', () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });

    const guessElement = wrapper.find('.gap-guess');

    const guess = guessElement.text();

    expect(guess).toBe('50 points');
    const answers = wrapper.findAll('.gap-answer');
    expect(answers).toHaveLength(0);
  });

  it('scores 100 for a guess on the answer', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });

    await guessAndLock(wrapper, 45);

    const answerElement = wrapper.find('.gap-answer');

    const answer = answerElement.text();
    const revealElement = wrapper.find('.gap-reveal');
    const reveal = revealElement.text();
    const totalElement = wrapper.find('.gap-total');
    const total = totalElement.text();

    expect(answer).toBe('Answer: 45 points. Score: 100 of 100.');
    expect(reveal).toBe('Up to 45.');
    expect(total).toBe('Score: 100 of 200');
  });

  it('takes 4 points for each unit away from the answer range', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });
    await guessAndLock(wrapper, 0);
    await pressGapNext(wrapper);

    await guessAndLock(wrapper, 62);

    const answerElement = wrapper.find('.gap-answer');

    const answer = answerElement.text();
    expect(answer).toBe('Answer: 40 to 57%. Score: 80 of 100.');
  });

  it('scores 0 for a guess more than 25 units away, then shows the total', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });
    await guessAndLock(wrapper, 0);
    await pressGapNext(wrapper);
    await guessAndLock(wrapper, 50);

    await pressGapNext(wrapper);

    const finalElement = wrapper.find('.gap-final');

    const final = finalElement.text();
    expect(final).toBe('Score: 100 of 200.');
  });

  // QUIZ-695.
  it('keeps the guess and the counters at a fixed digit width', () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });

    const guessElement = wrapper.find('.gap-guess');

    const guessClasses = guessElement.classes();
    const guessNumber = wrapper.find('.gap-guess span');
    const guessStyle = guessNumber.attributes('style');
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
    const descriptionSelector = `#${descriptionId}`;
    const descriptionElement = wrapper.find(descriptionSelector);
    const description = descriptionElement.text();

    const sliderAttribute = slider.attributes('aria-valuetext');
    expect(sliderAttribute).toBe('62 points');
    expect(description).toBe('How many points apart?');
  });

  // QUIZ-704.
  it('announces each result from one live region', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER } });
    const region = wrapper.find('[role="status"]');
    const regionText = region.text();
    expect(regionText).toBe('');

    await guessAndLock(wrapper, 45);

    const announcement = region.text();
    expect(announcement).toBe('Answer: 45 points. Score: 100 of 100.');
    const liveRegions = wrapper.findAll('[role="status"]');
    expect(liveRegions).toHaveLength(1);
  });

  // QUIZ-672.
  it('reports finished only after the total shows', async () => {
    const oneRound: Guesser = { heading: 'G', rounds: [GUESSER.rounds[0]!] };
    const wrapper = mount(GapGuesser, { props: { guesser: oneRound } });

    await guessAndLock(wrapper, 45);
    await pressGapNext(wrapper);

    const finishedEvents = wrapper.emitted('finished');
    expect(finishedEvents).toEqual([[false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the next control, then to the slider, then to the total', async () => {
    const wrapper = mount(GapGuesser, { props: { guesser: GUESSER }, attachTo: document.body });

    await guessAndLock(wrapper, 45);
    await flushPromises();
    const focusAfterLock = focused();
    expect(focusAfterLock).toBe('gap-next');
    await pressGapNext(wrapper);
    await flushPromises();
    const focusAfterNext = focused();
    expect(focusAfterNext).toBe('gap-slider');
    await guessAndLock(wrapper, 45);
    await pressGapNext(wrapper);
    await flushPromises();

    const focusAfterLastRound = focused();
    expect(focusAfterLastRound).toBe('gap-final');
    wrapper.unmount();
  });

  it('steps the slider as finely as a decimal answer, and rounds the score', async () => {
    const decimal: Guesser = { heading: 'G', rounds: [{ ...GUESSER.rounds[0]!, low: 3.97, high: 3.97 }] };
    const wrapper = mount(GapGuesser, { props: { guesser: decimal } });

    await guessAndLock(wrapper, 4.1);

    const slider = wrapper.find('.gap-slider');

    const step = slider.attributes('step');
    const answerElement = wrapper.find('.gap-answer');
    const answer = answerElement.text();

    expect(step).toBe('0.01');
    expect(answer).toBe('Answer: 3.97 points. Score: 99 of 100.');
  });

  it('scores a guess on a 0 to 1 slider as hard as one on 0 to 100', async () => {
    const small: Guesser = { heading: 'G', rounds: [{ ...GUESSER.rounds[0]!, min: 0, max: 1, low: 0.613, high: 0.613 }] };
    const wrapper = mount(GapGuesser, { props: { guesser: small } });

    await guessAndLock(wrapper, 0.513);

    const answerElement = wrapper.find('.gap-answer');

    const answer = answerElement.text();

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

    const answerElement = wrapper.find('.gap-answer');

    const answer = answerElement.text();

    expect(answer).toBe('Locked in: 20 points. The answer comes on the page that covers it.');
    const revealsAndTotals = wrapper.findAll('.gap-reveal, .gap-total');
    expect(revealsAndTotals).toHaveLength(0);
    const guessedEvents = wrapper.emitted('guessed');
    expect(guessedEvents).toEqual([['prompting-108', 20]]);
  });

  it('lets the reader guess again after the last round, and reports the new guess', async () => {
    const wrapper = mountDeferred();
    await guessAndLock(wrapper, 20);
    await pressGapNext(wrapper);
    await guessAndLock(wrapper, 30);
    await pressGapNext(wrapper);
    await flushPromises();

    const again = wrapper.find('.gap-again');
    await again.trigger('click');
    await flushPromises();
    await guessAndLock(wrapper, 60);

    const guessedEvents = wrapper.emitted('guessed');
    expect(guessedEvents).toEqual([['prompting-108', 20], ['prompting-109', 30], ['prompting-108', 60]]);
  });
});
