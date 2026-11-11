import { describe, it, expect } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import GameOver from '../../../src/features/game-over/GameOver.vue';

const mountFor = (questionerType: string) =>
  shallowMount(GameOver, {
    props: { finalMmr: 1250, correctAnswers: 2, sessionId: 's1', hostAddress: '', questionerType },
  });

const buttonNamed = (wrapper: ReturnType<typeof mountFor>, label: string) =>
  wrapper.findAll('button').filter(button => button.text() === label);

describe('GameOver right answers', () => {
  it('leads with the right answers out of the quiz length', () => {
    expect(mountFor('prompting').find('#right-answers').text()).toBe('2 of 10 right');
  });

  it('shows no right answers for a Likert quiz', () => {
    expect(mountFor('work-style').find('#right-answers').exists()).toBe(false);
  });
});

describe('GameOver - one name for a sitting (QUIZ-628)', () => {
  it('calls a multiple-choice sitting a quiz', () => {
    expect(mountFor('developer').find('h1').text()).toBe('Quiz complete');
  });

  it('keeps assessment for a Likert survey', () => {
    expect(mountFor('mbti').find('h1').text()).toBe('Assessment complete');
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

  it('emits replay from Play this branch again', async () => {
    const wrapper = mountFor('developer');

    await wrapper.find('#play-again').trigger('click');

    expect(wrapper.find('#play-again').text()).toBe('Play this branch again');
    expect(wrapper.emitted()).toHaveProperty('replay', [[]]);
    expect(wrapper.emitted()).not.toHaveProperty('restart');
  });
});
