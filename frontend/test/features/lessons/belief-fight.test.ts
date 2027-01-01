import { describe, it, expect, vi, afterEach } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import BeliefFight from '../../../src/features/lessons/boss/BeliefFight.vue';
import type { LessonView } from '../../../src/features/lessons/lesson-types';
import { bossQuestion } from '../../support/boss-questions';
import { press, textAt, textsAt } from '../../support/lesson-wrapper';

enableAutoUnmount(afterEach);
afterEach(() => {
  vi.restoreAllMocks();
});

const QUESTIONS = [bossQuestion(1), bossQuestion(2), bossQuestion(3)];
const LESSON = {
  id: 'what-temperature-changes',
  area: 'llm_fundamentals',
  title: 'What temperature changes',
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  branchId: 'llm-fundamentals',
  branchLabel: 'How LLMs Work',
} as unknown as LessonView;
const BOSS = { belief: 'Low means smarter.', leaving: 'Low means steadier.', excuses: ['Everybody does it.', 'It felt smarter.', 'A senior told me.'] };

const RIGHT = 1;
const WRONG = 0;
const POKE = 1;
const ALL_IN = 3;

// In the document, because an element outside it cannot take the focus.
const mountFight = () => mount(BeliefFight, { props: { lesson: LESSON, boss: BOSS, questions: QUESTIONS }, attachTo: document.body });
type FightWrapper = ReturnType<typeof mountFight>;

const hit = async (wrapper: FightWrapper, pick: number, force: number) => {
  await wrapper.findAll('.fight-option__radio')[pick]!.setValue();
  await press(wrapper, `.fight-force--${force}`);
};
const playRound = async (wrapper: FightWrapper, pick: number, force: number) => {
  await hit(wrapper, pick, force);
  await press(wrapper, '.fight-next');
};
const win = async (wrapper: FightWrapper) => {
  await playRound(wrapper, RIGHT, ALL_IN);
  await playRound(wrapper, RIGHT, ALL_IN);
  await playRound(wrapper, RIGHT, POKE);
};
const lose = async (wrapper: FightWrapper) => {
  await playRound(wrapper, WRONG, ALL_IN);
  await playRound(wrapper, WRONG, ALL_IN);
};

const disabledForces = (wrapper: FightWrapper) => wrapper.findAll('.fight-force[disabled]').map(button => button.text());
const goneCells = (wrapper: FightWrapper, life: string) => wrapper.findAll(`${life} .fight-life__cell`).map(cell => cell.classes('fight-life__cell--gone'));
const barsThatFall = (wrapper: FightWrapper) => wrapper.findAll('.fight-boss__bar').map(bar => bar.classes('fight-boss__bar--falls'));
const cellsThatDrain = (wrapper: FightWrapper, life: string) => wrapper.findAll(`${life} .fight-life__cell`).map(cell => cell.classes('fight-life__cell--now'));
const bossClasses = (wrapper: FightWrapper) => wrapper.get('.fight-boss').classes();
const focusedText = async () => {
  await flushPromises();
  return document.activeElement!.textContent;
};

describe('BeliefFight', () => {
  it('opens on the belief, the first question and everything full', () => {
    const wrapper = mountFight();

    expect(textAt(wrapper, 'h1')).toBe('Question 1?');
    expect(textAt(wrapper, '.question-setup')).toBe('Setup 1.');
    expect(textAt(wrapper, '.fight__bubble')).toBe('“Low means smarter.”');
    expect(textAt(wrapper, '.fight__round')).toBe('Round 1 of 3');
    expect(textsAt(wrapper, '.fight-life__words')).toEqual(['The belief6 of 6', 'You5 of 5']);
    expect(wrapper.get('[role="img"]').attributes('aria-label')).toBe('The boss, built from the cover of How LLMs Work. It looks sure of itself.');
  });

  it('takes a hit only after an answer is picked', async () => {
    const wrapper = mountFight();
    expect(disabledForces(wrapper)).toEqual(['Poke, 1', 'Hit, 2', 'All in, 3']);

    await wrapper.findAll('.fight-option__radio')[RIGHT]!.setValue();

    expect(disabledForces(wrapper)).toEqual([]);
  });

  it('keeps the explanation of a right answer closed', async () => {
    const wrapper = mountFight();

    await hit(wrapper, RIGHT, ALL_IN);

    expect(textAt(wrapper, 'h1')).toBe('Right. 3 off it.');
    expect(textsAt(wrapper, '.fight-result__answer')).toEqual(['Beta Your answer, and the right one']);
    expect(textAt(wrapper, 'summary')).toBe('Why is that right?');
    expect(wrapper.get('details').attributes('open')).toBeUndefined();
  });

  it('shows the explanation of a wrong answer', async () => {
    const wrapper = mountFight();

    await hit(wrapper, WRONG, ALL_IN);

    expect(textAt(wrapper, 'h1')).toBe('Wrong. 3 off you.');
    expect(textsAt(wrapper, '.fight-result__answer')).toEqual(['Alpha Your answer', 'Beta The right answer']);
    expect(textAt(wrapper, '.fight-result__why')).toBe('Because 1.');
    expect(wrapper.find('details').exists()).toBe(false);
  });

  it('says that the belief waits for the last question', async () => {
    const wrapper = mountFight();
    await playRound(wrapper, RIGHT, ALL_IN);
    expect(wrapper.find('.fight-result__held').exists()).toBe(false);

    await hit(wrapper, RIGHT, ALL_IN);

    expect(textAt(wrapper, '.fight-result__held')).toBe('It won’t go down before the last question.');
  });

  it('says each result in one live region', async () => {
    const wrapper = mountFight();

    await hit(wrapper, RIGHT, ALL_IN);
    expect(textsAt(wrapper, '[role="status"]')).toEqual(['Right. The answer is “Beta”. The belief has 3 of 6 left. You have 5 of 5 left.']);
    await press(wrapper, '.fight-next');
    await hit(wrapper, WRONG, POKE);

    expect(textsAt(wrapper, '[role="status"]')).toEqual(['Wrong. The answer is “Beta”. The belief has 3 of 6 left. You have 4 of 5 left.']);
  });

  it('empties the cells of the belief from the right, and those of the player from the left', async () => {
    const wrapper = mountFight();
    await playRound(wrapper, RIGHT, POKE);
    await hit(wrapper, WRONG, 2);

    expect(goneCells(wrapper, '.fight__belief')).toEqual([false, false, false, false, false, true]);
    expect(goneCells(wrapper, '.fight__you')).toEqual([true, true, false, false, false]);
  });

  // QUIZ-1429.
  it('drops a bar of the boss for each point that it loses', async () => {
    const wrapper = mountFight();

    await hit(wrapper, RIGHT, ALL_IN);
    expect(barsThatFall(wrapper)).toEqual([true, true, true, false, false, false]);
    expect(textAt(wrapper, '.fight__bubble')).toBe('“Everybody does it.”');
    expect(textAt(wrapper, '.fight__blow')).toBe('−3');
    await press(wrapper, '.fight-next');

    // They are gone, and don't fall a second time.
    expect(barsThatFall(wrapper)).toEqual([false, false, false, false, false, false]);
    expect(wrapper.findAll('.fight-boss__bar--gone')).toHaveLength(3);
  });

  it('drains only the cells that the last hit took', async () => {
    const wrapper = mountFight();
    await playRound(wrapper, RIGHT, POKE);

    await hit(wrapper, RIGHT, 2);

    expect(cellsThatDrain(wrapper, '.fight__belief')).toEqual([false, false, false, true, true, false]);
  });

  it('moves the boss by what just happened', async () => {
    const wrapper = mountFight();
    expect(bossClasses(wrapper)).toEqual(['fight-boss', 'fight-boss--rises', 'fight-boss--breathes']);

    await hit(wrapper, RIGHT, ALL_IN);
    expect(bossClasses(wrapper)).toEqual(['fight-boss', 'fight-boss--shakes']);
    await press(wrapper, '.fight-next');
    expect(bossClasses(wrapper)).toEqual(['fight-boss', 'fight-boss--breathes']);
    await hit(wrapper, WRONG, POKE);

    expect(bossClasses(wrapper)).toEqual(['fight-boss', 'fight-boss--lunges']);
  });

  it('shows the boss flat on the floor after a win, and says nothing for it', async () => {
    const wrapper = mountFight();

    await win(wrapper);

    expect(wrapper.get('[role="img"]').attributes('aria-label')).toBe('The boss, built from the cover of How LLMs Work. It’s flat on the floor.');
    expect(bossClasses(wrapper)).toContain('fight-boss--flat');
    expect(wrapper.find('.fight__bubble').exists()).toBe(false);
    expect(wrapper.findAll('.fight-boss__bar--gone')).toHaveLength(6);
  });

  it('stands still after the player left the step, until the next hit', async () => {
    const wrapper = mountFight();
    await hit(wrapper, RIGHT, POKE);
    expect(wrapper.classes()).not.toContain('fight--settled');

    await wrapper.setProps({ isShown: false });
    await wrapper.setProps({ isShown: true });
    expect(wrapper.classes()).toContain('fight--settled');
    await press(wrapper, '.fight-next');
    expect(wrapper.classes()).toContain('fight--settled');
    await hit(wrapper, WRONG, POKE);

    expect(wrapper.classes()).not.toContain('fight--settled');
  });

  it('moves again when the player fights again', async () => {
    const wrapper = mountFight();
    await lose(wrapper);
    await wrapper.setProps({ isShown: false });
    await wrapper.setProps({ isShown: true });
    expect(wrapper.classes()).toContain('fight--settled');

    await press(wrapper, '.fight-again');

    expect(wrapper.classes()).not.toContain('fight--settled');
  });

  it('has the boss look at the right answer in the same way', async () => {
    const wrapper = mountFight();

    await wrapper.findAll('.fight-option')[RIGHT]!.trigger('pointerenter');

    expect(wrapper.get('[role="img"]').attributes('style')).toBe('--look-x: 9px; --look-y: -1px;');
  });

  it('has the boss look at the answer with the focus', async () => {
    const wrapper = mountFight();

    await wrapper.findAll('.fight-option__radio')[3]!.trigger('focus');

    expect(wrapper.get('[role="img"]').attributes('style')).toBe('--look-x: 9px; --look-y: 9px;');
  });

  it('has the boss look at the answer under the pointer, then at the picked one', async () => {
    const wrapper = mountFight();
    const options = wrapper.findAll('.fight-option');
    const eyes = () => wrapper.get('[role="img"]').attributes('style');
    await wrapper.findAll('.fight-option__radio')[0]!.setValue();
    expect(eyes()).toBe('--look-x: 9px; --look-y: -6px;');

    await options[3]!.trigger('pointerenter');
    expect(eyes()).toBe('--look-x: 9px; --look-y: 9px;');
    await options[3]!.trigger('pointerleave');

    expect(eyes()).toBe('--look-x: 9px; --look-y: -6px;');
  });

  it('ends a fight that is won with what the player leaves with', async () => {
    const wrapper = mountFight();

    await win(wrapper);

    expect(textAt(wrapper, 'h1')).toBe('Gone.');
    expect(textAt(wrapper, 's')).toBe('“Low means smarter.”');
    expect(textAt(wrapper, '.fight-end__leaving')).toBe('Low means steadier.');
    expect(textAt(wrapper, '.panel-button')).toBe('See the sources');
    expect(wrapper.emitted('finished')).toEqual([[]]);
  });

  it('ends a fight that is lost with another try first', async () => {
    const wrapper = mountFight();

    await lose(wrapper);

    expect(textAt(wrapper, 'h1')).toBe('It got you.');
    expect(textAt(wrapper, '.fight-end__line')).toBe('It had 6 left.');
    expect(wrapper.find('s').exists()).toBe(false);
    expect(textAt(wrapper, '.panel-button')).toBe('Fight it again');
    expect(textAt(wrapper, '.fight-leave')).toBe('Go on to the sources');
    expect(wrapper.emitted('finished')).toEqual([[]]);
  });

  // QUIZ-1430.
  it('lists the rounds at the end, and says how sure the player was', async () => {
    const wrapper = mountFight();
    await playRound(wrapper, WRONG, 2);
    await playRound(wrapper, RIGHT, POKE);
    await playRound(wrapper, WRONG, ALL_IN);

    expect(textsAt(wrapper, '[aria-label="Your rounds"] li')).toEqual(['Round 1Hit Wrong', 'Round 2Poke Right', 'Round 3All in Wrong']);
    expect(textAt(wrapper, '.fight-end__sure')).toBe('You went all in once, and you were wrong.');
    expect(textAt(wrapper, '[role="status"]')).toBe('The belief has 5 left. You went all in once, and you were wrong.');
  });

  it('says at the end of a win that the belief is gone', async () => {
    const wrapper = mountFight();

    await win(wrapper);

    expect(textAt(wrapper, '[role="status"]')).toBe('The belief is gone. You went all in twice, and you were right every time.');
  });

  it('starts again with everything full', async () => {
    const wrapper = mountFight();
    await lose(wrapper);

    await press(wrapper, '.fight-again');

    expect(textAt(wrapper, '.fight__round')).toBe('Round 1 of 3');
    expect(textsAt(wrapper, '.fight-life__words')).toEqual(['The belief6 of 6', 'You5 of 5']);
    expect(wrapper.findAll<HTMLInputElement>('.fight-option__radio').map(radio => radio.element.checked)).toEqual([false, false, false, false]);
  });

  it.each([
    ['.fight-back', 'back'],
    ['.fight-skip', 'leave'],
  ])('leads out of the fight with %s', async (control, event) => {
    const wrapper = mountFight();

    await press(wrapper, control);

    expect(wrapper.emitted(event)).toEqual([[]]);
  });

  it.each([
    ['won', win],
    ['lost', lose],
  ])('leads to the sources after a fight that was %s', async (_name, play) => {
    const wrapper = mountFight();
    await play(wrapper);

    await press(wrapper, '.fight-leave');

    expect(wrapper.emitted('leave')).toEqual([[]]);
  });

  it('names the end on the button of the last result', async () => {
    const wrapper = mountFight();
    await playRound(wrapper, WRONG, ALL_IN);

    await hit(wrapper, WRONG, ALL_IN);

    expect(textAt(wrapper, '.fight-next')).toBe('See how it ended');
  });

  it('shows the top of the page after a hit, and does not scroll to the focus', async () => {
    const wrapper = mountFight();
    const focus = vi.spyOn(HTMLElement.prototype, 'focus');
    document.documentElement.scrollTop = 500;

    await hit(wrapper, WRONG, ALL_IN);
    await flushPromises();

    expect(document.documentElement.scrollTop).toBe(0);
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
  });

  it('moves the focus to what each move leads to', async () => {
    const wrapper = mountFight();

    await hit(wrapper, WRONG, ALL_IN);
    expect(await focusedText()).toBe('Next round');
    await press(wrapper, '.fight-next');
    expect(await focusedText()).toBe('Question 2?');
    await playRound(wrapper, WRONG, ALL_IN);
    expect(await focusedText()).toBe('It got you.');
    await press(wrapper, '.fight-again');

    expect(await focusedText()).toBe('Question 1?');
  });
});
