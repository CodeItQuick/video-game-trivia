import { describe, it, expect, afterEach } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import DrawYourGuessToy from '../../../src/features/lessons/play/toys/DrawYourGuessToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { textAt, textsAt } from '../../support/lesson-wrapper';

enableAutoUnmount(afterEach);

const LESSON = {
  id: 'what-developers-think-they-gained',
  area: 'ai_workflow',
  title: 'Did it save you time?',
  claimIds: ['ai_workflow-06'],
  bet: { saidIn: 'Said at stand-up', belief: 'I can feel it.' },
  play: { toy: 'draw-your-guess', study: 'Sixteen developers did 246 tasks.', claimId: 'ai_workflow-06', note: 'The dashed bar is made up.' },
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  branchId: 'ai-workflow',
  branchLabel: 'AI-Assisted Workflow',
  trackId: 'ai-assisted-developer',
} as unknown as PlayedLessonView;

// The focus only moves in a page, so the toy mounts in the document.
const mountToy = () => mount(DrawYourGuessToy, { props: { lesson: LESSON, bet: 4 }, attachTo: document.body });
type Toy = ReturnType<typeof mountToy>;

const pull = async (toy: Toy, guess: number) => {
  const slider = toy.get('input[type="range"]');
  await slider.setValue(guess);
};
const press = async (toy: Toy, name: string) => {
  const buttons = toy.findAll('button');
  const button = buttons.find(candidate => candidate.text() === name)!;
  await button.trigger('click');
};
const drawingLabel = (toy: Toy) => {
  const drawing = toy.get('[role="img"]');
  const label = drawing.attributes('aria-label');
  return label;
};

// QUIZ-1418.
describe('DrawYourGuessToy', () => {
  it('starts with the order and a bar at no change', () => {
    const toy = mountToy();

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    expect(textAt(toy, 'h1')).toBe('Draw it.');
    expect(textAt(toy, '.draw__value')).toBe('No change');
    expect(slider.element.value).toBe('0');
    expect(textsAt(toy, 'button')).toEqual(['Show me the clock', 'Show me the answer']);
  });

  it.each(['24', '20', '19'])('does not give %s away before the end', figure => {
    const toy = mountToy();

    // The HTML holds the ids of the scoped styles too, and those can hold any number.
    const shownText = toy.text();
    const spokenText = drawingLabel(toy);

    expect(shownText).not.toContain(figure);
    expect(spokenText).not.toContain(figure);
  });

  it.each([
    [15, '15% faster'],
    [0, 'No change'],
    [-10, '10% slower'],
  ])('follows the slider to %i', async (guess, expected) => {
    const toy = mountToy();

    await pull(toy, guess);

    const slider = toy.get('input[type="range"]');
    expect(textAt(toy, '.draw__value')).toBe(expected);
    expect(slider.attributes('aria-valuetext')).toBe(expected);
    expect(drawingLabel(toy)).toBe(`Your bar: ${expected}.`);
  });

  it.each(['Show me the clock', 'Show me the answer'])('ends at "%s" with the bar where it is', async name => {
    const toy = mountToy();
    await pull(toy, 15);

    await press(toy, name);

    expect(textAt(toy, 'h1')).toBe('19% slower.');
    expect(textAt(toy, '.draw__line')).toBe("You drew 15% faster. The developers got it wrong too, even after they'd finished.");
    expect(textAt(toy, '.draw__study')).toBe('Sixteen developers did 246 tasks.');
    expect(textAt(toy, '.draw__note')).toBe('The dashed bar is made up.');
    expect(textsAt(toy, 'button')).toEqual(['So how would you check?']);
    expect(toy.find('input').exists()).toBe(false);
  });

  it('brings the bars of the trial in their order, then the guess', async () => {
    const toy = mountToy();
    await pull(toy, 15);

    await press(toy, 'Show me the clock');

    expect(textsAt(toy, '.draw__column')).toEqual([
      '24% fasterThey expected', '20% fasterThey felt, after', '19% slowerThe stopwatch', 'You drew 15% faster',
    ]);
  });

  it('says the result in words, on the drawing and to a screen reader', async () => {
    const toy = mountToy();
    await pull(toy, -10);

    await press(toy, 'Show me the clock');

    const expected = 'Developers expected to be 24% faster, and afterwards felt 20% faster. You drew 10% slower. The clock said 19% slower.';
    expect(textAt(toy, '[role="status"]')).toBe(expected);
    expect(drawingLabel(toy)).toBe(expected);
  });

  it('moves the focus to the verdict when the pressed button goes away', async () => {
    const toy = mountToy();

    await press(toy, 'Show me the clock');

    const verdict = toy.get('h1');
    expect(document.activeElement).toBe(verdict.element);
  });

  it('leads on after the end', async () => {
    const toy = mountToy();
    await press(toy, 'Show me the clock');

    await press(toy, 'So how would you check?');

    expect(toy.emitted('next')).toHaveLength(1);
  });
});
