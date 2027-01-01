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

// QUIZ-1466 and QUIZ-1471.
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
