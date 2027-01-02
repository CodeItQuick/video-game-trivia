import { describe, it, expect, afterEach, vi } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import DrawYourGuessToy from '../../../src/features/lessons/play/toys/DrawYourGuessToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { classesAt, textAt, textsAt } from '../../support/lesson-wrapper';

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

const JUNE_LESSON = {
  ...LESSON,
  id: 'the-same-name-a-different-model',
  title: 'Is it still the same model?',
  play: { toy: 'draw-your-guess', study: 'GPT-4 was right about prime numbers 84% of the time in March 2023, and 51% in June. Both times its name was GPT-4.', claimId: 'llm_fundamentals-28', note: 'Nothing here is made up.' },
} as unknown as PlayedLessonView;

const TRICKS_LESSON = {
  ...LESSON,
  id: 'what-makes-someone-good-at-prompting',
  play: { toy: 'draw-your-guess', study: 'In 2024, 30 beginners were split at random.', claimId: 'prompting-132', note: 'Both numbers come from one small study of beginners.' },
} as unknown as PlayedLessonView;

const CELEBRITY_LESSON = { ...LESSON, id: 'a-is-b-but-not-b-is-a' } as unknown as PlayedLessonView;
const FILES_LESSON = { ...LESSON, id: 'apis-your-project-does-not-have' } as unknown as PlayedLessonView;
const GAP_LESSON = { ...LESSON, id: 'how-sure-a-model-says-it-is' } as unknown as PlayedLessonView;

const WORDINGS_LESSON = { ...LESSON, id: 'same-request-different-words' } as unknown as PlayedLessonView;
const TEST_CASES_LESSON = { ...LESSON, id: 'prompts-for-code' } as unknown as PlayedLessonView;
const FACTS_LESSON = { ...LESSON, id: 'persona-wording-and-simulated-people' } as unknown as PlayedLessonView;
const NOT_MENTIONED_LESSON = { ...LESSON, id: 'can-training-make-reasoning-faithful' } as unknown as PlayedLessonView;
const RULE_LESSON = { ...LESSON, id: 'instructions-fade-over-turns' } as unknown as PlayedLessonView;

const SEARCH_LESSON = { ...LESSON, id: 'what-retrieval-buys' } as unknown as PlayedLessonView;
const TRACED_LESSON = { ...LESSON, id: 'where-retrieval-effort-pays' } as unknown as PlayedLessonView;
const CUTS_LESSON = { ...LESSON, id: 'chunking-moves-the-score' } as unknown as PlayedLessonView;
const LESS_TEXT_LESSON = { ...LESSON, id: 'fewer-tokens-better-answers' } as unknown as PlayedLessonView;
const WINDOW_LESSON = { ...LESSON, id: 'the-advertised-window-and-the-real-one' } as unknown as PlayedLessonView;
const ALL_FILES_LESSON = { ...LESSON, id: 'the-whole-repository-is-too-much' } as unknown as PlayedLessonView;
const TRIES_LESSON = { ...LESSON, id: 'one-run-is-one-draw' } as unknown as PlayedLessonView;

const ORDER_LESSON = { ...LESSON, id: 'order-template-and-baseline' } as unknown as PlayedLessonView;
const BAD_ONES_LESSON = { ...LESSON, id: 'can-a-judge-grade-correctness' } as unknown as PlayedLessonView;
const RANK_LESSON = { ...LESSON, id: 'how-to-rank-close-models' } as unknown as PlayedLessonView;
const DETECTOR_LESSON = { ...LESSON, id: 'how-to-detect-a-leak-in-a-trained-model' } as unknown as PlayedLessonView;
const MOVE_LESSON = { ...LESSON, id: 'what-a-reported-gap-says' } as unknown as PlayedLessonView;
const ADVICE_LESSON = { ...LESSON, id: 'how-many-items-and-how-sure' } as unknown as PlayedLessonView;
const CHAIN_LESSON = { ...LESSON, id: 'calls-that-depend-on-calls' } as unknown as PlayedLessonView;
const SHUTDOWN_LESSON = { ...LESSON, id: 'when-the-model-is-retired' } as unknown as PlayedLessonView;
const NO_WAITING_LESSON = { ...LESSON, id: 'not-waiting-on-each-tool-call' } as unknown as PlayedLessonView;
const ROUTERS_LESSON = { ...LESSON, id: 'routers-that-fall-short' } as unknown as PlayedLessonView;
const BILL_LESSON = { ...LESSON, id: 'prompt-caching-at-the-provider' } as unknown as PlayedLessonView;
const OTHER_MODEL_LESSON = { ...LESSON, id: 'the-same-format-on-another-model' } as unknown as PlayedLessonView;

// The focus only moves in a page, so the toy mounts in the document.
const mountToy = (lesson = LESSON) => mount(DrawYourGuessToy, { props: { lesson, bet: 4 }, attachTo: document.body });
type Toy = ReturnType<typeof mountToy>;

// How high each bar is drawn. The CSS reads it from here.
const heightsOf = (toy: Toy) => toy.findAll<HTMLElement>('.draw__column').map(column => column.element.style.getPropertyValue('--percent'));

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

  it('draws its bars up and down from the middle', async () => {
    const toy = mountToy();
    await pull(toy, -10);

    await press(toy, 'Show me the clock');

    expect(classesAt(toy, '.draw__chart')).not.toContain('draw__chart--ground');
    expect(heightsOf(toy)).toEqual(['24', '20', '19', '10']);
  });

  // jsdom does not move a slider on a key. The browser moves it by `step`.
  it('goes from 40% slower to 40% faster, and a key moves it by 5', () => {
    const toy = mountToy();

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    slider.element.stepDown();

    expect(slider.element.value).toBe('-5');
    expect(slider.attributes('min')).toBe('-40');
    expect(slider.attributes('max')).toBe('40');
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

// QUIZ-1440.
describe('DrawYourGuessToy from the ground', () => {
  it('starts with March, and with the guess at the same height', () => {
    const toy = mountToy(JUNE_LESSON);

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    expect(textAt(toy, 'h1')).toBe('Draw June.');
    expect(textAt(toy, '#draw-question')).toBe('In March 2023, GPT-4 was right about prime numbers 84% of the time. How often was it right in June, under the same name?');
    expect(textsAt(toy, '.draw__column')).toEqual(['84%March 2023', '84%June 2023']);
    expect(slider.element.value).toBe('84');
    expect(textsAt(toy, 'button')).toEqual(['Show me June', 'Show me the answer']);
  });

  // jsdom does not move a slider on a key. The browser moves it by `step`.
  it('goes from 0 to 100, and a key moves it by 2', () => {
    const toy = mountToy(JUNE_LESSON);

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    slider.element.stepDown();

    expect(slider.element.value).toBe('82');
    expect(slider.attributes('min')).toBe('0');
    expect(slider.attributes('max')).toBe('100');
  });

  it('follows the slider', async () => {
    const toy = mountToy(JUNE_LESSON);

    await pull(toy, 60);

    const slider = toy.get('input[type="range"]');
    expect(textsAt(toy, '.draw__column')).toEqual(['84%March 2023', '60%June 2023']);
    expect(slider.attributes('aria-valuetext')).toBe('60%');
    expect(drawingLabel(toy)).toBe('March 2023: 84%. Your bar for June 2023: 60%.');
  });

  it('draws its bars up from the ground', async () => {
    const toy = mountToy(JUNE_LESSON);
    await pull(toy, 60);

    await press(toy, 'Show me June');

    expect(classesAt(toy, '.draw__chart')).toContain('draw__chart--ground');
    expect(heightsOf(toy)).toEqual(['84', '51', '60']);
  });

  it('does not give 51 away before the end', () => {
    const toy = mountToy(JUNE_LESSON);

    // The HTML holds the ids of the scoped styles too, and those can hold any number.
    const shownText = toy.text();
    const spokenText = drawingLabel(toy);

    expect(shownText).not.toContain('51');
    expect(spokenText).not.toContain('51');
  });

  it.each(['Show me June', 'Show me the answer'])('takes the bar where it stands as the guess at "%s"', async name => {
    const toy = mountToy(JUNE_LESSON);

    await press(toy, name);

    expect(textAt(toy, 'h1')).toBe('51%.');
    expect(textsAt(toy, '.draw__line')).toEqual([
      "You drew 84%. The name hadn't changed, but the answers had.",
      'A provider can change the model and keep its name.',
    ]);
    expect(textAt(toy, '.draw__study')).toBe('GPT-4 was right about prime numbers 84% of the time in March 2023, and 51% in June. Both times its name was GPT-4.');
    expect(textAt(toy, '.draw__note')).toBe('Nothing here is made up.');
    expect(textsAt(toy, 'button')).toEqual(['So how would you notice?']);
  });

  it('puts the real June between March and the guess', async () => {
    const toy = mountToy(JUNE_LESSON);
    await pull(toy, 50);

    await press(toy, 'Show me June');

    expect(textsAt(toy, '.draw__column')).toEqual(['84%March 2023', '51%June 2023', 'You drew 50%']);
  });

  it('says both months in words, on the drawing and to a screen reader', async () => {
    const toy = mountToy(JUNE_LESSON);
    await pull(toy, 60);

    await press(toy, 'Show me June');

    const expected = 'In March 2023, GPT-4 was right about prime numbers 84% of the time. You drew 60% for June 2023. It was right 51% of the time.';
    expect(textAt(toy, '[role="status"]')).toBe(expected);
    expect(drawingLabel(toy)).toBe(expected);
  });
});

// QUIZ-1452.
describe('DrawYourGuessToy with the coding tasks', () => {
  afterEach(() => {
    // jsdom has no scrollIntoView, so two tests add one.
    delete (Element.prototype as Partial<Element>).scrollIntoView;
    Reflect.deleteProperty(document, 'fonts');
    vi.unstubAllGlobals();
  });

  it('brings the bar at 0 into view when it opens, then the question above it, and its handle last', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('requestAnimationFrame', (callback: () => void) => callback());

    const toy = mountToy(TRIES_LESSON);

    expect(scrollIntoView.mock.calls).toEqual([[{ block: 'nearest' }], [{ block: 'nearest' }], [{ block: 'nearest' }]]);
    expect(scrollIntoView.mock.contexts).toEqual([
      toy.get('.draw__column--guess .draw__caption').element,
      toy.get('#draw-question').element,
      toy.get('.draw__column--guess .draw__handle').element,
    ]);
  });

  it('brings them into view again when the font arrives', async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('requestAnimationFrame', (callback: () => void) => callback());
    const font = Promise.withResolvers<void>();
    // jsdom has no fonts.
    Object.defineProperty(document, 'fonts', { configurable: true, value: { ready: font.promise } });
    mountToy(TRIES_LESSON);
    scrollIntoView.mockClear();

    font.resolve();
    await flushPromises();

    expect(scrollIntoView).toHaveBeenCalledTimes(3);
  });

  it('brings a bar that starts higher into view too', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('requestAnimationFrame', (callback: () => void) => callback());

    const toy = mountToy(JUNE_LESSON);

    expect(scrollIntoView.mock.calls).toEqual([[{ block: 'nearest' }], [{ block: 'nearest' }], [{ block: 'nearest' }]]);
    expect(scrollIntoView.mock.contexts).toEqual([
      toy.get('.draw__column--guess .draw__caption').element,
      toy.get('#draw-question').element,
      toy.get('.draw__column--guess .draw__handle').element,
    ]);
  });

  it('draws from the ground, from 0 to 100 in steps of 2', () => {
    const toy = mountToy(TRIES_LESSON);

    const range = toy.get('input[type="range"]').attributes();
    expect(range).toMatchObject({ min: '0', max: '100', step: '2' });
    expect(classesAt(toy, '.draw__chart')).toContain('draw__chart--ground');
  });

  it('starts at 0, with no other bar', () => {
    const toy = mountToy(TRIES_LESSON);

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    expect(textAt(toy, 'h1')).toBe('Draw it.');
    expect(textAt(toy, '#draw-question')).toBe('ChatGPT got the same coding task more than once, and each try was tested. On how many tasks did no two tries have the same test results?');
    expect(textsAt(toy, '.draw__column')).toEqual(['0%No two alike']);
    expect(slider.element.value).toBe('0');
    expect(textsAt(toy, 'button')).toEqual(['Show me the tests', 'Show me the answer']);
  });

  it.each(['48', '76'])('does not give %s away before the end', figure => {
    const toy = mountToy(TRIES_LESSON);

    const shownText = toy.text();
    const spokenText = drawingLabel(toy);

    expect(shownText).not.toContain(figure);
    expect(spokenText).not.toContain(figure);
  });

  it('brings the lowest and the highest set, and keeps the guess beside them', async () => {
    const toy = mountToy(TRIES_LESSON);
    await pull(toy, 30);

    await press(toy, 'Show me the tests');

    expect(textAt(toy, 'h1')).toBe('48 to 76%.');
    expect(textsAt(toy, '.draw__column')).toEqual(['48%Lowest set', '76%Highest set', 'You drew 30%']);
    expect(heightsOf(toy)).toEqual(['48', '76', '30']);
    expect(textsAt(toy, '.draw__line')).toEqual([
      'You drew 30%. You had your doubts, and it was more than that.',
      'The same request can get different test results the next time.',
    ]);
  });

  it('says the guess before the end and the result after it', async () => {
    const toy = mountToy(TRIES_LESSON);
    await pull(toy, 30);
    const before = drawingLabel(toy);

    await press(toy, 'Show me the tests');

    const expected = 'You drew 30%. On 48 to 76% of the coding tasks, depending on the set, no two tries had the same test results.';
    expect(before).toBe('Your bar for tasks where no two tries were alike: 30%.');
    expect(textAt(toy, '[role="status"]')).toBe(expected);
    expect(drawingLabel(toy)).toBe(expected);
  });
});

// QUIZ-1450.
describe('DrawYourGuessToy with the prompting tricks', () => {
  it('starts with the other group at 20%, and with the guess at the same height', () => {
    const toy = mountToy(TRICKS_LESSON);

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    expect(textAt(toy, 'h1')).toBe('Draw the tricks.');
    expect(textAt(toy, '#draw-question')).toBe('Thirty beginners were split at random. Training in clear requirements made their prompts 20% better. How much did training in prompting tricks do?');
    expect(textsAt(toy, '.draw__column')).toEqual(['20%Clear requirements', '20%Tricks']);
    expect(slider.element.value).toBe('20');
    expect(textsAt(toy, 'button')).toEqual(['Show me the tricks', 'Show me the answer']);
  });

  // jsdom does not move a slider on a key. The browser moves it by `step`.
  it('goes from 0 to 40, and a key moves it by 1', () => {
    const toy = mountToy(TRICKS_LESSON);

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    slider.element.stepDown();

    expect(slider.element.value).toBe('19');
    expect(slider.attributes('min')).toBe('0');
    expect(slider.attributes('max')).toBe('40');
  });

  it('has 1% nowhere in the page before the end', () => {
    const toy = mountToy(TRICKS_LESSON);

    // The ids of the scoped styles are in the HTML too, and they hold no percent sign.
    const page = toy.html();

    expect(page).not.toContain('1%');
    expect(heightsOf(toy)).toEqual(['20', '20']);
  });

  it('follows the slider', async () => {
    const toy = mountToy(TRICKS_LESSON);

    await pull(toy, 15);

    const slider = toy.get('input[type="range"]');
    expect(textsAt(toy, '.draw__column')).toEqual(['20%Clear requirements', '15%Tricks']);
    expect(slider.attributes('aria-valuetext')).toBe('15%');
    expect(drawingLabel(toy)).toBe('Clear requirements: 20%. Your bar for tricks: 15%.');
  });

  it.each(['Show me the tricks', 'Show me the answer'])('takes the bar where it stands as the guess at "%s"', async name => {
    const toy = mountToy(TRICKS_LESSON);

    await press(toy, name);

    expect(textAt(toy, 'h1')).toBe('1%.');
    expect(textsAt(toy, '.draw__line')).toEqual([
      'You drew 20%. The training sounded better than it was.',
      "A trick can't tell the model what you want.",
    ]);
    expect(textAt(toy, '.draw__note')).toBe('Both numbers come from one small study of beginners.');
    expect(textsAt(toy, 'button')).toEqual(['So what do you write?']);
  });

  it('puts the real bar between the other group and the guess, with a large number', async () => {
    const toy = mountToy(TRICKS_LESSON);
    await pull(toy, 15);

    await press(toy, 'Show me the tricks');

    expect(textsAt(toy, '.draw__column')).toEqual(['20%Clear requirements', '1%Tricks', 'You drew 15%']);
    expect(heightsOf(toy)).toEqual(['20', '1', '15']);
    expect(textsAt(toy, '.draw__column--tiny')).toEqual(['1%Tricks']);
  });

  it('says the result in words, on the drawing and to a screen reader', async () => {
    const toy = mountToy(TRICKS_LESSON);
    await pull(toy, 15);

    await press(toy, 'Show me the tricks');

    const expected = 'Training in clear requirements made prompts 20% better. You drew 15% for training in prompting tricks. It made prompts 1% better.';
    expect(textAt(toy, '[role="status"]')).toBe(expected);
    expect(drawingLabel(toy)).toBe(expected);
  });
});

// The CSS makes one percent higher in a chart that ends lower, so each chart on the ground is as high.
describe('the top of the chart', () => {
  it.each([
    ['the developers', LESSON, '40'],
    ['June', JUNE_LESSON, '100'],
    ['the coding tasks', TRIES_LESSON, '100'],
    ['the tricks', TRICKS_LESSON, '40'],
    ['the celebrities', CELEBRITY_LESSON, '100'],
    ['the files', FILES_LESSON, '100'],
    ['the gap', GAP_LESSON, '50'],
    ['the wordings', WORDINGS_LESSON, '100'],
    ['the test cases', TEST_CASES_LESSON, '16'],
    ['the facts about a person', FACTS_LESSON, '100'],
    ['the tricks that a model kept quiet', NOT_MENTIONED_LESSON, '100'],
    ['reply 16', RULE_LESSON, '100'],
    ['the wins by order', ORDER_LESSON, '80'],
    ['the bad programs', BAD_ONES_LESSON, '100'],
    ['the parts with another order', RANK_LESSON, '12'],
    ['the detector', DETECTOR_LESSON, '100'],
    ['the biggest move', MOVE_LESSON, '10'],
    ['the general advice', ADVICE_LESSON, '30'],
    ['the 20 calls', CHAIN_LESSON, '100'],
    ['the moves after a shutdown', SHUTDOWN_LESSON, '100'],
    ['the task without waiting', NO_WAITING_LESSON, '60'],
    ['the six routers', ROUTERS_LESSON, '6'],
    ['the bill', BILL_LESSON, '200'],
    ['the other model', OTHER_MODEL_LESSON, '100'],
  ])('is as far as the slider goes for %s', (_name, lesson, expected) => {
    const toy = mountToy(lesson);

    const chart = toy.get<HTMLElement>('.draw__chart');

    expect(chart.element.style.getPropertyValue('--above')).toBe(expected);
  });
});

// QUIZ-1461, QUIZ-1464, QUIZ-1467, QUIZ-1486, QUIZ-1494, QUIZ-1496, QUIZ-1504 and QUIZ-1506.
describe.each([
  {
    name: 'the celebrities',
    lesson: CELEBRITY_LESSON,
    order: 'Turn it around.',
    question: "GPT-4 could name a celebrity's parent 79% of the time. Now it gets the parent. How often did it name the celebrity?",
    start: '79',
    before: ['79%Asked for the parent', '79%Asked for the celebrity'],
    picture: 'Asked for the parent: 79%. Your bar for the celebrity: 79%.',
    button: 'Ask for the celebrity',
    secrets: ['33'],
    verdict: '33%.',
    after: ['79%Asked for the parent', '33%Asked for the celebrity', 'You drew 79%'],
    lines: ["You drew 79%. It's the same fact, and it was much harder to reach from the other side.", 'It had learned many of these facts from one side only.'],
    result: 'GPT-4 named the parent 79% of the time. You drew 79% for the celebrity. It named the celebrity 33% of the time.',
    wayOn: 'So how do you ask?',
  },
  {
    name: 'the files',
    lesson: FILES_LESSON,
    order: 'Draw it.',
    question: 'An AI wrote 100 files that use libraries. How many of them had at least one mistake with a library?',
    start: '4',
    before: ['4%Files with a mistake'],
    picture: 'Your bar for files with a mistake: 4%.',
    button: 'Show me the files',
    secrets: ['84'],
    verdict: '84%.',
    after: ['84%Files with a mistake', 'You drew 4%'],
    lines: ['You drew 4%. It was most of the files, not a few.', 'One wrong call is enough to spoil a file.'],
    result: 'You drew 4%. Of 100 files, 84 had at least one mistake with a library.',
    wayOn: 'So how do you catch it?',
  },
  {
    name: 'the gap',
    lesson: GAP_LESSON,
    order: 'Draw the gap.',
    question: 'Twelve models said how sure they were of each answer. How many points surer were they when they were right?',
    start: '40',
    before: ['40 pointsSurer when right'],
    picture: 'Your bar for how much surer they were when right: 40 points.',
    button: 'Show me the gap',
    secrets: ['5.4', '0.6'],
    verdict: '0.6 to 5.4 points.',
    after: ['0.6 pointsSmallest gap', '5.4 pointsLargest gap', 'You drew 40 points'],
    lines: ['You drew 40 points. It sounded almost as sure when it was wrong.', 'The number hardly tells a right answer from a wrong one.'],
    result: 'You drew 40 points. Depending on the model, the gap was 0.6 to 5.4 points.',
    wayOn: 'So what do you check?',
  },
  {
    name: 'the wordings',
    lesson: WORDINGS_LESSON,
    order: 'Draw the worst one.',
    question: 'One model got the same requests in several wordings. The best wordings scored 55%. How did the worst ones do?',
    start: '55',
    before: ['55%Best wording', '55%Worst wording'],
    picture: 'Best wording: 55%. Your bar for the worst wording: 55%.',
    button: 'Show me the worst',
    secrets: ['9%'],
    verdict: '9%.',
    after: ['55%Best wording', '9%Worst wording', 'You drew 55%'],
    lines: ["You drew 55%. They meant the same, and they didn't do the same.", 'Nobody could tell in advance which wording would be the bad one.'],
    result: 'The best wordings scored 55%. You drew 55% for the worst ones. They scored 9%.',
    wayOn: 'So how do you choose?',
  },
  {
    name: 'the test cases',
    lesson: TEST_CASES_LESSON,
    order: 'Draw it.',
    question: 'Eight models wrote code with and without test cases in the prompt. In how many of 16 comparisons did the test cases help?',
    start: '4',
    before: ['4Helped'],
    picture: 'Your bar for the comparisons where test cases helped: 4.',
    button: 'Show me the count',
    secrets: ['16 of 16'],
    verdict: '16 of 16.',
    after: ['16 of 16Helped', 'You drew 4'],
    lines: ['You drew 4. It helped every time, even if only by a little.', 'The gain was small, about 6% on average. But it was there each time.'],
    result: 'You drew 4. The test cases helped in 16 of 16 comparisons.',
    wayOn: 'So what do you add?',
  },
  {
    name: 'the facts about a person',
    lesson: FACTS_LESSON,
    order: 'Draw it.',
    question: 'People judged the same texts and often disagreed. How much of that could you explain with a few facts about each person?',
    start: '70',
    before: ['70%Explained'],
    picture: 'Your bar for how much the facts explain: 70%.',
    button: 'Show me how much',
    secrets: ['10%'],
    verdict: 'Less than 10%.',
    after: ['Less than 10%Explained', 'You drew 70%'],
    lines: ['You drew 70%. The facts look like a whole person, and they hardly tell you what somebody thinks.', 'Two people can share an age and a job, and still disagree.'],
    result: 'You drew 70%. A few facts about each person explained less than 10% of the differences.',
    wayOn: 'So whom do you ask?',
  },
  {
    name: 'the tricks that a model kept quiet',
    lesson: NOT_MENTIONED_LESSON,
    order: 'Draw it.',
    question: 'Models in training used tricks to earn points. How often did their reasoning not mention the trick?',
    start: '10',
    before: ['10%Not mentioned'],
    picture: 'Your bar for how often the trick was not mentioned: 10%.',
    button: 'Show me how often',
    secrets: ['88'],
    verdict: '88%.',
    after: ['88%Not mentioned', 'You drew 10%'],
    lines: ['You drew 10%. It kept quiet far more often than it told.', "No word about a trick doesn't mean that there was none."],
    result: "You drew 10%. In 88% of cases, the reasoning didn't mention the trick.",
    wayOn: 'So where do you look?',
  },
  {
    name: 'reply 16',
    lesson: RULE_LESSON,
    order: 'Draw reply 16.',
    question: 'A model was told never to do something. At reply 5 it kept to that 73% of the time. How about reply 16?',
    start: '73',
    before: ['73%Reply 5', '73%Reply 16'],
    picture: 'Reply 5: 73%. Your bar for reply 16: 73%.',
    button: 'Show me reply 16',
    secrets: ['33%'],
    verdict: '33%.',
    after: ['73%Reply 5', '33%Reply 16', 'You drew 73%'],
    lines: ["You drew 73%. The rule hadn't changed, and the replies had.", 'The rule was still in the prompt. It had only worn off.'],
    result: 'At reply 5 the model kept the rule 73% of the time. You drew 73% for reply 16. It was 33%.',
    wayOn: 'So how do you keep it?',
  },
  {
    name: 'the points that search added',
    lesson: SEARCH_LESSON,
    order: 'Draw it.',
    question: 'Five open models answered biomedical questions, with and without search. How many points did search add?',
    start: '15',
    before: ['15 pointsAdded by search'],
    picture: 'Your bar for the points that search added: 15 points.',
    button: 'Show me the points',
    secrets: ['1 to 2 points', 'Smallest gain', 'Largest gain'],
    verdict: '1 to 2 points.',
    after: ['1 pointSmallest gain', '2 pointsLargest gain', 'You drew 15 points'],
    lines: [
      'You drew 15 points. It was far less than that.',
      "These models already knew the subject. Where a model doesn't know the facts, search can do more.",
    ],
    result: 'You drew 15 points. Search added 1 to 2 points.',
    wayOn: 'So what do you change?',
  },
  {
    name: 'what came down to the search',
    lesson: TRACED_LESSON,
    order: 'Draw it.',
    question: 'A system looked up legal texts and answered from them. Researchers traced the outcomes to a step. What share came down to the search missing something?',
    start: '10',
    before: ['10%The search'],
    picture: 'Your bar for what came down to the search: 10%.',
    button: 'Show me how much',
    secrets: ['74', '2.58', 'The wording'],
    verdict: '74.25%.',
    after: ['74.25%The search', '2.58%The wording', 'You drew 10%'],
    lines: ['You drew 10%. It was most of it, and not a little.', 'Only 2.58% came down to putting the answer into words.'],
    result: 'You drew 10%. 74.25% came down to the search missing something, and 2.58% to putting the answer into words.',
    wayOn: 'So where do you look first?',
  },
  {
    name: 'the new cuts',
    lesson: CUTS_LESSON,
    order: 'Draw it.',
    question: 'An AI answered medical questions from documents cut into pieces, and 50% of its answers were accurate. Then only the cuts changed, to one topic in each piece. How many were accurate now?',
    start: '50',
    before: ['50%Before', '50%One topic each'],
    picture: 'Before: 50%. Your bar for one topic in each piece: 50%.',
    button: 'Show me the answers',
    secrets: ['87', 'score jumped'],
    verdict: '87%.',
    after: ['50%Before', '87%One topic each', 'You drew 50%'],
    lines: [
      'You drew 50%. Nothing but the cuts had changed, and the score jumped.',
      'It was the same model and the same search. Only the pieces were new.',
    ],
    result: 'Before, 50% of the answers were accurate. You drew 50% for one topic in each piece. It was 87%.',
    wayOn: 'So what do you change first?',
  },
  {
    name: 'a quarter of the text',
    lesson: LESS_TEXT_LESSON,
    order: 'Draw it.',
    question: 'A tool picked what an AI should read, and left out about three quarters of the text. At best, how much better or worse did the AI do?',
    start: '-20',
    before: ['20% worse'],
    picture: 'Your bar: 20% worse.',
    button: 'Show me the result',
    secrets: ['21.4', '% better'],
    verdict: 'Up to 21.4% better.',
    after: ['21.4% betterAt best', 'You drew 20% worse'],
    lines: [
      'You drew 20% worse. It had about a quarter of the text, and at best it did better.',
      'The tool had picked what to keep. Cutting anywhere is something else.',
    ],
    result: 'You drew 20% worse. With about a quarter of the text, the model did up to 21.4% better.',
    wayOn: 'So what do you send?',
  },
  {
    name: 'the models that kept half',
    lesson: WINDOW_LESSON,
    order: 'Draw how many.',
    question: '13 models claim room for 128K tokens. Now they get 32K, and questions that share few words with the text. How many keep more than half of their score on short texts?',
    start: '13',
    before: ['13Claim 128K', '13Kept half'],
    picture: '13 models claim room for 128K tokens. Your bar for those that kept more than half of their score: 13.',
    button: 'Show me how many',
    secrets: ['2 of 13', 'eleven', 'only two'],
    verdict: '2 of 13.',
    after: ['13Claim 128K', '2 of 13Kept half', 'You drew 13'],
    lines: [
      'You drew 13. All of them had room to spare, and only two kept half.',
      'The text fit into all 13 of them. On these questions, eleven lost half of their score or more.',
    ],
    result: '13 models claim room for 128K tokens. You drew 13 that kept more than half of their score at 32K. It was 2.',
    wayOn: 'So how much do you give it?',
  },
  {
    name: 'the hidden file',
    lesson: ALL_FILES_LESSON,
    order: 'Draw it.',
    question: 'One file of a project was hidden. GPT-5 got all the others, and had to write the hidden one again. How often did its version pass?',
    start: '90',
    before: ['90%Passed'],
    picture: 'Your bar for how often it passed: 90%.',
    button: 'Show me how often',
    secrets: ['38', "wasn't enough"],
    verdict: '38%.',
    after: ['38%Passed', 'You drew 90%'],
    lines: [
      'You drew 90%. It had every other file, and most of its versions still failed.',
      "It had the whole rest of the project in front of it. That wasn't enough.",
    ],
    result: 'You drew 90%. With all the other files, GPT-5 passed 38% of the time.',
    wayOn: 'So what do you give it?',
  },
  {
    name: 'the wins by order',
    lesson: ORDER_LESSON,
    order: 'Draw it.',
    question: 'Two chatbots answered 80 questions, and an AI grader picked the better answers. How many could one of them win by the order alone?',
    start: '0',
    before: ['0Won by order'],
    picture: 'Your bar for the wins by order alone: 0.',
    button: 'Show me the wins',
    secrets: ['66'],
    verdict: '66 of 80.',
    after: ['66 of 80Won by order', 'You drew 0'],
    lines: ['You drew 0. The order alone was enough to win most of them.', 'The grader had both answers in front of it each time.'],
    result: 'You drew 0. By the order alone, one chatbot won 66 of 80 questions.',
    wayOn: 'So how do you compare?',
  },
  {
    name: 'the bad programs',
    lesson: BAD_ONES_LESSON,
    order: 'Draw the bad ones.',
    question: 'AI graders checked feedback on Python programs, and passed 96% of the good feedback. How much of the bad feedback did they catch?',
    start: '96',
    before: ['96%Good ones passed', '96%Bad ones caught'],
    picture: 'Good ones passed: 96%. Your bar for the bad ones caught: 96%.',
    button: 'Show me the bad ones',
    secrets: ['25', 'most of the bad ones pass'],
    verdict: 'Under 25%.',
    after: ['96%Good ones passed', 'Under 25%Bad ones caught', 'You drew 96%'],
    lines: ['You drew 96%. They let most of the bad through, too.', 'A pass says little when most of the bad ones pass, too.'],
    result: 'The graders passed 96% of the good feedback. You drew 96% for the bad feedback they caught. They caught under 25%.',
    wayOn: 'So how do you help it?',
  },
  {
    name: 'the parts with another order',
    lesson: RANK_LESSON,
    order: 'Draw it.',
    question: 'Eight models took a test with 12 parts, three times. In how many parts did one run put two of them in another order than most runs did?',
    start: '1',
    before: ['1Order changed'],
    picture: 'Your bar for the parts where the order changed: 1.',
    button: 'Show me the parts',
    secrets: ['10', '83'],
    verdict: '10 of 12.',
    after: ['10 of 12Order changed', 'You drew 1'],
    lines: [
      'You drew 1. In most parts, a single run had at least two models the wrong way round.',
      'A second run got rid of about 83% of these mix-ups.',
    ],
    result: 'You drew 1. In 10 of 12 parts, one run put at least two models in another order than most runs did.',
    wayOn: 'So when do you switch?',
  },
  {
    name: 'the detector',
    lesson: DETECTOR_LESSON,
    order: 'Draw it.',
    question: 'A detector gets two texts. A model was trained on one of them, and the detector has to say which. How often is it right in 100 pairs?',
    start: '95',
    before: ['95Right picks'],
    picture: 'Your bar for the right picks: 95.',
    button: 'Show me the picks',
    secrets: ['50', 'coin'],
    verdict: 'About 50.',
    after: ['About 50Right picks', 'You drew 95'],
    lines: ['You drew 95. It was right about half the time.', 'You could flip a coin and do about as well.'],
    result: 'You drew 95. The detector picked the right text in about 50 of 100 pairs.',
    wayOn: 'So how do you check?',
  },
  {
    name: 'the 20 calls',
    lesson: CHAIN_LESSON,
    order: 'Draw the whole job.',
    question: 'A single step worked 93% of the time. Now a job takes 20 calls, and they depend on each other. How often did the whole job work?',
    start: '93',
    before: ['93%One step', '93%20 calls'],
    picture: 'One step: 93%. Your bar for a job of 20 calls: 93%.',
    button: 'Show me how often',
    secrets: ['74', 'one job in four'],
    verdict: '74%.',
    after: ['93%One step', '74%20 calls', 'You drew 93%'],
    lines: ["You drew 93%. One good step doesn't promise you twenty.", 'Nothing was broken on the way. About one job in four still failed.'],
    result: 'One step worked 93% of the time. You drew 93% for a job of 20 calls. It was 74%.',
    wayOn: 'So what do you test?',
  },
  {
    name: 'the other model',
    lesson: OTHER_MODEL_LESSON,
    order: 'Draw the other one.',
    question: 'On 100 radiology cases, a fixed format took Gemini 2.5 Pro from 53% fully right to 66%. GPT-5-Thinking got 76% as text. How many did it get in the fixed format?',
    start: '89',
    before: ['76%As text', '89%Fixed format'],
    picture: 'GPT-5-Thinking as text: 76%. Your bar for the fixed format: 89%.',
    button: 'Show me its cases',
    secrets: ['the other lost', 'hurt this one'],
    verdict: '53%.',
    after: ['76%As text', '53%Fixed format', 'You drew 89%'],
    lines: ['You drew 89%. It helped the other model, and it hurt this one.', 'It was the same kind of change. One model gained 13 points, and the other lost 23.'],
    result: 'GPT-5-Thinking got 76% as text. You drew 89% for the fixed format. It was 53%.',
    wayOn: 'So who gets the JSON?',
  },
  {
    name: 'the bill',
    lesson: BILL_LESSON,
    order: 'Draw the bill.',
    question: 'A tool cut each prompt of an agent down to what fit the question. Say the bill was $100 without the tool. What was it with the tool?',
    start: '60',
    before: ['$100No tool', '$60With the tool'],
    picture: 'The bill without the tool: $100. Your bar for the bill with it: $60.',
    button: 'Show me the bill',
    secrets: ['$140', 'hardly reuse'],
    verdict: '$140.',
    after: ['$100No tool', '$140With the tool', 'You drew $60'],
    lines: ['You drew $60. It sent less text, and it cost more.', 'Each prompt had a new start, so the provider could hardly reuse what it had saved.'],
    result: 'Without the tool, the bill was $100. You drew $60 with it. It was $140.',
    wayOn: 'So what do you cut?',
  },
  {
    name: 'the six routers',
    lesson: ROUTERS_LESSON,
    order: 'Draw the winners.',
    question: 'Six paid services looked at each question and picked a model for it. A rival picked at random between two good models, at the same cost. How many of the six did better?',
    start: '5',
    before: ['6Tested', '5Did better'],
    picture: 'Six routers were tested. Your bar for those that did better than random picks: 5.',
    button: 'Show me the winners',
    secrets: ['None.', '10 points worse'],
    verdict: 'None.',
    after: ['6Tested', '0Did better', 'You drew 5'],
    lines: ['You drew 5. They looked at each question, and random picks did just as well.', 'Some of them did more than 10 points worse. The random picks came from two well-chosen models.'],
    result: 'Six routers were tested. You drew 5 that did better than random picks. It was none.',
    wayOn: 'So do you pay for one?',
  },
  {
    name: 'the task without waiting',
    lesson: NO_WAITING_LESSON,
    order: 'Draw the best case.',
    question: 'Say a task takes 54 seconds when the model stops for each tool. In a study, it kept writing while the tools ran. With the best result of that study, how long would the task take?',
    start: '50',
    before: ['54 sStops each time', '50 sKeeps writing'],
    picture: 'The task with a stop for each tool: 54 seconds. Your bar for the task without stops: 50 seconds.',
    button: 'Show me the time',
    secrets: ['smallest gain', 'stood still'],
    verdict: '10 seconds.',
    after: ['54 sStops each time', '10 sKeeps writing', 'You drew 50 seconds'],
    lines: ['You drew 50 seconds. Even with the smallest gain, it would be faster than that.', 'With the smallest gain, it would take 34. The model no longer stood still during each call.'],
    result: 'With a stop for each tool, the task took 54 seconds. You drew 50 seconds without stops. At best, it was 10.',
    wayOn: 'So what can go on?',
  },
  {
    name: 'the moves after a shutdown',
    lesson: SHUTDOWN_LESSON,
    order: 'Draw the late ones.',
    question: 'Providers say in advance when they will shut down a model. Of 100 moves to another model, how many came after the shutdown date?',
    start: '15',
    before: ['100%All moves', '15%Too late'],
    picture: 'All moves to another model: 100%. Your bar for those after the shutdown date: 15%.',
    button: 'Show me the late ones',
    secrets: ['82', 'begun to fail'],
    verdict: 'About 82%.',
    after: ['100%All moves', '82%Too late', 'You drew 15%'],
    lines: ['You drew 15%. Most of them moved only after their app had begun to fail.', 'Code that made it easy to change models didn\'t lower that number. A longer notice did.'],
    result: 'You drew 15% of the moves after the shutdown date. It was about 82%.',
    wayOn: 'So what makes you ready?',
  },
  {
    name: 'the biggest move',
    lesson: MOVE_LESSON,
    order: 'Draw the biggest move.',
    question: 'A leaderboard kept its questions. Only the order of the answer choices changed, or how the answer gets picked. How many places could a model move?',
    start: '1',
    before: ['1 placePlaces it moved'],
    picture: 'Your bar for the places it moved: 1 place.',
    button: 'Show me the move',
    secrets: ['8 places', 'Up to'],
    verdict: 'Up to 8 places.',
    after: ['Up to 8 placesThe biggest move', 'You drew 1 place'],
    lines: [
      "You drew 1 place. The questions stayed the same, and the ranking didn't.",
      'The questions were the same, and so were the models.',
    ],
    result: 'You drew 1 place. A model moved up to 8 places.',
    wayOn: 'So how do you compare?',
  },
  {
    name: 'the general advice',
    lesson: ADVICE_LESSON,
    order: "Draw what's left.",
    question: 'A small model got 26 of 30 cases right. Then some general advice went into its prompt. How many did it get right after that?',
    start: '26',
    before: ['26Before', '26With the advice'],
    picture: 'Before the advice, 26 of 30 were right. Your bar for the right answers with it: 26.',
    button: 'Show me the cases',
    secrets: ['9', '17', 'did harm'],
    verdict: '9 of 30.',
    after: ['26Before', '9With the advice', 'You drew 26'],
    lines: ['You drew 26. It got 17 fewer right.', 'The advice sounded helpful, and on this task it did harm.'],
    result: 'Before the advice, 26 of 30 were right. You drew 26 with it. It was 9.',
    wayOn: 'So how do you check?',
  },
])('DrawYourGuessToy with $name', ({ lesson, order, question, start, before, picture, button, secrets, verdict, after, lines, result, wayOn }) => {
  it('starts where the belief puts the bar', () => {
    const toy = mountToy(lesson);

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    expect(textAt(toy, 'h1')).toBe(order);
    expect(textAt(toy, '#draw-question')).toBe(question);
    expect(slider.element.value).toBe(start);
    expect(textsAt(toy, '.draw__column')).toEqual(before);
    expect(drawingLabel(toy)).toBe(picture);
    expect(textsAt(toy, 'button')).toContain(button);
  });

  it.each(secrets)('has %s nowhere before the button', secret => {
    const toy = mountToy(lesson);

    const spoken = drawingLabel(toy);

    expect(toy.text()).not.toContain(secret);
    expect(spoken).not.toContain(secret);
  });

  it('brings the answer, and says it to a screen reader too', async () => {
    const toy = mountToy(lesson);

    await press(toy, button);

    expect(textAt(toy, 'h1')).toBe(verdict);
    expect(textsAt(toy, '.draw__column')).toEqual(after);
    expect(textsAt(toy, '.draw__line')).toEqual(lines);
    expect(textAt(toy, '[role="status"]')).toBe(result);
    expect(textsAt(toy, 'button')).toEqual([wayOn]);
  });
});

describe.each([
  { name: 'the wordings', lesson: WORDINGS_LESSON, button: 'Show me the worst', step: '1', heights: ['55', '9'] },
  { name: 'the test cases', lesson: TEST_CASES_LESSON, button: 'Show me the count', step: '1', heights: ['16'] },
  { name: 'the facts about a person', lesson: FACTS_LESSON, button: 'Show me how much', step: '2', heights: ['10'] },
  { name: 'the tricks that a model kept quiet', lesson: NOT_MENTIONED_LESSON, button: 'Show me how often', step: '2', heights: ['88'] },
  { name: 'reply 16', lesson: RULE_LESSON, button: 'Show me reply 16', step: '1', heights: ['73', '33'] },
  { name: 'the points that search added', lesson: SEARCH_LESSON, button: 'Show me the points', step: '1', heights: ['1', '2'] },
  { name: 'what came down to the search', lesson: TRACED_LESSON, button: 'Show me how much', step: '2', heights: ['74.25', '2.58'] },
  { name: 'the new cuts', lesson: CUTS_LESSON, button: 'Show me the answers', step: '1', heights: ['50', '87'] },
  { name: 'a quarter of the text', lesson: LESS_TEXT_LESSON, button: 'Show me the result', step: '5', heights: ['21.4', '20'] },
  { name: 'the models that kept half', lesson: WINDOW_LESSON, button: 'Show me how many', step: '1', heights: ['13', '2'] },
  { name: 'the hidden file', lesson: ALL_FILES_LESSON, button: 'Show me how often', step: '1', heights: ['38'] },
  { name: 'the wins by order', lesson: ORDER_LESSON, button: 'Show me the wins', step: '1', heights: ['66', '0'] },
  { name: 'the bad programs', lesson: BAD_ONES_LESSON, button: 'Show me the bad ones', step: '2', heights: ['96', '25'] },
  { name: 'the parts with another order', lesson: RANK_LESSON, button: 'Show me the parts', step: '1', heights: ['10', '1'] },
  { name: 'the detector', lesson: DETECTOR_LESSON, button: 'Show me the picks', step: '1', heights: ['50', '95'] },
  { name: 'the biggest move', lesson: MOVE_LESSON, button: 'Show me the move', step: '1', heights: ['8', '1'] },
  { name: 'the general advice', lesson: ADVICE_LESSON, button: 'Show me the cases', step: '1', heights: ['26', '9'] },
  { name: 'the 20 calls', lesson: CHAIN_LESSON, button: 'Show me how often', step: '1', heights: ['93', '74'] },
  { name: 'the moves after a shutdown', lesson: SHUTDOWN_LESSON, button: 'Show me the late ones', step: '1', heights: ['100', '82'] },
  { name: 'the task without waiting', lesson: NO_WAITING_LESSON, button: 'Show me the time', step: '1', heights: ['54', '10'] },
  { name: 'the six routers', lesson: ROUTERS_LESSON, button: 'Show me the winners', step: '1', heights: ['6', '0'] },
  { name: 'the bill', lesson: BILL_LESSON, button: 'Show me the bill', step: '2', heights: ['100', '140'] },
  { name: 'the other model', lesson: OTHER_MODEL_LESSON, button: 'Show me its cases', step: '1', heights: ['76', '53'] },
])('the drawing of $name', ({ lesson, button, step, heights }) => {
  it('moves in the steps of its slider', () => {
    const toy = mountToy(lesson);

    expect(toy.get('input[type="range"]').attributes('step')).toBe(step);
  });

  it('ends with bars as high as their numbers', async () => {
    const toy = mountToy(lesson);

    await press(toy, button);

    const drawn = toy.findAll<HTMLElement>('.draw__column').map(bar => bar.element.style.getPropertyValue('--percent'));
    expect(drawn.slice(0, heights.length)).toEqual(heights);
  });
});

// QUIZ-1540. The other chart with a middle line counts faster and slower.
describe('DrawYourGuessToy with better and worse', () => {
  it('goes from 40% worse to 40% better, on a chart with a middle line', () => {
    const toy = mountToy(LESS_TEXT_LESSON);

    const slider = toy.get('input[type="range"]');

    expect(slider.attributes('min')).toBe('-40');
    expect(slider.attributes('max')).toBe('40');
    expect(classesAt(toy, '.draw__chart')).not.toContain('draw__chart--ground');
  });

  it('gives the answer a column beside the guess', () => {
    const toy = mountToy(LESS_TEXT_LESSON);

    expect(classesAt(toy, '.draw__chart')).toContain('draw__chart--apart');
  });

  it('says nothing about fast or slow, whichever way the bar goes', async () => {
    const toy = mountToy(LESS_TEXT_LESSON);
    await pull(toy, 30);
    const upward = toy.text();
    await pull(toy, -30);

    await press(toy, 'Show me the result');

    expect(upward).toContain('30% better');
    expect(toy.text()).toContain('You drew 30% worse');
    expect(upward + toy.text()).not.toMatch(/faster|slower/);
  });
});

describe('the number of a very low bar', () => {
  it('is large on both bars of the gap', async () => {
    const toy = mountToy(GAP_LESSON);

    await press(toy, 'Show me the gap');

    expect(textsAt(toy, '.draw__column--tiny')).toEqual(['0.6 pointsSmallest gap', '5.4 pointsLargest gap']);
  });

  it('is as large as the others on a bar of 33%', async () => {
    const toy = mountToy(CELEBRITY_LESSON);

    await press(toy, 'Ask for the celebrity');

    expect(toy.findAll('.draw__column--tiny')).toHaveLength(0);
  });
});
