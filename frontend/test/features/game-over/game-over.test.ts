import { describe, it, expect } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import GameOver from '../../../src/features/game-over/GameOver.vue';

const mountFor = (questionerType: string) =>
  shallowMount(GameOver, {
    props: { finalMmr: 1250, correctAnswers: 2, sessionId: 's1', hostAddress: '', questionerType },
    global: { stubs: { AppButton: false } },
  });

const buttonNamed = (wrapper: ReturnType<typeof mountFor>, label: string) => {
  const buttons = wrapper.findAll('button');
  const namedButtons = buttons.filter(button => {
    const buttonText = button.text();
    return buttonText === label;
  });
  return namedButtons;
};

describe('GameOver right answers', () => {
  it('leads with the right answers out of the quiz length', () => {
    const wrapper = mountFor('prompting');
    const rightAnswers = wrapper.find('#right-answers');

    const rightAnswersText = rightAnswers.text();
    expect(rightAnswersText).toBe('2 of 10 right');
  });

  it('shows no right answers for a Likert quiz', () => {
    const wrapper = mountFor('work-style');
    const rightAnswers = wrapper.find('#right-answers');

    const rightAnswersExists = rightAnswers.exists();
    expect(rightAnswersExists).toBe(false);
  });
});

// QUIZ-1174.
const mistakesOf = (questionerType: string, correctAnswers = 2) => shallowMount(GameOver, {
  props: { finalMmr: 1250, correctAnswers, sessionId: 's1', hostAddress: '', questionerType },
}).findComponent({ name: 'SittingMistakes' });

describe('GameOver wrong answers', () => {
  it.each([[2, false], [10, true]])('says whether %i of 10 is perfect', (correct, isPerfect) => {
    const properties = mistakesOf('prompting', correct).props();
    expect(properties).toEqual({ sitting: 's1', hostAddress: '', isPerfect });
  });

  it('lists none for a survey', () => {
    const isShown = mistakesOf('work-style').exists();
    expect(isShown).toBe(false);
  });
});

const mountTopic = (correctAnswers: number, topic: string | undefined) =>
  shallowMount(GameOver, {
    props: { finalMmr: 1250, correctAnswers, sessionId: 's1', hostAddress: '', questionerType: 'prompting', topic },
  });

// QUIZ-890. A sitting on one topic says whether it passed the topic.
describe('GameOver topic result', () => {
  it.each([
    [7, 'Topic passed.'],
    [6, 'You need 7 to pass this topic.'],
  ])('says the result at %i right', (correct, text) => {
    const wrapper = mountTopic(correct, 'Chain of Thought');
    const topicResult = wrapper.find('#topic-result');

    const topicResultText = topicResult.text();
    expect(topicResultText).toBe(text);
  });

  it('shows no topic result for a sitting on the whole branch', () => {
    const wrapper = mountTopic(8, undefined);
    const topicResult = wrapper.find('#topic-result');

    const topicResultExists = topicResult.exists();
    expect(topicResultExists).toBe(false);
  });
});

describe('GameOver - one name for a sitting (QUIZ-628)', () => {
  it('calls a multiple-choice sitting a quiz', () => {
    const wrapper = mountFor('developer');
    const heading = wrapper.find('h1');

    const headingText = heading.text();
    expect(headingText).toBe('Quiz complete');
  });

  it('keeps assessment for a Likert survey', () => {
    const wrapper = mountFor('mbti');
    const heading = wrapper.find('h1');

    const headingText = heading.text();
    expect(headingText).toBe('Assessment complete');
  });

  it('labels the way back to the track as what it does', () => {
    const wrapper = mountFor('developer');

    const backButtons = buttonNamed(wrapper, 'Back to the track');
    const startAnotherButtons = buttonNamed(wrapper, 'Start another assessment');
    expect(backButtons).toHaveLength(1);
    expect(startAnotherButtons).toHaveLength(0);
  });
});

// QUIZ-1402. The cover says the same as beside the questions.
describe('GameOver - the cover', () => {
  it.each([
    ['a topic under its quiz', 'Chain of Thought', { subject: 'prompting', title: 'Chain of thought', eyebrow: 'Prompting' }],
    ['a quiz on the whole branch', undefined, { subject: 'prompting', title: 'Prompting', eyebrow: '' }],
  ])('names %s', (_name, topic, expected) => {
    const wrapper = mountTopic(8, topic);
    const panel = wrapper.findComponent({ name: 'CoverPanel' });
    const properties = panel.props();
    expect(properties).toEqual(expected);
  });
});

// QUIZ-1392.
describe('GameOver - the next step', () => {
  it('fills one button, the review of the answers', () => {
    const wrapper = mountFor('developer');
    const primaryButtons = wrapper.findAll('.app-button--primary');
    const labels = primaryButtons.map(button => {
      const label = button.text();
      return label;
    });
    expect(labels).toEqual(['Review your answers']);
  });
});

describe('GameOver - leaving the results (QUIZ-628)', () => {
  it('emits restart from Back to the track', async () => {
    const wrapper = mountFor('developer');

    const backButton = buttonNamed(wrapper, 'Back to the track')[0]!;
    await backButton.trigger('click');

    const events = wrapper.emitted();
    expect(events).toHaveProperty('restart', [[]]);
    expect(events).not.toHaveProperty('replay');
  });

  it('emits replay from Play again', async () => {
    const wrapper = mountFor('developer');

    const playAgain = wrapper.find('#play-again');
    await playAgain.trigger('click');

    const playAgainText = playAgain.text();
    expect(playAgainText).toBe('Play again');
    const events = wrapper.emitted();
    expect(events).toHaveProperty('replay', [[]]);
    expect(events).not.toHaveProperty('restart');
  });
});
