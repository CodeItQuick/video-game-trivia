import { describe, it, expect } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import GameOver from '../../../src/features/game-over/GameOver.vue';

const mountFor = (questionerType: string) =>
  shallowMount(GameOver, {
    props: { finalMmr: 1250, correctAnswers: 2, sessionId: 's1', hostAddress: '', questionerType },
  });

const buttonNamed = (wrapper: ReturnType<typeof mountFor>, label: string) => {
  const buttons = wrapper.findAll('button');
  return buttons.filter(button => button.text() === label);
};

describe('GameOver right answers', () => {
  it('leads with the right answers out of the quiz length', () => {
    const rightAnswers = mountFor('prompting').find('#right-answers');

    expect(rightAnswers.text()).toBe('2 of 10 right');
  });

  it('shows no right answers for a Likert quiz', () => {
    const rightAnswers = mountFor('work-style').find('#right-answers');

    expect(rightAnswers.exists()).toBe(false);
  });
});

const mountTopic = (correctAnswers: number, topic: string | undefined) =>
  shallowMount(GameOver, {
    props: { finalMmr: 1250, correctAnswers, sessionId: 's1', hostAddress: '', questionerType: 'prompting', topic },
  });

// QUIZ-890. A sitting on one topic says whether it passed the topic.
describe('GameOver topic result', () => {
  it.each([
    [8, 'Topic passed.'],
    [7, 'You need 8 to pass this topic.'],
  ])('says the result at %i right', (correct, text) => {
    const topicResult = mountTopic(correct, 'Chain of Thought').find('#topic-result');

    expect(topicResult.text()).toBe(text);
  });

  it('shows no topic result for a sitting on the whole branch', () => {
    const topicResult = mountTopic(8, undefined).find('#topic-result');

    expect(topicResult.exists()).toBe(false);
  });
});

describe('GameOver - one name for a sitting (QUIZ-628)', () => {
  it('calls a multiple-choice sitting a quiz', () => {
    const heading = mountFor('developer').find('h1');

    expect(heading.text()).toBe('Quiz complete');
  });

  it('keeps assessment for a Likert survey', () => {
    const heading = mountFor('mbti').find('h1');

    expect(heading.text()).toBe('Assessment complete');
  });

  it('labels the way back to the track as what it does', () => {
    const wrapper = mountFor('developer');

    expect(buttonNamed(wrapper, 'Back to the track')).toHaveLength(1);
    expect(buttonNamed(wrapper, 'Start another assessment')).toHaveLength(0);
  });
});

describe('GameOver - leaving the results (QUIZ-628)', () => {
  it('emits restart from Back to the track', async () => {
    const wrapper = mountFor('developer');

    await buttonNamed(wrapper, 'Back to the track')[0].trigger('click');

    expect(wrapper.emitted()).toHaveProperty('restart', [[]]);
    expect(wrapper.emitted()).not.toHaveProperty('replay');
  });

  it('emits replay from Play again', async () => {
    const wrapper = mountFor('developer');

    await wrapper.find('#play-again').trigger('click');

    const playAgain = wrapper.find('#play-again');
    expect(playAgain.text()).toBe('Play again');
    expect(wrapper.emitted()).toHaveProperty('replay', [[]]);
    expect(wrapper.emitted()).not.toHaveProperty('restart');
  });
});
