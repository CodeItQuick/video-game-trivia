import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import GameOver from '../../../src/features/game-over/GameOver.vue';
import { HOST, SESSION } from '../../support/api';

/**
 * QUIZ-131. The name is kept between sittings, so the screen that shows it is
 * also the screen that lets a shared browser hand over.
 */
const mountGameOver = (currentPlayer = 'Alice') =>
  mount(GameOver, {
    props: {
      currentPlayer,
      finalMmr: 2000,
      sessionId: SESSION,
      hostAddress: HOST,
      questionerType: 'developer',
    },
    global: { stubs: { Statistics: true, QuestionHistory: true } },
  });

const notYouButton = (wrapper: ReturnType<typeof mountGameOver>) =>
  wrapper.findAll('button').find(button => button.text().startsWith('Not '));

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

describe('GameOver – handing the browser to someone else', () => {
  it('names the player it is offering to forget', () => {
    const wrapper = mountGameOver('Alice');
    expect(notYouButton(wrapper)?.text()).toBe('Not Alice?');
  });

  it('forgets the stored name when it is clicked', async () => {
    localStorage.setItem('quiz.playerName', 'Alice');
    const wrapper = mountGameOver('Alice');

    await notYouButton(wrapper)!.trigger('click');

    expect(localStorage.getItem('quiz.playerName')).toBeNull();
  });

  it('restarts, so the next sitting asks for a name', async () => {
    const wrapper = mountGameOver();

    await notYouButton(wrapper)!.trigger('click');

    expect(wrapper.emitted('restart')).toHaveLength(1);
  });

  it('leaves the player id alone, because the history is not the name', async () => {
    localStorage.setItem('quiz.playerId', 'guid-1');
    localStorage.setItem('quiz.playerName', 'Alice');
    const wrapper = mountGameOver('Alice');

    await notYouButton(wrapper)!.trigger('click');

    expect(localStorage.getItem('quiz.playerId')).toBe('guid-1');
  });

  it('keeps the name when the ordinary restart is used instead', async () => {
    localStorage.setItem('quiz.playerName', 'Alice');
    const wrapper = mountGameOver('Alice');

    const restart = wrapper.findAll('button').find(button => button.text() === 'Start another assessment');
    await restart!.trigger('click');

    expect(localStorage.getItem('quiz.playerName')).toBe('Alice');
  });
});
