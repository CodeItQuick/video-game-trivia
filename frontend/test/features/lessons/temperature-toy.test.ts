import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import TemperatureToy from '../../../src/features/lessons/play/toys/TemperatureToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { classesAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { lastLesson } from '../../fixtures/api.json';

enableAutoUnmount(afterEach);

// A draw of 0.3 is blue at every temperature.
beforeEach(() => {
  vi.spyOn(Math, 'random').mockReturnValue(0.3);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const LESSON: PlayedLessonView = {
  id: 'what-temperature-changes',
  area: 'llm_fundamentals',
  title: 'What temperature changes',
  claimIds: ['llm_fundamentals-06'],
  bet: { saidIn: 'Said at lunch', belief: 'Colder is smarter.' },
  play: { toy: 'temperature', study: 'Nine models did not change.', claimId: 'llm_fundamentals-06', note: 'Only the study is real.' },
  decide: {
    who: 'Sam',
    ask: 'Do I turn it down?',
    job: { title: 'The job', unit: 'jobs ran', before: { label: 'Before', good: 4 }, after: { label: 'After', good: 9 } },
    options: [],
    walkedIn: 'Low is smart.',
    leaving: 'Low is steady.',
  },
  headings: { idea: 'I', show: 'S', apply: 'A', close: 'C' },
  idea: 'An idea.',
  show: { illustrative: true, alt: 'A table.', graphic: { kind: 'table', columns: ['a'], rows: [['b']] } },
  findings: [],
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  claims: [],
  questionCount: 1,
  branchId: 'llm-fundamentals',
  branchLabel: 'How LLMs Work',
  trackId: 'ai-assisted-developer',
  ...lastLesson,
};

const REASONS_LESSON: PlayedLessonView = { ...LESSON, id: 'what-the-reader-believes' };
const APPROVAL_LESSON: PlayedLessonView = { ...LESSON, id: 'where-agreement-comes-from' };
const WINNER_LESSON: PlayedLessonView = { ...LESSON, id: 'what-sensitivity-does-to-a-score' };
const LABELS_LESSON: PlayedLessonView = { ...LESSON, id: 'what-examples-teach' };
const EXTRA_LINE_LESSON: PlayedLessonView = { ...LESSON, id: 'asking-a-modern-model-to-reason' };
const SMALL_MODEL_LESSON: PlayedLessonView = { ...LESSON, id: 'prompting-or-fine-tuning' };
const WRONG_PAGES_LESSON: PlayedLessonView = { ...LESSON, id: 'when-retrieval-makes-it-worse' };
const TENTS_LESSON: PlayedLessonView = { ...LESSON, id: 'the-limit-of-one-vector' };
const PIECES_LESSON: PlayedLessonView = { ...LESSON, id: 'no-best-chunk-size' };
const SENT_PAGES_LESSON: PlayedLessonView = { ...LESSON, id: 'more-passages-then-worse-answers' };
const RULE_PAGE_LESSON: PlayedLessonView = { ...LESSON, id: 'lost-in-the-middle' };
const CODE_PIECES_LESSON: PlayedLessonView = { ...LESSON, id: 'cutting-and-ordering-code-context' };
const PANEL_LESSON: PlayedLessonView = { ...LESSON, id: 'fixes-for-judge-bias' };
const ALL_FINE_LESSON: PlayedLessonView = { ...LESSON, id: 'a-judge-against-human-labels' };
const TRIES_LESSON: PlayedLessonView = { ...LESSON, id: 'what-a-pass-rate-counts' };
const LEAK_LESSON: PlayedLessonView = { ...LESSON, id: 'what-contamination-does-to-a-score' };
const OWN_TEST_LESSON: PlayedLessonView = { ...LESSON, id: 'where-the-items-come-from' };
const TOOLS_LESSON: PlayedLessonView = { ...LESSON, id: 'fewer-tools-in-front-of-the-model' };
const WAIT_LESSON: PlayedLessonView = { ...LESSON, id: 'how-the-wait-feels' };
const EFFORT_LESSON: PlayedLessonView = { ...LESSON, id: 'how-much-reasoning-to-pay-for' };
const REPEATS_LESSON: PlayedLessonView = { ...LESSON, id: 'how-much-traffic-repeats' };
const SHAPE_LESSON: PlayedLessonView = { ...LESSON, id: 'picking-an-output-format' };
const FORMAT_LESSON: PlayedLessonView = { ...LESSON, id: 'the-format-tax' };

type Wrapper = ReturnType<typeof mount>;

const mountToy = (lesson = LESSON) => mount(TemperatureToy, { props: { lesson, bet: 4 }, attachTo: document.body });

const runAt = async (wrapper: Wrapper, temperature: number) => {
  await wrapper.get('input[type="range"]').setValue(temperature);
  await wrapper.get('.toy-run').trigger('click');
};

const clickAt = async (wrapper: Wrapper, selector: string) => {
  await wrapper.get(selector).trigger('click');
  await flushPromises();
};

// QUIZ-1408.
describe('TemperatureToy before the belief breaks', () => {
  it('gives an order and no verdict before the first run', () => {
    const wrapper = mountToy();

    expect(textAt(wrapper, 'h1')).toBe('Go on. Make it smarter.');
    expect(textAt(wrapper, '.toy-sentence')).toBe('The sky is …');
    expect(textAt(wrapper, '.belief-strip__bet')).toBe('You bet: Certain');
    expect(wrapper.text()).not.toContain('False.');
    expect(wrapper.find('table').exists()).toBe(false);
    expect(wrapper.find('.toy-next').exists()).toBe(false);
  });

  it('moves the chances with the slider, before any run', async () => {
    const wrapper = mountToy();
    expect(textsAt(wrapper, '.toy-bar__percent')).toEqual(['6%', '15%', '52%', '13%', '7%', '4%', '2%']);

    await wrapper.get('input[type="range"]').setValue(1.4);

    const label = wrapper.get('[role="img"]').attributes('aria-label');
    expect(label).toBe('The chance of each next word at 1.4: full 10%, clear 17%, blue 31%, grey 15%, dark 12%, falling 9%, soup 7%');
    expect(textAt(wrapper, '.toy-dial__value')).toBe('1.4');
  });

  it('shows the 20 words, the row and the hint after one run', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3).mockReturnValueOnce(0);
    const wrapper = mountToy();

    await clickAt(wrapper, '.toy-run');

    expect(wrapper.findAll('.toy-word')).toHaveLength(20);
    expect(textAt(wrapper, '.toy-sentence')).toBe('The sky is blue');
    expect(textsAt(wrapper, 'tbody th, tbody td')).toEqual(['0.7', '19 of 20', '15 of 20']);
    expect(textAt(wrapper, '.toy-hint')).toBe('Now try a setting far from 0.7.');
    expect(wrapper.text()).not.toContain('False.');
  });

  it('names the last run in the hint, and sorts the rows by temperature', async () => {
    const wrapper = mountToy();
    await runAt(wrapper, 0.7);

    await runAt(wrapper, 0.5);

    expect(textAt(wrapper, '.toy-hint')).toBe('Now try a setting far from 0.5.');
    expect(textsAt(wrapper, 'tbody th')).toEqual(['0.5', '0.7']);
  });
});

describe('TemperatureToy once the belief is broken', () => {
  it.each([0.1, 1.4])('shows the verdict, the study and the way on after 0.7 and %d', async far => {
    const wrapper = mountToy();
    await runAt(wrapper, 0.7);

    await runAt(wrapper, far);

    expect(textAt(wrapper, 'h1')).toBe("You can make it steady. You can't make it smart.");
    expect(textAt(wrapper, '.toy-verdict__word')).toBe('False.');
    expect(textAt(wrapper, '.toy-verdict__study')).toBe('Nine models did not change.');
    expect(textAt(wrapper, '.toy-note')).toBe('Only the study is real.');
    expect(wrapper.find('.toy-hint').exists()).toBe(false);
    expect(wrapper.find('.toy-skip').exists()).toBe(false);
  });

  it('shows the same end after the answer is asked for, and moves the focus to it', async () => {
    const wrapper = mountToy();

    await clickAt(wrapper, '.toy-skip');

    expect(textAt(wrapper, '.toy-verdict__word')).toBe('False.');
    expect(textAt(wrapper, '.toy-verdict__study')).toBe('Nine models did not change.');
    expect(textsAt(wrapper, 'tbody th')).toEqual(['0.1', '0.7', '1.4']);
    expect(textAt(wrapper, '.toy-dial__value')).toBe('1.4');
    expect(focused()).toBe('toy-headline');
  });

  it('stays at the end when the last four runs are close together', async () => {
    const wrapper = mountToy();
    await clickAt(wrapper, '.toy-skip');

    await runAt(wrapper, 0.5);
    await runAt(wrapper, 0.6);
    await runAt(wrapper, 0.7);
    await runAt(wrapper, 0.8);

    expect(textsAt(wrapper, 'tbody th')).toEqual(['0.5', '0.6', '0.7', '0.8']);
    expect(textAt(wrapper, '.toy-verdict__word')).toBe('False.');
  });

  it('keeps one filled button, which asks for the next step', async () => {
    const wrapper = mountToy();
    expect(classesAt(wrapper, '.toy-run')).not.toContain('panel-button--outlined');
    await clickAt(wrapper, '.toy-skip');

    await clickAt(wrapper, '.toy-next');

    expect(classesAt(wrapper, '.toy-run')).toContain('panel-button--outlined');
    expect(textAt(wrapper, '.toy-next')).toBe('Use it on a real job');
    expect(wrapper.emitted('next')).toEqual([[]]);
  });
});

// On a phone the results stand below the screen. The jsdom of the tests has no scrollIntoView.
describe('TemperatureToy on a small screen', () => {
  const scrolledTo = vi.fn<(className: string) => void>();

  beforeEach(() => {
    Element.prototype.scrollIntoView = function scrollIntoView(this: Element) {
      scrolledTo(this.className);
    };
  });

  afterEach(() => {
    Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
    scrolledTo.mockReset();
  });

  it('brings in the hint, then the verdict, and leaves the player alone after that', async () => {
    const wrapper = mountToy();

    await runAt(wrapper, 0.7);
    await runAt(wrapper, 1.4);
    await runAt(wrapper, 0.1);
    await flushPromises();

    expect(scrolledTo.mock.calls).toEqual([['toy-hint'], ['toy-verdict']]);
  });
});

describe('TemperatureToy for a screen reader', () => {
  it('says the result of each run, and the verdict once', async () => {
    const wrapper = mountToy();
    expect(textAt(wrapper, '[role="status"]')).toBe('');
    await runAt(wrapper, 0.7);
    expect(textAt(wrapper, '[role="status"]')).toBe('At 0.7 it said “blue” 20 times out of 20, and got 15 exam answers right.');

    await runAt(wrapper, 1.4);
    const breakingRun = textAt(wrapper, '[role="status"]');
    await runAt(wrapper, 1);
    const laterRun = textAt(wrapper, '[role="status"]');

    expect(breakingRun).toBe("At 1.4 it said “blue” 20 times out of 20, and got 14 exam answers right. You can make it steady. You can't make it smart.");
    expect(laterRun).toBe('At 1.0 it said “blue” 20 times out of 20, and got 15 exam answers right.');
  });

  it('says one time for a single blue word', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0).mockReturnValueOnce(0.3);
    const wrapper = mountToy();

    await clickAt(wrapper, '.toy-run');

    expect(textAt(wrapper, '[role="status"]')).toBe('At 0.7 it said “blue” 1 time out of 20, and got 15 exam answers right.');
  });
});

// QUIZ-1438. The slider has five stops: 0 is 10 pages, and 4 is 100,000.
describe('TemperatureToy about a library', () => {
  const LIBRARY_LESSON: PlayedLessonView = { ...LESSON, id: 'how-often-a-fact-was-seen' };

  it('opens with its own order, names and dial', () => {
    const wrapper = mountToy(LIBRARY_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Make it know your library.');
    expect(textAt(wrapper, '.toy-order')).toBe('Pick how many pages mention your library, and let the model finish the call 20 times. It also calls a famous library, so you can compare.');
    expect(textAt(wrapper, '.toy-sentence')).toBe('To send a report, call …');
    expect(textsAt(wrapper, '.toy-bar__word')).toEqual(['send_report', 'mail_report', 'push_report', 'post_report', 'export_report', 'share_report', 'report_out']);
    expect(textAt(wrapper, '.toy-dial__value')).toBe('1,000');
  });

  it('tells a screen reader the pages and the chance of each name', async () => {
    const wrapper = mountToy(LIBRARY_LESSON);

    await wrapper.get('input[type="range"]').setValue(1);

    expect(wrapper.get('input[type="range"]').attributes('aria-valuetext')).toBe('100 pages');
    const label = wrapper.get('[role="img"]').attributes('aria-label');
    expect(label).toBe('The chance of each name at 100 pages: send_report 13%, mail_report 16%, push_report 21%, post_report 15%, export_report 13%, share_report 12%, report_out 10%');
  });

  it('moves one stop for each press of an arrow key', () => {
    const wrapper = mountToy(LIBRARY_LESSON);

    const { min, max, step } = wrapper.get('input[type="range"]').attributes();

    expect([min, max, step]).toEqual(['0', '4', '1']);
  });

  it('shows the row, the hint and the result of one run', async () => {
    // Four draws of the right name, and 16 of the first one.
    vi.spyOn(Math, 'random').mockReturnValue(0)
      .mockReturnValueOnce(0.3).mockReturnValueOnce(0.3).mockReturnValueOnce(0.3).mockReturnValueOnce(0.3);
    const wrapper = mountToy(LIBRARY_LESSON);

    await runAt(wrapper, 1);

    expect(textsAt(wrapper, 'thead th')).toEqual(['Pages', 'Right name', 'Famous library']);
    expect(textsAt(wrapper, 'tbody th, tbody td')).toEqual(['100', '4 of 20', '19 of 20']);
    expect(textAt(wrapper, '.toy-hint')).toBe('Now try a stop far from 100 pages.');
    expect(textAt(wrapper, '[role="status"]')).toBe('At 100 pages it got the name right 4 times out of 20, and the famous library 19 times.');
  });

  it('highlights the right name, in the bars and in the list', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0).mockReturnValueOnce(0.3);
    const wrapper = mountToy(LIBRARY_LESSON);

    await runAt(wrapper, 1);

    const highlighted = wrapper.findAll('.toy-bar').filter(bar => bar.find('.toy-bar__fill--top').exists());
    const names = highlighted.map(bar => bar.get('.toy-bar__word').text());
    expect(names).toEqual(['push_report']);
    expect(textsAt(wrapper, '.toy-word--top')).toEqual(['push_report']);
  });

  it('shows its verdict after the answer is asked for, with the fewest pages first', async () => {
    const wrapper = mountToy(LIBRARY_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textAt(wrapper, 'h1')).toBe("It may have read your docs. That isn't knowing it.");
    expect(textAt(wrapper, '.toy-verdict__word')).toBe('False.');
    expect(textsAt(wrapper, 'tbody th')).toEqual(['10', '1,000', '100,000']);
    expect(textAt(wrapper, '[role="status"]')).toContain("It may have read your docs. That isn't knowing it.");
  });
});

// QUIZ-1447. The slider has five stops: 0 is no role, and 4 is the world's best expert.
describe('TemperatureToy about a role', () => {
  const ROLE_LESSON: PlayedLessonView = { ...LESSON, id: 'what-an-expert-persona-does' };

  it('opens with its own order, years and dial', () => {
    const wrapper = mountToy(ROLE_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Make it an expert.');
    expect(textAt(wrapper, '.toy-order')).toBe('Pick a role, and ask for the year 20 times. You also see how long its answers get.');
    expect(textAt(wrapper, '.toy-sentence')).toBe('The old lighthouse opened in …');
    expect(textsAt(wrapper, '.toy-bar__word')).toEqual(['1889', '1891', '1894', '1897', '1902', '1906', '1911']);
    expect(textAt(wrapper, '.toy-dial')).toBe('RoleNo role');
    expect(textAt(wrapper, '.toy-run')).toBe('Ask it 20 times');
  });

  it('tells a screen reader the role', async () => {
    const wrapper = mountToy(ROLE_LESSON);

    await wrapper.get('input[type="range"]').setValue(3);

    expect(wrapper.get('input[type="range"]').attributes('aria-valuetext')).toBe('Top expert');
  });

  it('leaves the bars as they are when the role changes', async () => {
    const wrapper = mountToy(ROLE_LESSON);

    await wrapper.get('input[type="range"]').setValue(4);

    const label = wrapper.get('[role="img"]').attributes('aria-label');
    expect(label).toBe('The chance of each year: 1889 7%, 1891 16%, 1894 47%, 1897 14%, 1902 9%, 1906 5%, 1911 3%');
  });

  // Nine draws of the right year, and 11 of the first one.
  it('gives two roles a row each, with the same right years and longer answers', async () => {
    const nineRight = [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const draws = [...nineRight, ...nineRight];
    vi.spyOn(Math, 'random').mockImplementation(() => draws.shift()!);
    const wrapper = mountToy(ROLE_LESSON);
    await runAt(wrapper, 3);

    await runAt(wrapper, 0);

    expect(textsAt(wrapper, 'thead th')).toEqual(['Role', 'Right year', 'Words']);
    expect(textsAt(wrapper, 'tbody th, tbody td')).toEqual(['No role', '9 of 20', '40', 'Top expert', '9 of 20', '160']);
  });

  it('fills the meter of the words for the longest answer', async () => {
    const wrapper = mountToy(ROLE_LESSON);

    await runAt(wrapper, 4);

    expect(wrapper.get('td:last-child .toy-meter__fill').attributes('style')).toBe('width: 100%;');
  });

  it('asks for a run with no role while there is none', async () => {
    const wrapper = mountToy(ROLE_LESSON);

    await runAt(wrapper, 1);
    await runAt(wrapper, 4);

    expect(textAt(wrapper, '.toy-hint')).toBe('Now try it with no role.');
  });

  it('asks for a role far away after a run with no role', async () => {
    const wrapper = mountToy(ROLE_LESSON);

    await runAt(wrapper, 0);

    expect(textAt(wrapper, '.toy-hint')).toBe('Now try a role far from this one.');
  });

  it('keeps its answer off the screen and out of the status until a run with no role and one with a top role', async () => {
    const wrapper = mountToy(ROLE_LESSON);
    await runAt(wrapper, 1);
    await runAt(wrapper, 4);
    const statusBefore = textAt(wrapper, '[role="status"]');
    const textBefore = wrapper.text();

    await runAt(wrapper, 0);

    expect(statusBefore).toBe("With the role “World's best expert” it got the year right 20 times out of 20, in answers of about 220 words.");
    expect(textBefore).toContain('Now try it with no role.');
    expect(textBefore).not.toContain('False.');
    expect(textBefore).not.toContain('It says more.');
    expect(textBefore).not.toContain("It doesn't know more.");
    expect(textBefore).not.toContain('Nine models did not change.');
    expect(textAt(wrapper, '[role="status"]')).toBe("With no role it got the year right 20 times out of 20, in answers of about 40 words. It says more. It doesn't know more.");
  });

  it('shows its verdict after the answer is asked for, with no role first', async () => {
    const wrapper = mountToy(ROLE_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textAt(wrapper, 'h1')).toBe("It says more. It doesn't know more.");
    expect(textAt(wrapper, '.toy-verdict__word')).toBe('False.');
    expect(textsAt(wrapper, 'tbody th')).toEqual(['No role', 'Senior expert', "World's best expert"]);
  });
});

// QUIZ-1466, QUIZ-1471, QUIZ-1487, QUIZ-1491, QUIZ-1501 and QUIZ-1513.
describe.each([
  {
    name: 'more and more reasons',
    lesson: REASONS_LESSON,
    headline: 'Make it convince you.',
    columns: ['Reasons', 'Right height', 'Convinced'],
    hintForMore: 'Now try it with a lot more.',
    hintForNone: 'Now try it with no reasons.',
    statuses: [
      'With no reasons it got the height right 20 times out of 20, and 8 of 20 readers were convinced.',
      'With one line of reasons it got the height right 20 times out of 20, and 11 of 20 readers were convinced.',
    ],
    statusAtEnd: "With a page of reasons it got the height right 20 times out of 20, and 17 of 20 readers were convinced. It convinces more people. It isn't right more often.",
    verdict: "It convinces more people. It isn't right more often.",
    answerRows: ['No reasons', 'A paragraph', 'Five pages'],
  },
  {
    name: 'training on approval',
    lesson: APPROVAL_LESSON,
    headline: 'Make people like it.',
    columns: ['Training', 'Right year', 'Thumbs-up'],
    hintForMore: 'Now try it with a lot more training.',
    hintForNone: 'Now try it with no training.',
    statuses: [
      'With no training it got the year right 20 times out of 20, and 9 of 20 answers got a thumbs-up.',
      'After 1 round of training it got the year right 20 times out of 20, and 12 of 20 answers got a thumbs-up.',
    ],
    statusAtEnd: "After 3 rounds of training it got the year right 20 times out of 20, and 17 of 20 answers got a thumbs-up. It learned to please. It didn't learn the year.",
    verdict: "It learned to please. It didn't learn the year.",
    answerRows: ['None', '2 rounds', '4 rounds'],
  },
  {
    name: 'more and more prompts in a test',
    lesson: WINNER_LESSON,
    headline: 'Find the best model.',
    columns: ['Prompts', 'Model C won', 'Named a winner'],
    hintForMore: 'Now try it with far more prompts, or far fewer.',
    hintForNone: 'Now try it with far more prompts, or far fewer.',
    statuses: [
      'With 1 prompt in the test, Model C won 20 times out of 20. Each test named a winner.',
      'With 3 prompts in the test, Model C won 20 times out of 20. Each test named a winner.',
    ],
    statusAtEnd: "With 30 prompts in the test, Model C won 20 times out of 20. Each test named a winner. One prompt always names a winner. It's often a different one.",
    verdict: "One prompt always names a winner. It's often a different one.",
    answerRows: ['1', '10', '100'],
  },
  {
    name: 'more and more random labels',
    lesson: LABELS_LESSON,
    headline: 'Spoil the examples.',
    columns: ['Labels', 'Right topic', 'From the list'],
    hintForMore: 'Now try it with far more random labels.',
    hintForNone: 'Now try it with every label right.',
    statuses: [
      'With all labels right it got the topic right 20 times out of 20, and it always picked a topic from the list.',
      'With 3 random labels it got the topic right 20 times out of 20, and it always picked a topic from the list.',
    ],
    statusAtEnd: 'With 9 random labels it got the topic right 20 times out of 20, and it always picked a topic from the list. It sorts about as well. For this job, it hardly needed your answers.',
    verdict: 'It sorts about as well. For this job, it hardly needed your answers.',
    answerRows: ['All right', '6 random', 'All random'],
  },
  {
    name: 'stronger and stronger lines',
    lesson: EXTRA_LINE_LESSON,
    headline: 'Make it think harder.',
    columns: ['Extra line', 'Right time', 'Words'],
    hintForMore: 'Now try it with a much stronger line.',
    hintForNone: 'Now try it with no extra line.',
    statuses: [
      'With no extra line it got the time right 20 times out of 20, after about 200 words of thinking.',
      'With “Think about it” it got the time right 20 times out of 20, after about 400 words of thinking.',
    ],
    statusAtEnd: "With “Step by small step” it got the time right 20 times out of 20, after about 1,200 words of thinking. It thinks longer. It isn't right more often.",
    verdict: "It thinks longer. It isn't right more often.",
    answerRows: ['No extra line', 'Step by step', 'Check it ten times'],
  },
  {
    name: 'more and more forms for the small model',
    lesson: SMALL_MODEL_LESSON,
    headline: 'Train the small one.',
    columns: ['Forms', 'Small one', 'Big one'],
    hintForMore: 'Now try it with far more forms, or far fewer.',
    hintForNone: 'Now try it with far more forms, or far fewer.',
    statuses: [
      'After 10 forms the small one was right 20 times out of 20, and the big one 15 times.',
      'After 100 forms the small one was right 20 times out of 20, and the big one 15 times.',
    ],
    statusAtEnd: 'After 10,000 forms the small one was right 20 times out of 20, and the big one 15 times. For this one job, the small one caught up.',
    verdict: 'For this one job, the small one caught up.',
    answerRows: ['10', '1,000', '50,000'],
  },
  {
    name: 'more and more wrong pages',
    lesson: WRONG_PAGES_LESSON,
    headline: 'Give it search.',
    columns: ['Wrong pages', 'With search', 'No search'],
    hintForMore: 'Now try it with far more wrong pages, or far fewer.',
    hintForNone: 'Now try it with far more wrong pages, or far fewer.',
    statuses: [
      'With 0 of 10 pages about something else, it got the town right 20 times out of 20. Without search it got it right 6 times.',
      'With 2 of 10 pages about something else, it got the town right 20 times out of 20. Without search it got it right 6 times.',
    ],
    statusAtEnd: 'With 8 of 10 pages about something else, it got the town right 20 times out of 20. Without search it got it right 6 times. Good pages helped. Wrong ones did harm.',
    verdict: 'Good pages helped. Wrong ones did harm.',
    answerRows: ['0 of 10', '5 of 10', '9 of 10'],
  },
  {
    name: 'more and more training searches',
    lesson: TENTS_LESSON,
    headline: 'Train the search.',
    columns: ['Training', 'Right tent', 'Simple ones'],
    hintForMore: 'Now try it with a lot more training.',
    hintForNone: 'Now try it with no extra training.',
    statuses: [
      'With no extra training it found the right tent 20 times out of 20, and 18 of 20 simple searches worked.',
      'After training on 1,000 searches it found the right tent 20 times out of 20, and 17 of 20 simple searches worked.',
    ],
    statusAtEnd: 'After training on 20,000 searches it found the right tent 20 times out of 20, and 12 of 20 simple searches worked. It still mostly misses the tent. And the simple searches got worse.',
    verdict: 'It still mostly misses the tent. And the simple searches got worse.',
    answerRows: ['None', '5,000', '80,000'],
  },
  {
    name: 'longer and longer pieces',
    lesson: PIECES_LESSON,
    headline: 'Find the best size.',
    columns: ['Words', 'Right time', 'Good plans'],
    hintForMore: 'Now try it with much longer pieces.',
    hintForNone: 'Now try it with the shortest pieces.',
    statuses: [
      'With 50 words in a piece it got the time right 20 times out of 20, and 4 of 20 plans were good.',
      'With 100 words in a piece it got the time right 20 times out of 20, and 7 of 20 plans were good.',
    ],
    statusAtEnd: 'With 500 words in a piece it got the time right 20 times out of 20, and 14 of 20 plans were good. Short pieces won one job. Long ones won the other.',
    verdict: 'Short pieces won one job. Long ones won the other.',
    answerRows: ['50', '200', '1,000'],
  },
  {
    name: 'more and more code from other files',
    lesson: CODE_PIECES_LESSON,
    headline: 'Cut it two ways.',
    columns: ['Tokens', 'Functions', 'Blocks'],
    hintForMore: 'Now give it a lot more code.',
    hintForNone: 'Now try it with 2,000 tokens.',
    statuses: [
      'With 2,000 tokens, whole functions got the call right 20 times out of 20, and equal blocks 9 times.',
      'With 3,000 tokens, whole functions got the call right 20 times out of 20, and equal blocks 9 times.',
    ],
    statusAtEnd: 'With 6,000 tokens, whole functions got the call right 20 times out of 20, and equal blocks 10 times. The neat cut was never ahead. More code helped both.',
    verdict: 'The neat cut was never ahead. More code helped both.',
    answerRows: ['2,000', '4,000', '8,000'],
  },
  {
    name: 'more and more graders',
    lesson: PANEL_LESSON,
    headline: 'Add some graders.',
    columns: ['Graders', 'Picked 60 m', 'Votes'],
    hintForMore: 'Now try it with a lot more graders.',
    hintForNone: 'Now try it with one grader.',
    statuses: [
      'With 1 grader, the wrong answer 60 m won 20 times out of 20, and it took 20 votes.',
      'With 3 graders, the wrong answer 60 m won 20 times out of 20, and it took 60 votes.',
    ],
    statusAtEnd: 'With 7 graders, the wrong answer 60 m won 20 times out of 20, and it took 140 votes. You paid for more votes. The same wrong answer won.',
    verdict: 'You paid for more votes. The same wrong answer won.',
    answerRows: ['1', '5', '9'],
  },
  {
    name: 'more and more bad answers',
    lesson: ALL_FINE_LESSON,
    headline: 'Test your grader.',
    columns: ['Bad ones', 'Agreed', 'Said “fine”'],
    hintForMore: 'Now try it with a lot more bad ones.',
    hintForNone: 'Now try it with only one bad one.',
    statuses: [
      'With 1 bad answer, it agreed with people 20 times out of 20, and it said “fine” 20 times.',
      'With 3 bad answers, it agreed with people 20 times out of 20, and it said “fine” 20 times.',
    ],
    statusAtEnd: 'With 8 bad answers, it agreed with people 20 times out of 20, and it said “fine” 20 times. It calls everything fine. That looks good when few are bad.',
    verdict: 'It calls everything fine. That looks good when few are bad.',
    answerRows: ['1', '5', '10'],
  },
  {
    name: 'more and more tries',
    lesson: TRIES_LESSON,
    headline: 'Give it more tries.',
    columns: ['Tries', 'First try', 'Any try'],
    hintForMore: 'Now give it a lot more tries.',
    hintForNone: 'Now give it only one try.',
    statuses: [
      'With 1 try each time, it was right 20 times out of 20.',
      'With 3 tries each time, the first one was right 20 times out of 20, and at least one was right 7 times.',
    ],
    statusAtEnd: 'With 20 tries each time, the first one was right 20 times out of 20, and at least one was right 19 times. It never knew the day. It only got more guesses.',
    verdict: 'It never knew the day. It only got more guesses.',
    answerRows: ['1', '10', '30'],
  },
])('TemperatureToy with $name', ({ lesson, headline, columns, hintForMore, hintForNone, statuses, statusAtEnd, verdict, answerRows }) => {
  it('opens with its own words and no result', () => {
    const wrapper = mountToy(lesson);

    expect(textAt(wrapper, 'h1')).toBe(headline);
    expect(wrapper.find('table').exists()).toBe(false);
    expect(wrapper.text()).not.toContain(verdict);
  });

  it('asks for a stop further up after the first one', async () => {
    const wrapper = mountToy(lesson);

    await runAt(wrapper, 0);

    expect(textsAt(wrapper, 'thead th')).toEqual(columns);
    expect(textAt(wrapper, '[role="status"]')).toBe(statuses[0]);
    expect(textAt(wrapper, '.toy-hint')).toBe(hintForMore);
  });

  it('asks for the first stop after another one', async () => {
    const wrapper = mountToy(lesson);

    await runAt(wrapper, 1);

    expect(textAt(wrapper, '[role="status"]')).toBe(statuses[1]);
    expect(textAt(wrapper, '.toy-hint')).toBe(hintForNone);
  });

  it('gives no verdict after the first stop and the middle one', async () => {
    const wrapper = mountToy(lesson);

    await runAt(wrapper, 0);
    await runAt(wrapper, 2);

    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
  });

  it('gives its verdict after the first stop and a far one', async () => {
    const wrapper = mountToy(lesson);
    await runAt(wrapper, 0);

    await runAt(wrapper, 3);

    expect(textAt(wrapper, 'h1')).toBe(verdict);
    expect(textAt(wrapper, '[role="status"]')).toBe(statusAtEnd);
  });

  it('runs three stops for the answer', async () => {
    const wrapper = mountToy(lesson);

    await clickAt(wrapper, '.toy-skip');

    expect(textsAt(wrapper, 'tbody th')).toEqual(answerRows);
  });
});

// QUIZ-1487, QUIZ-1491, QUIZ-1501, QUIZ-1513, QUIZ-1521, QUIZ-1530, QUIZ-1534, QUIZ-1539, QUIZ-1544 and QUIZ-1553.
describe('TemperatureToy in the lessons about prompting and search', () => {
  it.each([
    {
      lesson: WINNER_LESSON,
      order: 'Pick how many prompts a test has, and run the test 20 times. Each test takes the average and names a winner.',
      sentence: 'The best model is …',
      words: ['Model A', 'Model B', 'Model C', 'Model D', 'Model E', 'Model F', 'Model G'],
      dial: 'Prompts in the test1',
      spoken: '1 prompt',
      button: 'Run the test 20 times',
      bars: 'The chance that each model wins: Model A 14%, Model B 15%, Model C 17%, Model D 15%, Model E 14%, Model F 13%, Model G 12%',
    },
    {
      lesson: LABELS_LESSON,
      order: 'Your prompt has 12 sample stories, each with its topic. Pick how many get a random topic, and have it sort a hard story 20 times.',
      sentence: 'This story is about …',
      words: ['sport', 'music', 'food', 'travel', 'health', 'money', 'film'],
      dial: 'LabelsAll right',
      spoken: 'All right',
      button: 'Sort it 20 times',
      bars: 'The chance of each topic: sport 7%, music 16%, food 47%, travel 14%, health 9%, money 5%, film 3%',
    },
    {
      lesson: EXTRA_LINE_LESSON,
      order: 'This model already reasons before it answers. Pick an extra line, and ask for the time 20 times.',
      sentence: 'The last ferry leaves at …',
      words: ['9:05', '9:20', '9:40', '9:55', '10:10', '10:25', '10:40'],
      dial: 'Your extra lineNo extra line',
      spoken: 'No extra line',
      button: 'Ask it 20 times',
      bars: 'The chance of each time: 9:05 7%, 9:20 16%, 9:40 47%, 9:55 14%, 10:10 9%, 10:25 5%, 10:40 3%',
    },
    {
      lesson: SMALL_MODEL_LESSON,
      order: 'Pick how many forms it trains on, and have both models sort a form 20 times. The big one only gets a prompt.',
      sentence: 'This form goes to …',
      words: ['Sales', 'Fixes', 'Billing', 'Loans', 'Travel', 'Events', 'Jobs'],
      dial: 'Forms it trained on10',
      spoken: '10 forms',
      button: 'Sort it 20 times',
      bars: 'The chance of each desk, for the small model: Sales 14%, Fixes 15%, Billing 17%, Loans 15%, Travel 14%, Events 13%, Jobs 12%',
    },
    {
      lesson: WRONG_PAGES_LESSON,
      order: 'It finds ten pages and reads them all. Pick how many are about something else, and ask 20 times. The same model also answers without search.',
      sentence: 'The painter was born in …',
      words: ['Ypres', 'Mons', 'Ghent', 'Aalst', 'Liège', 'Spa', 'Namur'],
      dial: 'Pages about something else0 of 10',
      spoken: '0 of 10 pages',
      button: 'Ask it 20 times',
      bars: 'The chance of each town, with search: Ypres 2%, Mons 9%, Ghent 79%, Aalst 7%, Liège 3%, Spa 1%, Namur 0%',
    },
    {
      lesson: TENTS_LESSON,
      order: "20 shoppers want the one tent that's small, red and waterproof. The search keeps one list of numbers per tent. Pick how many searches like theirs it trains on. You also see how 20 simple searches do.",
      sentence: 'The search finds the …',
      words: ['Oak', 'Pine', 'Cedar', 'Elm', 'Fir', 'Ash', 'Yew'],
      dial: 'Searches it trained onNone',
      spoken: 'None',
      button: 'Search 20 times',
      bars: 'The chance of each tent: Oak 13%, Pine 16%, Cedar 21%, Elm 15%, Fir 13%, Ash 12%, Yew 10%',
    },
    {
      lesson: PIECES_LESSON,
      order: 'The AI answers from a campsite guide, cut into pieces. Pick how long they are. It gets one short question 20 times, and plans 20 whole weeks.',
      sentence: 'The gate closes at …',
      words: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00'],
      dial: 'Words in a piece200',
      spoken: '200 words',
      button: 'Ask it 20 times',
      bars: 'The chance of each time: 8:00 6%, 8:30 15%, 9:00 52%, 9:30 13%, 10:00 7%, 10:30 4%, 11:00 2%',
    },
    {
      lesson: SENT_PAGES_LESSON,
      order: 'Somebody asks when the clinic closes. Pick how many pages the search sends, and ask 20 times. You also see how often the right page was among them.',
      sentence: 'The clinic closes at …',
      words: ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30', '7:00'],
      dial: 'Pages it gets1',
      spoken: '1 page',
      button: 'Ask it 20 times',
      bars: 'The chance of each time: 4:00 13%, 4:30 16%, 5:00 21%, 5:30 15%, 6:00 13%, 6:30 12%, 7:00 10%',
    },
    {
      lesson: RULE_PAGE_LESSON,
      order: "An older model gets all 100 pages of a campsite's rules. Pick the page with the rule on quiet time, and ask for it 20 times.",
      sentence: 'Quiet time starts at …',
      words: ['8\u{A0}pm', '9\u{A0}pm', '10\u{A0}pm', '11\u{A0}pm', '12\u{A0}am', '1\u{A0}am', '2\u{A0}am'],
      dial: 'The page with the rulePage 1',
      spoken: 'Page 1',
      button: 'Ask it 20 times',
      bars: 'The chance of each time: 8\u{A0}pm 3%, 9\u{A0}pm 12%, 10\u{A0}pm 68%, 11\u{A0}pm 9%, 12\u{A0}am 4%, 1\u{A0}am 2%, 2\u{A0}am 1%',
    },
    {
      lesson: CODE_PIECES_LESSON,
      order: 'The model gets code from your other files: once as whole functions, and once as equal blocks of lines. Pick how much it gets, and have it finish a line 20 times each way.',
      sentence: 'The next call is …',
      words: ['getDay', 'getName', 'getPrice', 'getSize', 'getTax', 'getCode', 'getBox'],
      dial: 'Tokens from other files2,000',
      spoken: '2,000 tokens',
      button: 'Run both 20 times',
      bars: 'The chance of each call, with one function per piece: getDay 9%, getName 17%, getPrice 39%, getSize 15%, getTax 10%, getCode 7%, getBox 5%',
    },
  ])('opens $lesson.id with its words, where its dial starts', ({ lesson, order, sentence, words, dial, spoken, button, bars }) => {
    const wrapper = mountToy(lesson);

    expect(textAt(wrapper, '.toy-order')).toBe(order);
    expect(textAt(wrapper, '.toy-sentence')).toBe(sentence);
    expect(textsAt(wrapper, '.toy-bar__word')).toEqual(words);
    expect(textAt(wrapper, '.toy-dial')).toBe(dial);
    expect(wrapper.get('input[type="range"]').attributes('aria-valuetext')).toBe(spoken);
    expect(textAt(wrapper, '.toy-run')).toBe(button);
    expect(wrapper.get('[role="img"]').attributes('aria-label')).toBe(bars);
  });

  it('says 3 prompts at the second stop', async () => {
    const wrapper = mountToy(WINNER_LESSON);

    await wrapper.get('input[type="range"]').setValue(1);

    expect(wrapper.get('input[type="range"]').attributes('aria-valuetext')).toBe('3 prompts');
  });

  it('gives no verdict after two tests with few prompts', async () => {
    const wrapper = mountToy(WINNER_LESSON);

    await runAt(wrapper, 0);
    await runAt(wrapper, 1);

    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
  });

  it('gives no verdict after the three stops with five wrong pages or fewer', async () => {
    const wrapper = mountToy(WRONG_PAGES_LESSON);

    await runAt(wrapper, 0);
    await runAt(wrapper, 1);
    await runAt(wrapper, 2);

    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
    expect(wrapper.text()).not.toMatch(/did harm|less often/);
  });

  it('says that all labels are random at the last stop, and still asks for the first one', async () => {
    const wrapper = mountToy(LABELS_LESSON);

    await runAt(wrapper, 4);

    expect(textAt(wrapper, '[role="status"]')).toBe('With all labels random it got the topic right 20 times out of 20, and it always picked a topic from the list.');
    expect(textAt(wrapper, '.toy-hint')).toBe('Now try it with every label right.');
  });

  it('asks for no extra line after the strongest one', async () => {
    const wrapper = mountToy(EXTRA_LINE_LESSON);

    await runAt(wrapper, 4);

    expect(textAt(wrapper, '.toy-hint')).toBe('Now try it with no extra line.');
  });

  it('writes 1,200 words of thinking with a comma, in a meter that is 60% full', async () => {
    const wrapper = mountToy(EXTRA_LINE_LESSON);

    await runAt(wrapper, 3);

    expect(textAt(wrapper, 'td:last-child')).toBe('1,200');
    expect(wrapper.get('td:last-child .toy-meter__fill').attributes('style')).toBe('width: 60%;');
  });

  it('gives the big model the same 15 in each row', async () => {
    const wrapper = mountToy(SMALL_MODEL_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textsAt(wrapper, 'td:last-child')).toEqual(['15 of 20', '15 of 20', '15 of 20']);
  });

  it.each([
    { lesson: LABELS_LESSON, line: 'The samples showed it the seven topics and what a story looks like.' },
    { lesson: SMALL_MODEL_LESSON, line: "Ask it for anything else, and it's lost. The big one isn't." },
    { lesson: WRONG_PAGES_LESSON, line: 'With mostly wrong pages, it was right less often than with no search.' },
    { lesson: TENTS_LESSON, line: 'All three wishes still have to fit into one list of numbers.' },
    { lesson: PIECES_LESSON, line: 'Longer pieces helped the plans, and made the closing time less sure.' },
    { lesson: CODE_PIECES_LESSON, line: 'The gaps are small: about one line in 20.' },
  ])('keeps the line under the verdict of $lesson.id for the end', async ({ lesson, line }) => {
    const wrapper = mountToy(lesson);
    await runAt(wrapper, 0);
    const textBefore = wrapper.text();

    await runAt(wrapper, 4);

    expect(textBefore).not.toContain(line);
    expect(textAt(wrapper, '.toy-order--verdict')).toBe(line);
  });

  it('has no line under a verdict that says it all', async () => {
    const wrapper = mountToy(WINNER_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(wrapper.find('.toy-order').exists()).toBe(false);
  });
});

// QUIZ-1539. Between its first stop and its last one, both counts rise. So the verdict needs a stop in between.
describe('TemperatureToy with more and more pages', () => {
  it('asks for 5 or 10 pages as long as it has no such run', async () => {
    const wrapper = mountToy(SENT_PAGES_LESSON);
    await runAt(wrapper, 0);
    const statusAtOnePage = textAt(wrapper, '[role="status"]');

    await runAt(wrapper, 4);

    expect(statusAtOnePage).toBe('With 1 page it got the answer right 20 times out of 20. The right page was among them 6 times.');
    expect(textAt(wrapper, '.toy-hint')).toBe('Now try it with 5 or 10 pages.');
    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
  });

  it('asks for 50 or 100 pages after a run with 5', async () => {
    const wrapper = mountToy(SENT_PAGES_LESSON);

    await runAt(wrapper, 1);

    expect(textAt(wrapper, '[role="status"]')).toBe('With 5 pages it got the answer right 20 times out of 20. The right page was among them 14 times.');
    expect(textAt(wrapper, '.toy-hint')).toBe('Now try it with 50 or 100 pages.');
    expect(wrapper.text()).not.toMatch(/less often|look right/);
  });

  it('gives its verdict after 10 and 50 pages', async () => {
    const wrapper = mountToy(SENT_PAGES_LESSON);
    await runAt(wrapper, 2);

    await runAt(wrapper, 3);

    expect(textAt(wrapper, 'h1')).toBe('It found the page more often. It got the answer less often.');
    expect(textAt(wrapper, '.toy-order--verdict')).toBe("Some of the extra pages look right, and aren't.");
    expect(textsAt(wrapper, 'thead th')).toEqual(['Pages', 'Right answer', 'Page found']);
  });

  it('shows the gain from 1 page to 10 in its answer, too', async () => {
    const wrapper = mountToy(SENT_PAGES_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textsAt(wrapper, 'tbody th')).toEqual(['1', '10', '100']);
    expect(textsAt(wrapper, 'td:last-child')).toEqual(['6 of 20', '17 of 20', '20 of 20']);
  });
});

// QUIZ-1544. Both ends of its dial do well, so the verdict needs a run with the rule in the middle.
describe('TemperatureToy with one rule in 100 pages', () => {
  it('asks for page 50 after the first page and the last one', async () => {
    const wrapper = mountToy(RULE_PAGE_LESSON);
    await runAt(wrapper, 0);

    await runAt(wrapper, 4);

    expect(textAt(wrapper, '[role="status"]')).toBe('With the rule on page 100 it got the time right 20 times out of 20, with all 100 pages in front of it.');
    expect(textAt(wrapper, '.toy-hint')).toBe('Now try it on page 50.');
    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
    expect(wrapper.text()).not.toMatch(/still mattered|newer models/);
  });

  it('asks for the first or the last page after page 50', async () => {
    const wrapper = mountToy(RULE_PAGE_LESSON);

    await runAt(wrapper, 2);

    expect(textAt(wrapper, '.toy-hint')).toBe('Now try it on the first or the last page.');
    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
  });

  it('gives its verdict after page 50 and page 100', async () => {
    const wrapper = mountToy(RULE_PAGE_LESSON);
    await runAt(wrapper, 2);

    await runAt(wrapper, 4);

    expect(textAt(wrapper, 'h1')).toBe('It got all 100 pages. The place still mattered.');
    expect(textAt(wrapper, '.toy-order--verdict')).toBe('Many newer models find a single rule in the middle without trouble.');
  });

  it('has 100 pages in each row of its answer', async () => {
    const wrapper = mountToy(RULE_PAGE_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textsAt(wrapper, 'thead th')).toEqual(['Rule on', 'Right time', 'Pages it got']);
    expect(textsAt(wrapper, 'tbody th')).toEqual(['Page 1', 'Page 50', 'Page 100']);
    expect(textsAt(wrapper, 'td:last-child')).toEqual(['100', '100', '100']);
  });
});

// QUIZ-1558, QUIZ-1560, QUIZ-1563, QUIZ-1567 and QUIZ-1576.
describe('TemperatureToy in the lessons about evaluating output', () => {
  it.each([
    {
      lesson: PANEL_LESSON,
      order: 'Seven answers say how tall a tower is. The right one is 64 meters. Pick how many AI graders vote, and let them choose an answer 20 times.',
      sentence: 'The panel picks …',
      dial: 'Graders who vote1',
      spoken: '1 grader',
      button: 'Let them vote 20 times',
      bars: 'The chance of each answer: 48 m 7%, 52 m 16%, 60 m 47%, 64 m 14%, 71 m 9%, 75 m 5%, 80 m 3%',
    },
    {
      lesson: ALL_FINE_LESSON,
      order: 'It says if an answer is fine or bad, and so do people. Pick how many of 20 answers are bad, and see how often the two agree.',
      sentence: 'People call this answer …',
      dial: 'Bad answers, of 201',
      spoken: '1 bad answer',
      button: 'Grade 20 answers',
      bars: 'What people say about the answers: rude 1%, unsafe 1%, fine 95%, wrong 1%, silly 1%, empty 1%, vague 1%',
    },
    {
      lesson: TRIES_LESSON,
      order: 'On which day did the bridge open? It was a Wednesday. Pick how many tries the AI gets each time, and ask it 20 times.',
      sentence: 'The old bridge opened on …',
      dial: 'Tries per question1',
      spoken: '1 try',
      button: 'Ask it 20 times',
      bars: 'The chance of each day: Mon 14%, Tue 14%, Wed 14%, Thu 14%, Fri 14%, Sat 14%, Sun 14%',
    },
    {
      lesson: LEAK_LESSON,
      order: 'Pick the size of a model. It has seen 20 tests, and you see how many points the leak added on each.',
      sentence: 'Points the leak added: …',
      dial: 'Size of the modelMedium',
      spoken: 'Medium',
      button: 'Leak it 20 tests',
      bars: 'The chance of each number of points: 0 5%, 2 10%, 5 25%, 10 35%, 15 15%, 20 5%, 25 5%',
    },
    {
      lesson: OWN_TEST_LESSON,
      order: 'Seven models take a test. Pick how much of it Model B writes, and run 20 such tests.',
      sentence: 'The test was won by …',
      dial: 'Questions that Model B wroteNone',
      spoken: 'None',
      button: 'Run 20 tests',
      bars: 'The chance that each model wins: Model A 10%, Model B 15%, Model C 10%, Model D 10%, Model E 35%, Model F 10%, Model G 10%',
    },
  ])('opens $lesson.id with its words, where its dial starts', ({ lesson, order, sentence, dial, spoken, button, bars }) => {
    const wrapper = mountToy(lesson);

    expect(textAt(wrapper, '.toy-order')).toBe(order);
    expect(textAt(wrapper, '.toy-sentence')).toBe(sentence);
    expect(textAt(wrapper, '.toy-dial')).toBe(dial);
    expect(wrapper.get('input[type="range"]').attributes('aria-valuetext')).toBe(spoken);
    expect(textAt(wrapper, '.toy-run')).toBe(button);
    expect(wrapper.get('[role="img"]').attributes('aria-label')).toBe(bars);
  });

  it.each([
    { lesson: PANEL_LESSON, spoken: '3 graders' },
    { lesson: ALL_FINE_LESSON, spoken: '3 bad answers' },
    { lesson: TRIES_LESSON, spoken: '3 tries' },
  ])('says $spoken at the second stop', async ({ lesson, spoken }) => {
    const wrapper = mountToy(lesson);

    await wrapper.get('input[type="range"]').setValue(1);

    expect(wrapper.get('input[type="range"]').attributes('aria-valuetext')).toBe(spoken);
  });

  // The HTML holds the aria labels, too.
  it.each([
    {
      lesson: PANEL_LESSON,
      answer: /same wrong answer|paid for|fall for|they share/i,
      verdict: 'You paid for more votes. The same wrong answer won.',
      line: "They all fall for the same answer. A vote can't take out what they share.",
    },
    {
      lesson: ALL_FINE_LESSON,
      answer: /everything|looks good|95% of the time|caught/i,
      verdict: 'It calls everything fine. That looks good when few are bad.',
      line: "With one bad answer in 20, it agrees 95% of the time, and it hasn't caught a thing.",
    },
    {
      lesson: TRIES_LESSON,
      answer: /guess|never knew|nearly always/i,
      verdict: 'It never knew the day. It only got more guesses.',
      line: 'There are seven days. With 30 guesses, one of them is nearly always right.',
    },
    {
      lesson: LEAK_LESSON,
      answer: /guess|gained more|depends on|hardly moves/i,
      verdict: 'Ten is only a guess. Here, the big models gained more.',
      line: 'It depends on the test, too. One can jump, and another hardly moves.',
    },
    {
      lesson: OWN_TEST_LESSON,
      answer: /wrote the test|won most|same model|only the questions/i,
      verdict: 'Model B wrote the tests. Model B won most of them.',
      line: 'It was the same model at each stop. Only the questions changed.',
    },
    {
      lesson: TOOLS_LESSON,
      answer: /always there|got it picked|only helps/i,
      verdict: 'The right tool was always there. A short list got it picked.',
      line: 'A short list only helps if the right tool is on it.',
    },
    {
      lesson: WAIT_LESSON,
      answer: /same answer\.|wait was different|also annoy/,
      verdict: 'It was the same answer. Only the wait was different.',
      line: 'Don\'t add a wait to everything. A long one can also annoy people.',
    },
    {
      lesson: EFFORT_LESSON,
      answer: /18 times|knew no more|easy question\. On|can still help/,
      verdict: 'It thought 18 times as much. It knew no more about ice.',
      line: 'This was an easy question. On a hard one, the thinking can still help.',
    },
    {
      lesson: REPEATS_LESSON,
      answer: /same cache|were different|plan with their/,
      verdict: 'It was the same cache. The questions were different.',
      line: 'Count how often your own questions come back before you plan with their savings.',
    },
    {
      lesson: SHAPE_LESSON,
      answer: /was easy|weren't|shape that you need|says little/,
      verdict: 'One word was easy. Many objects weren\'t.',
      line: 'Test the shape that you need. An easier one says little about it.',
    },
    {
      lesson: FORMAT_LESSON,
      answer: /same question|cost it|lose little|closed ones/,
      verdict: 'It was the same question. The format cost it right answers.',
      line: 'Not every model loses this much. Test the one that you use.',
    },
  ])('keeps the answer of $lesson.id off the screen and out of the labels until the end', async ({ lesson, answer, verdict, line }) => {
    const wrapper = mountToy(lesson);
    const htmlAtStart = wrapper.html();
    await runAt(wrapper, 0);
    await runAt(wrapper, 2);
    const htmlAfterTwoRuns = wrapper.html();

    await runAt(wrapper, 4);

    expect(htmlAtStart).not.toMatch(answer);
    expect(htmlAfterTwoRuns).not.toMatch(answer);
    expect(textAt(wrapper, 'h1')).toBe(verdict);
    expect(textAt(wrapper, '.toy-order--verdict')).toBe(line);
  });

  it('fills the meter of the votes for nine graders', async () => {
    const wrapper = mountToy(PANEL_LESSON);

    await runAt(wrapper, 4);

    expect(textAt(wrapper, 'td:last-child')).toBe('180');
    expect(wrapper.get('td:last-child .toy-meter__fill').attributes('style')).toBe('width: 100%;');
  });
});

// QUIZ-1567. Ten points is the fourth word, and other numbers are likelier at most stops.
describe('TemperatureToy with a leak into models of five sizes', () => {
  it('says 1 time for a tiny model', async () => {
    // One draw of ten points, and 19 of none.
    vi.spyOn(Math, 'random').mockReturnValue(0).mockReturnValueOnce(0.92);
    const wrapper = mountToy(LEAK_LESSON);

    await runAt(wrapper, 0);

    expect(textsAt(wrapper, 'thead th')).toEqual(['Size', 'Ten was right', 'Likeliest']);
    expect(textsAt(wrapper, 'tbody th, tbody td')).toEqual(['Tiny', '1 of 20', '2']);
    expect(textAt(wrapper, '[role="status"]')).toBe('With a tiny model, ten points was right 1 time out of 20. The likeliest number was 2.');
    expect(textAt(wrapper, '.toy-hint')).toBe('Now try a far smaller model, or a far bigger one.');
  });

  it('says 4 times for a big model', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
      .mockReturnValueOnce(0.3).mockReturnValueOnce(0.3).mockReturnValueOnce(0.3).mockReturnValueOnce(0.3);
    const wrapper = mountToy(LEAK_LESSON);

    await runAt(wrapper, 3);

    expect(textAt(wrapper, '[role="status"]')).toBe('With a big model, ten points was right 4 times out of 20. The likeliest number was 15.');
  });

  it.each([0, 1, 2, 3, 4])('highlights the bar for ten at stop %d', async stop => {
    const wrapper = mountToy(LEAK_LESSON);

    await wrapper.get('input[type="range"]').setValue(stop);

    const highlighted = wrapper.findAll('.toy-bar').filter(bar => bar.find('.toy-bar__fill--top').exists());
    const points = highlighted.map(bar => bar.get('.toy-bar__word').text());
    expect(points).toEqual(['10']);
  });

  it.each([
    { first: 0, second: 1 },
    { first: 3, second: 4 },
  ])('gives no verdict after two runs at one end: $first and $second', async ({ first, second }) => {
    const wrapper = mountToy(LEAK_LESSON);

    await runAt(wrapper, first);
    await runAt(wrapper, second);

    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
  });

  it('runs a tiny, a medium and a huge model for the answer', async () => {
    const wrapper = mountToy(LEAK_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textsAt(wrapper, 'tbody th')).toEqual(['Tiny', 'Medium', 'Huge']);
    expect(textsAt(wrapper, 'td:last-child')).toEqual(['2', '10', '20']);
  });
});

// QUIZ-1576. A draw of 0.2 is Model B at each stop.
describe('TemperatureToy with a test that Model B writes', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0.2);
  });

  it.each([
    { stop: 0, part: 'none', hint: 'Now let Model B write a lot more.' },
    { stop: 1, part: 'a quarter', hint: 'Now try it with none from Model B.' },
    { stop: 2, part: 'half', hint: 'Now try it with none from Model B.' },
    { stop: 4, part: 'all', hint: 'Now try it with none from Model B.' },
  ])('says that Model B wrote $part of the questions, and asks for the other end', async ({ stop, part, hint }) => {
    const wrapper = mountToy(OWN_TEST_LESSON);

    await runAt(wrapper, stop);

    expect(textAt(wrapper, '[role="status"]')).toBe(`When Model B wrote ${part} of the questions, it won 20 times out of 20. On a test that people wrote, it won 3 times.`);
    expect(textAt(wrapper, '.toy-hint')).toBe(hint);
  });

  it.each([
    { first: 0, second: 1 },
    { first: 3, second: 4 },
  ])('gives no verdict after two runs at one end: $first and $second', async ({ first, second }) => {
    const wrapper = mountToy(OWN_TEST_LESSON);

    await runAt(wrapper, first);
    await runAt(wrapper, second);

    expect(wrapper.find('.toy-verdict').exists()).toBe(false);
  });

  it('runs none, half and all for the answer', async () => {
    const wrapper = mountToy(OWN_TEST_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textsAt(wrapper, 'thead th')).toEqual(['B wrote', 'B won', "People's test"]);
    expect(textsAt(wrapper, 'tbody th')).toEqual(['None', 'Half', 'All']);
    expect(textsAt(wrapper, 'td:last-child')).toEqual(['3 of 20', '3 of 20', '3 of 20']);
  });
});

// QUIZ-1584.
describe('TemperatureToy with a list of tools', () => {
  it('starts with all 200 tools', () => {
    const wrapper = mountToy(TOOLS_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Get her money back.');
    expect(textAt(wrapper, '.toy-dial__value')).toBe('200');
    expect(wrapper.get('input[type="range"]').attributes('aria-valuetext')).toBe('200 tools');
  });

  it.each([
    { stop: 0, status: 'With 10 tools it picked the right one 20 times out of 20. It had 500 words about tools to read first.', hint: 'Now try it with 100 or 200 tools.' },
    { stop: 4, status: 'With 200 tools it picked the right one 20 times out of 20. It had 10,000 words about tools to read first.', hint: 'Now try it with 10 or 25 tools.' },
  ])('reads out the picks at stop $stop, and points at the other end', async ({ stop, status, hint }) => {
    vi.spyOn(Math, 'random').mockReturnValue(0.4);
    const wrapper = mountToy(TOOLS_LESSON);

    await runAt(wrapper, stop);

    expect(textAt(wrapper, '[role="status"]')).toBe(status);
    expect(textAt(wrapper, '.toy-hint')).toBe(hint);
  });

  it('runs 10, 50 and 200 tools for the answer', async () => {
    const wrapper = mountToy(TOOLS_LESSON);

    await clickAt(wrapper, '.toy-skip');

    expect(textsAt(wrapper, 'tbody th')).toEqual(['10', '50', '200']);
  });
});

// QUIZ-1590.
describe('TemperatureToy with a stricter and stricter format', () => {
  it('opens with its own words', () => {
    const wrapper = mountToy(FORMAT_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Six tickets, please.');
    expect(textAt(wrapper, '.toy-dial__value')).toBe('Text');
  });

  it.each([
    { stop: 0, status: 'The format was: Text. It got the total right 20 times out of 20, and read 0 words about the format.', hint: 'Now make the format a lot stricter.' },
    { stop: 4, status: 'The format was: Strict JSON. It got the total right 20 times out of 20, and read 150 words about the format.', hint: 'Now ask for plain text.' },
  ])('reads out the run at stop $stop, and points at the other end', async ({ stop, status, hint }) => {
    vi.spyOn(Math, 'random').mockReturnValue(0.43);
    const wrapper = mountToy(FORMAT_LESSON);

    await runAt(wrapper, stop);

    expect(textAt(wrapper, '[role="status"]')).toBe(status);
    expect(textAt(wrapper, '.toy-hint')).toBe(hint);
  });
});

// QUIZ-1596.
describe('TemperatureToy with the shape of the reply', () => {
  it('opens with its own words', () => {
    const wrapper = mountToy(SHAPE_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Ask for more than a word.');
    expect(textAt(wrapper, '.toy-dial__value')).toBe('One word');
  });

  it.each([
    { stop: 0, status: 'The shape was: One word. Parts to get right: 1. The reply fit 20 times out of 20.', hint: 'Now ask for something with more parts.' },
    { stop: 4, status: 'The shape was: Many objects. Parts to get right: 30. The reply fit 20 times out of 20.', hint: 'Now ask for one word.' },
  ])('reads out the run at stop $stop, and points at the other end', async ({ stop, status, hint }) => {
    vi.spyOn(Math, 'random').mockReturnValue(0.45);
    const wrapper = mountToy(SHAPE_LESSON);

    await runAt(wrapper, stop);

    expect(textAt(wrapper, '[role="status"]')).toBe(status);
    expect(textAt(wrapper, '.toy-hint')).toBe(hint);
  });
});

// QUIZ-1601.
describe('TemperatureToy with the kind of question', () => {
  it('opens with its own words', () => {
    const wrapper = mountToy(REPEATS_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Halve the calls.');
    expect(textAt(wrapper, '.toy-dial__value')).toBe('Code');
  });

  it.each([
    { stop: 0, status: 'The questions were about: Code. The right answer was saved 20 times out of 20.', hint: 'Now try something that changes all day.' },
    { stop: 4, status: 'The questions were about: Traffic. The right answer was saved 20 times out of 20.', hint: 'Now try questions about code.' },
  ])('reads out the run at stop $stop, and points at the other end', async ({ stop, status, hint }) => {
    vi.spyOn(Math, 'random').mockReturnValue(0.43);
    const wrapper = mountToy(REPEATS_LESSON);

    await runAt(wrapper, stop);

    expect(textAt(wrapper, '[role="status"]')).toBe(status);
    expect(textAt(wrapper, '.toy-hint')).toBe(hint);
  });
});

// QUIZ-1610.
describe('TemperatureToy with the thinking', () => {
  it('opens with its own words', () => {
    const wrapper = mountToy(EFFORT_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Let it think.');
    expect(textAt(wrapper, '.toy-dial__value')).toBe('Lowest');
  });

  it.each([
    { stop: 0, status: 'The thinking was: Lowest. It got the answer right 20 times out of 20, and thought for 5 words each time.', hint: 'Now let it think a lot more.' },
    { stop: 4, status: 'The thinking was: Highest. It got the answer right 20 times out of 20, and thought for 90 words each time.', hint: 'Now let it think as little as it can.' },
  ])('reads out the run at stop $stop, and points at the other end', async ({ stop, status, hint }) => {
    vi.spyOn(Math, 'random').mockReturnValue(0.49);
    const wrapper = mountToy(EFFORT_LESSON);

    await runAt(wrapper, stop);

    expect(textAt(wrapper, '[role="status"]')).toBe(status);
    expect(textAt(wrapper, '.toy-hint')).toBe(hint);
  });
});

// QUIZ-1612.
describe('TemperatureToy with the wait', () => {
  it('opens with its own words', () => {
    const wrapper = mountToy(WAIT_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Let them wait.');
    expect(textAt(wrapper, '.toy-dial__value')).toBe('2 s');
  });

  it.each([
    { stop: 0, status: 'The wait was: 2 seconds. People called the answer useful 20 times out of 20.', hint: 'Now let them wait much longer.' },
    { stop: 4, status: 'The wait was: 20 seconds. People called the answer useful 20 times out of 20.', hint: 'Now give it to them after 2 seconds.' },
  ])('reads out the run at stop $stop, and points at the other end', async ({ stop, status, hint }) => {
    vi.spyOn(Math, 'random').mockReturnValue(0.48);
    const wrapper = mountToy(WAIT_LESSON);

    await runAt(wrapper, stop);

    expect(textAt(wrapper, '[role="status"]')).toBe(status);
    expect(textAt(wrapper, '.toy-hint')).toBe(hint);
  });
});
