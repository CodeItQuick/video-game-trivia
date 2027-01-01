import { describe, it, expect, afterEach, vi } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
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

const TRIES_LESSON = { ...LESSON, id: 'one-run-is-one-draw' } as unknown as PlayedLessonView;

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
    vi.unstubAllGlobals();
  });

  it('brings the bar at 0 into view when it opens, because a short screen ends above it', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('requestAnimationFrame', (callback: () => void) => callback());

    const toy = mountToy(TRIES_LESSON);

    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ block: 'nearest' });
    expect(scrollIntoView.mock.contexts).toEqual([toy.get('.draw__column--guess .draw__caption').element]);
  });

  it('brings a bar that starts higher into view too', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    vi.stubGlobal('requestAnimationFrame', (callback: () => void) => callback());

    const toy = mountToy(JUNE_LESSON);

    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ block: 'nearest' });
    expect(scrollIntoView.mock.contexts).toEqual([toy.get('.draw__column--guess .draw__caption').element]);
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
  ])('is as far as the slider goes for %s', (_name, lesson, expected) => {
    const toy = mountToy(lesson);

    const chart = toy.get<HTMLElement>('.draw__chart');

    expect(chart.element.style.getPropertyValue('--above')).toBe(expected);
  });
});

// QUIZ-1461, QUIZ-1464 and QUIZ-1467.
describe.each([
  {
    name: 'the celebrities',
    lesson: CELEBRITY_LESSON,
    order: 'Turn it around.',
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
])('DrawYourGuessToy with $name', ({ lesson, order, start, before, picture, button, secrets, verdict, after, lines, result, wayOn }) => {
  it('starts where the belief puts the bar', () => {
    const toy = mountToy(lesson);

    const slider = toy.get<HTMLInputElement>('input[type="range"]');
    expect(textAt(toy, 'h1')).toBe(order);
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
