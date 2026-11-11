import { describe, it, expect } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import GameOver from '../../../src/features/game-over/GameOver.vue';

const mountFor = (questionerType: string) =>
  shallowMount(GameOver, {
    props: { finalMmr: 1250, correctAnswers: 2, sessionId: 's1', hostAddress: '', questionerType },
  });

describe('GameOver right answers', () => {
  it('leads with the right answers out of the quiz length', () => {
    expect(mountFor('prompting').find('#right-answers').text()).toBe('2 of 10 right');
  });

  it('shows no right answers for a Likert quiz', () => {
    expect(mountFor('work-style').find('#right-answers').exists()).toBe(false);
  });
});
