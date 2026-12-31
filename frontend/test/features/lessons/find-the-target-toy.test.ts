import { afterEach, describe, it, expect, vi } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import FindTheTargetToy from '../../../src/features/lessons/play/toys/FindTheTargetToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { press, textAt } from '../../support/lesson-wrapper';
import absentValues from '../../../src/absent.json';

const { absent } = absentValues;

const LESSON: PlayedLessonView = {
  id: 'when-judges-agree-with-each-other',
  area: 'llm_evaluation',
  title: 'When a grader repeats itself',
  claimIds: ['llm_evaluation-81'],
  bet: { saidIn: 'Said about an AI grader', belief: 'It must be right.' },
  play: { toy: 'find-the-target', study: 'It was right 51% of the time.', claimId: 'llm_evaluation-81', note: 'These ten grades are made up.' },
  decide: {
    who: 'Mia',
    ask: 'Can I stop checking?',
    job: { title: 'Ten replies', unit: 'graded right', before: { label: 'Before', good: 5 }, after: { label: 'After', good: 9 } },
    options: [{ text: 'Yes.', reply: 'It broke.' }, { text: 'Check 20.', reply: 'It ran.', right: true }, { text: 'Run it again.', reply: 'The same.' }],
    walkedIn: 'It is right.',
    leaving: 'It is steady.',
  },
  headings: { idea: 'Idea', show: 'Show', apply: 'Apply', close: 'Close' },
  idea: 'An idea.',
  show: { graphic: { kind: 'table', columns: [], rows: [] }, alt: 'A table.', illustrative: false },
  findings: [],
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  claims: [],
  questionCount: 4,
  nextLesson: absent,
  branchId: 'evaluating-llm-output',
  branchLabel: 'Evaluating LLM Output',
  trackId: 'ai-assisted-developer',
};

enableAutoUnmount(afterEach);
afterEach(() => {
  vi.restoreAllMocks();
});

type Toy = ReturnType<typeof mountToy>;

const mountToy = () => mount(FindTheTargetToy, { props: { lesson: LESSON }, attachTo: document.body });

const fired = async () => {
  const toy = mountToy();
  await press(toy, '.target__fire');
  return toy;
};

/**
A click with a pointer on the middle of the group, at (540, 238). The drawing is half as large
as its units, and stands at (20, 100).
*/
const clickGroup = async (toy: Toy) => {
  const field = toy.get('.target__field').element;
  const halfSize = new DOMRect(20, 100, 380, 450);
  vi.spyOn(field, 'getBoundingClientRect').mockReturnValue(halfSize);
  const click = new MouseEvent('click', { clientX: 290, clientY: 219, detail: 1, bubbles: true });
  field.dispatchEvent(click);
  await flushPromises();
};

const markerAt = (toy: Toy) => {
  const marker = toy.get('.target__marker');
  const { cx, cy } = marker.attributes();
  return { cx, cy };
};

const isShowDisabled = (toy: Toy) => {
  const show = toy.get<HTMLButtonElement>('.target__show');
  return show.element.disabled;
};

const drawingLabel = (toy: Toy) => {
  const drawing = toy.get('.target__drawing');
  const label = drawing.attributes('aria-label');
  return label;
};

describe('before the end', () => {
  it('starts with an empty field', () => {
    const toy = mountToy();

    expect(textAt(toy, 'h1')).toBe('Ten grades for one answer.');
    expect(drawingLabel(toy)).toBe('An empty field, before the first grade.');
    expect(toy.findAll('svg circle')).toHaveLength(0);
  });

  it('draws the marker and the ten grades, and nothing of the target', async () => {
    const toy = await fired();

    expect(textAt(toy, 'h1')).toBe('Where\'s the bullseye?');
    expect(toy.findAll('.target__shot')).toHaveLength(10);
    expect(toy.findAll('svg circle')).toHaveLength(11);
    expect(toy.findAll('svg path, svg text')).toHaveLength(0);
  });

  it('says where the group is, and not where the center is', async () => {
    const toy = await fired();

    expect(drawingLabel(toy)).toBe('Ten grades sit in one tight group near the top right edge.');
    expect(toy.get('.target__handle').attributes('aria-label')).toBe('Your bullseye. The arrow keys move it.');
    expect(textAt(toy, '[role="status"]')).toBe('Your bullseye is 8 steps left and 20 steps down from the group.');
  });
});

describe('the marker', () => {
  it('takes the focus when the grades land', async () => {
    await fired();

    expect(focused()).toBe('target__handle');
  });

  it('moves with the arrow keys, and says where it is', async () => {
    const toy = await fired();

    await toy.get('.target__handle').trigger('keydown', { key: 'ArrowUp' });

    expect(markerAt(toy)).toEqual({ cx: '380', cy: '620' });
    expect(textAt(toy, '[role="status"]')).toBe('Your bullseye is 8 steps left and 19 steps down from the group.');
    expect(isShowDisabled(toy)).toBe(false);
  });

  it('takes the focus back when the player clicks on the field', async () => {
    const toy = await fired();
    toy.get<HTMLElement>('.target__handle').element.blur();

    await clickGroup(toy);

    expect(focused()).toBe('target__handle');
  });

  it.each(['altKey', 'ctrlKey', 'metaKey'])('leaves an arrow with %s to the browser', async modifier => {
    const toy = await fired();

    await toy.get('.target__handle').trigger('keydown', { key: 'ArrowLeft', [modifier]: true });

    expect(markerAt(toy)).toEqual({ cx: '380', cy: '640' });
    expect(isShowDisabled(toy)).toBe(true);
  });

  it('does not count another key as a guess', async () => {
    const toy = await fired();

    await toy.get('.target__handle').trigger('keydown', { key: 'Tab' });

    expect(isShowDisabled(toy)).toBe(true);
  });

  it('goes where the player clicks', async () => {
    const toy = await fired();

    await clickGroup(toy);

    expect(markerAt(toy)).toEqual({ cx: '540', cy: '238' });
    expect(isShowDisabled(toy)).toBe(false);
  });

  it('stays where it is when Enter picks its place', async () => {
    const toy = await fired();

    // A key press on a button is a click with no pointer.
    await press(toy, '.target__handle');

    expect(markerAt(toy)).toEqual({ cx: '380', cy: '640' });
    expect(isShowDisabled(toy)).toBe(false);
  });
});

describe('the end', () => {
  it('shows the verdict, the study and the way on', async () => {
    const toy = await fired();
    await clickGroup(toy);

    await press(toy, '.target__show');

    expect(textAt(toy, 'h1')).toBe('Ten times wrong.');
    expect(textAt(toy, '.target__verdict')).toBe('You put the bullseye on the group. Matching grades show you a habit. They don\'t show you the target.');
    expect(textAt(toy, '.target__study')).toBe('It was right 51% of the time.');
    expect(textAt(toy, '.target__note')).toBe('These ten grades are made up.');
    expect(textAt(toy, '.target__next')).toBe('Use it on a real job');
    expect(focused()).toBe('target__headline');
  });

  it('says where the guess and the right grade are', async () => {
    const toy = await fired();
    await press(toy, '.target__handle');

    await press(toy, '.target__show');

    expect(drawingLabel(toy)).toBe('A target. Ten grades sit in one tight group near the top right edge. You put the bullseye away from the group. The right grade was in the middle.');
    expect(textAt(toy, '[role="status"]')).toBe('You put the bullseye away from the group. The right grade was in the middle.');
    expect(textAt(toy, '.target__labels--words .target__center-label')).toBe('The right grade');
  });

  it('keeps the marker where the player put it', async () => {
    const toy = await fired();
    await press(toy, '.target__handle');
    await press(toy, '.target__show');

    await clickGroup(toy);

    expect(markerAt(toy)).toEqual({ cx: '380', cy: '640' });
  });

  it('comes at once with Show me the answer, with the marker on the group', async () => {
    const toy = mountToy();

    await press(toy, '.target__skip');

    expect(textAt(toy, 'h1')).toBe('Ten times wrong.');
    expect(markerAt(toy)).toEqual({ cx: '540', cy: '238' });
    expect(toy.find('.target__skip').exists()).toBe(false);
  });

  it('leads to the next screen', async () => {
    const toy = mountToy();
    await press(toy, '.target__skip');

    await press(toy, '.target__next');

    expect(toy.emitted('next')).toHaveLength(1);
  });
});
