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

const SIX_MESSAGES: PlayedLessonView = {
  ...LESSON,
  id: 'lost-across-turns',
  title: 'One message or six?',
  bet: { saidIn: 'Said in the middle of a long chat', belief: 'It gets the same information.' },
  play: { toy: 'find-the-target', study: 'It scored 39% lower.', claimId: 'prompting-58', note: 'The dots are made up.' },
};

const NINE_MORE: PlayedLessonView = { ...LESSON, id: 'better-signals-of-confidence' };
const COPIES: PlayedLessonView = { ...LESSON, id: 'debating-models' };
const CROSSWORDS: PlayedLessonView = { ...LESSON, id: 'abilities-that-seem-to-jump' };
const TEN_ORDERS: PlayedLessonView = { ...LESSON, id: 'choosing-few-shot-examples' };
const POLITE: PlayedLessonView = { ...LESSON, id: 'politeness-and-tone' };
const THINKING: PlayedLessonView = { ...LESSON, id: 'reading-a-models-reasoning' };
const NEW_MODEL: PlayedLessonView = { ...LESSON, id: 'prompts-do-not-travel-between-models' };

enableAutoUnmount(afterEach);
afterEach(() => {
  vi.restoreAllMocks();
});

const REAL_USERS: PlayedLessonView = { ...LESSON, id: 'how-to-judge-a-retrieval-system' };
const NEAREST: PlayedLessonView = { ...LESSON, id: 'reading-a-vector-search-benchmark' };
const SMART_CUTS: PlayedLessonView = { ...LESSON, id: 'is-semantic-chunking-worth-it' };
const FOUR_OTHER_PAGES: PlayedLessonView = { ...LESSON, id: 'placement-in-a-real-pipeline' };
const TEN_WEEKS: PlayedLessonView = { ...LESSON, id: 'the-model-changes-under-its-name' };
const OTHER_WORDS: PlayedLessonView = { ...LESSON, id: 'fresh-and-rewritten-test-items' };
const TEN_JOBS: PlayedLessonView = { ...LESSON, id: 'what-a-benchmark-measures' };
const WHOLE_PROGRAM: PlayedLessonView = { ...LESSON, id: 'what-makes-one-call-harder' };
const AFTER_UPGRADE_LESSON: PlayedLessonView = { ...LESSON, id: 'an-upgrade-that-regresses' };
const SMALL_WRITER_LESSON: PlayedLessonView = { ...LESSON, id: 'is-the-bigger-model-better' };
const PUT_TO_WORK_LESSON: PlayedLessonView = { ...LESSON, id: 'choosing-the-similarity-model' };
const SWAPPED_FIELDS_LESSON: PlayedLessonView = { ...LESSON, id: 'reason-first-format-second' };

type Toy = ReturnType<typeof mountToy>;

const mountToy = (lesson = LESSON) => mount(FindTheTargetToy, { props: { lesson }, attachTo: document.body });

const fired = async (lesson = LESSON) => {
  const toy = mountToy(lesson);
  await press(toy, '.target__fire');
  return toy;
};

/**
A click with a pointer. The drawing is half as large as its units, and stands at (20, 100).
*/
const clickAt = async (toy: Toy, clientX: number, clientY: number) => {
  const field = toy.get('.target__field').element;
  const halfSize = new DOMRect(20, 100, 380, 450);
  vi.spyOn(field, 'getBoundingClientRect').mockReturnValue(halfSize);
  const click = new MouseEvent('click', { clientX, clientY, detail: 1, bubbles: true });
  field.dispatchEvent(click);
  await flushPromises();
};

// The middle of the group, at (540, 238).
const clickGroup = (toy: Toy) => clickAt(toy, 290, 219);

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

describe('the request in six messages', () => {
  it('shows the rings from the start, and no dot', () => {
    const toy = mountToy(SIX_MESSAGES);

    expect(textAt(toy, 'h1')).toBe('Ten tries, one message.');
    expect(textAt(toy, '.target__fire')).toBe('Send it in one message');
    expect(drawingLabel(toy)).toBe('A target, before the first try.');
    expect(toy.findAll('.target__rings circle')).toHaveLength(3);
    expect(toy.findAll('.target__shot')).toHaveLength(0);
  });

  it('draws the ten tries of one message in pale, and none of the next ten', async () => {
    const toy = await fired(SIX_MESSAGES);

    expect(textAt(toy, 'h1')).toBe('Now send it in six.');
    expect(textAt(toy, '.target__show')).toBe('Send the six messages');
    expect(toy.findAll('.target__rings circle')).toHaveLength(3);
    expect(toy.findAll('.target__shot')).toHaveLength(10);
    expect(toy.findAll('.target__shot--pale')).toHaveLength(10);
  });

  it('says where the circle is, and not where the next ten will land', async () => {
    const toy = await fired(SIX_MESSAGES);

    await toy.get('.target__handle').trigger('keydown', { key: 'ArrowUp' });

    expect(drawingLabel(toy)).toBe('A target. Ten tries with one message sit close together in the middle.');
    expect(toy.get('.target__handle').attributes('aria-label')).toBe('Your circle. The arrow keys move it.');
    expect(textAt(toy, '[role="status"]')).toBe('Your circle is 3 steps right and 8 steps down from the middle.');
    expect(toy.text()).not.toMatch(/all over|whole field|two landed|stuck to its guess|39%/i);
  });

  it('lands the next ten with the second button, and says what the circle was', async () => {
    const toy = await fired(SIX_MESSAGES);
    await clickAt(toy, 185, 335);

    await press(toy, '.target__show');

    expect(toy.findAll('.target__shot--pale')).toHaveLength(10);
    expect(toy.findAll('.target__shot--later')).toHaveLength(10);
    expect(textAt(toy, 'h1')).toBe('All over the place.');
    expect(textAt(toy, '.target__verdict')).toBe('You expected the same as before. Two landed in the middle, and eight didn\'t.');
    expect(textAt(toy, '.target__reason')).toBe('After the first piece it guessed the rest, and it mostly stuck to its guess.');
    expect(textAt(toy, '.target__study')).toBe('It scored 39% lower.');
  });

  it('says how the next ten landed, with no name on the drawing', async () => {
    const toy = await fired(SIX_MESSAGES);
    await press(toy, '.target__handle');

    await press(toy, '.target__show');

    expect(textAt(toy, '[role="status"]')).toBe('Two of ten tries landed in the middle. The other eight are spread over the whole field.');
    expect(drawingLabel(toy)).toBe('A target. Ten tries with one message sit close together in the middle. Then it came in six. Two of ten tries landed in the middle. The other eight are spread over the whole field.');
    expect(toy.findAll('svg text, svg path')).toHaveLength(0);
  });

  it('leaves the circle in the middle with Show me the answer', async () => {
    const toy = mountToy(SIX_MESSAGES);

    await press(toy, '.target__skip');

    expect(textAt(toy, 'h1')).toBe('All over the place.');
    expect(markerAt(toy)).toEqual({ cx: '330', cy: '470' });
  });
});

// From QUIZ-1469 to QUIZ-1570.
describe.each([
  {
    name: 'the same sum nine more times',
    lesson: NINE_MORE,
    headlines: ['“I\'m 95% sure.”', 'Now ask nine more times.', 'Ten tries, nine answers.'],
    buttons: ['Show its first answer', 'Ask nine more times'],
    firstShots: 1,
    laterShots: 9,
    shotsAtTheEnd: 10,
    picture: 'A target. Its first answer is in the middle.',
    secrets: /spread over|each in its own direction|eight didn/,
    status: 'One of nine new tries landed on the first answer. The other eight are spread over the whole field.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'ten copies that argue',
    lesson: COPIES,
    headlines: ['Ten copies, one question.', 'Now let them argue.', 'They agree. They\'re wrong.'],
    buttons: ['Ask the ten copies', 'Let them argue'],
    firstShots: 10,
    laterShots: 10,
    // QUIZ-1481. The copies moved, so the first ten are gone.
    shotsAtTheEnd: 10,
    picture: 'A target. Ten copies answered. Six stand near the top right edge, two in the middle, and two somewhere else.',
    secrets: /tight group|talked them out|leaned that way/,
    status: 'All ten copies ended up in one tight group near the top right edge, away from the right answer.',
    answer: { cx: '540', cy: '238' },
  },
  {
    name: 'crosswords that score zero',
    lesson: CROSSWORDS,
    headlines: ['Only a bullseye counts.', 'Zero out of ten.', 'Zero again. But look how close.'],
    buttons: ['Hand out ten crosswords', 'Show the bigger model'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten crosswords of a small model lie far from the bullseye.',
    secrets: /ring right around|hardly a word wrong|nearly there/,
    status: 'The ten crosswords of the bigger model landed in a ring right around the bullseye. None of them is in it.',
    answer: { cx: '330', cy: '305' },
  },
  {
    name: 'ten orders of six examples',
    lesson: TEN_ORDERS,
    headlines: ['Six good examples.', 'Now shuffle them.', 'The order did that.'],
    buttons: ['Test it ten times', 'Test ten orders'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten tests with the examples in one order sit close together in the middle.',
    secrets: /spread over|order did that|all of them correct/,
    status: 'Two of ten orders landed in the middle. The other eight are spread over the whole field.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'ten polite tries',
    lesson: POLITE,
    headlines: ['Just ask.', 'Now ask nicely.', 'The same place.'],
    buttons: ['Ask ten times', 'Ask politely'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten tries sit in one tight group near the top right edge, away from the right answer.',
    secrets: /same place|polite tries|Only the tone/,
    status: 'All ten polite tries landed near the top right edge, where the first ten are.',
    answer: { cx: '540', cy: '238' },
  },
  {
    name: 'a rule for its thinking',
    lesson: THINKING,
    headlines: ['“Use only French.”', 'Now look at its thinking.', 'Not one of ten.'],
    buttons: ['Show ten answers', 'Show its thinking'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Six of ten answers are in the middle. The other four are far from it.',
    secrets: /Not one of ten|None of the ten|spread over/,
    status: 'None of the ten thoughts landed in the middle. They\'re spread over the whole field.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the best prompt on a new model',
    lesson: NEW_MODEL,
    headlines: ['Your best prompt.', 'Now a new model.', 'Same prompt, and it missed.'],
    buttons: ['Ask the old model', 'Ask the new model'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten answers of the old model sit close together in the middle.',
    secrets: /it missed|top right edge|tuned to another/,
    status: 'All ten answers of the new model landed near the top right edge, away from the right answer.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'ten real users',
    lesson: REAL_USERS,
    headlines: ['Test your bot.', 'Ten out of ten.', 'Six good, four far off.'],
    buttons: ['Run your ten tests', 'Let the users in'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten test questions sit close together in the middle.',
    secrets: /four far off|Four didn|far from it|had thought of/,
    status: 'Six of ten answers for real users landed in the middle. The other four are far from it.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the pages that helped',
    lesson: NEAREST,
    headlines: ['Find the nearest ten.', 'Ten out of ten.', 'Near, but not much help.'],
    buttons: ['Run the search', 'Show what helped'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. The ten nearest pages sit close together in the middle.',
    secrets: /not much help|other eight|further out|Nobody had counted/,
    status: 'Two of the ten pages that helped are in the middle. The other eight are spread over the whole field.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the smart cuts',
    lesson: SMART_CUTS,
    headlines: ['Plain cuts first.', 'Now the smart splitter.', 'The same ring.'],
    buttons: ['Run ten tests', 'Pay for the smart cuts'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten tests with plain cuts landed in a ring around the middle.',
    secrets: /same ring|about as much|as far out as before|the bill had changed/,
    status: 'The ten new tests landed in the same ring as the first ten, about as far from the middle.',
    answer: { cx: '330', cy: '305' },
  },
  {
    name: 'the four other pages',
    lesson: FOUR_OTHER_PAGES,
    headlines: ['Ten right answers.', 'Shuffle the other four.', 'Four answers moved.'],
    buttons: ['Ask ten questions', 'Ask them again'],
    firstShots: 10,
    laterShots: 10,
    // The same ten questions, so the first ten dots are gone.
    shotsAtTheEnd: 10,
    picture: 'A target. Ten answers sit close together in the middle.',
    secrets: /answers moved|four didn|stayed right|far from it|had changed places/,
    status: 'Six of ten answers are still in the middle. The other four are far from it.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the same model for ten weeks',
    lesson: TEN_WEEKS,
    headlines: ['Your test in March.', 'Now ten weeks go by.', 'It wandered off.'],
    buttons: ['Ask it ten times', 'Show the ten weeks'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten answers from March sit close together in the middle.',
    secrets: /wandered|top right edge|each week|left the middle|had changed/,
    status: 'The ten weekly answers left the middle step by step. The last one landed near the top right edge, away from the right answer.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'famous problems in other words',
    lesson: OTHER_WORDS,
    headlines: ['Ten famous problems.', 'Now in other words.', 'Four of them missed.'],
    buttons: ['Hand them out', 'Hand them out again'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten famous problems sit close together in the middle.',
    secrets: /missed|four didn|far from it|Only the words/,
    status: 'Six of the ten problems landed in the middle again. The other four are far from it.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'ten jobs for the winner',
    lesson: TEN_JOBS,
    headlines: ['The winner.', 'Now your own work.', 'Three of ten.'],
    buttons: ['Show the winner', 'Give it ten jobs'],
    firstShots: 1,
    laterShots: 10,
    shotsAtTheEnd: 11,
    picture: 'A target. The top model is in the middle.',
    secrets: /Three of ten|Three jobs|Seven|spread over|never asked/,
    status: 'Three of ten jobs landed in the middle. The other seven are spread over the whole field.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the whole program',
    lesson: WHOLE_PROGRAM,
    headlines: ['When does the band play?', 'Ten out of ten.', 'Five out of ten.'],
    buttons: ['Ask it ten times', 'Send the whole program'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten answers from the short reply sit close together in the middle.',
    secrets: /Five|other five|missed|far from it|199/,
    status: 'Five of the ten answers from the whole program landed in the middle. The other five are far from it.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the two fields',
    lesson: SWAPPED_FIELDS_LESSON,
    headlines: ['The answer comes first.', 'All ten missed.', 'Nine of ten.'],
    buttons: ['Ask it ten times', 'Swap the fields'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten tries sit close together near the top right edge, away from the middle.',
    secrets: /Nine|saw that coming|worked out|After the swap/,
    status: 'After the swap, nine of ten tries landed in the middle. One is far from it.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the cache at work',
    lesson: PUT_TO_WORK_LESSON,
    headlines: ['First in the ranking.', 'Ten out of ten.', 'Four of ten.'],
    buttons: ['Run ten tests', 'Put it to work'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten tests of the ranking sit close together in the middle.',
    secrets: /Four of ten|Six|didn't fit|wrong matches/,
    status: 'Four of ten reused answers landed in the middle. The other six are far from it.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the small writer',
    lesson: SMALL_WRITER_LESSON,
    headlines: ['Take the biggest one.', 'Ten out of ten.', 'Nine of ten.'],
    buttons: ['Write ten reminders', 'Ask the small one'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten reminders by the biggest model sit close together in the middle.',
    secrets: /Nine of ten|nearly as well|everyday task|worth its price/,
    status: 'Nine of ten reminders by the small model landed in the middle. One is far from it.',
    answer: { cx: '330', cy: '470' },
  },
  {
    name: 'the questions after an upgrade',
    lesson: AFTER_UPGRADE_LESSON,
    headlines: ['The old model.', 'All ten are right.', 'Two got worse.'],
    buttons: ['Ask all ten', 'Switch to the new one'],
    firstShots: 10,
    laterShots: 10,
    shotsAtTheEnd: 20,
    picture: 'A target. Ten answers of the old model sit close together in the middle.',
    secrets: /got worse|used to be right|hid these two|Eight/,
    status: 'Eight of ten questions still land in the middle with the new model. Two are far from it.',
    answer: { cx: '330', cy: '470' },
  },
])('FindTheTargetToy with $name', ({ lesson, headlines, buttons, firstShots, laterShots, shotsAtTheEnd, picture, secrets, status, answer }) => {
  it('opens with the rings and no dot', () => {
    const toy = mountToy(lesson);

    expect(textAt(toy, 'h1')).toBe(headlines[0]);
    expect(textAt(toy, '.target__fire')).toBe(buttons[0]);
    expect(toy.findAll('.target__rings circle')).toHaveLength(3);
    expect(toy.findAll('.target__shot')).toHaveLength(0);
  });

  it('shows the first dots, and nothing of the later ones', async () => {
    const toy = await fired(lesson);

    expect(textAt(toy, 'h1')).toBe(headlines[1]);
    expect(textAt(toy, '.target__show')).toBe(buttons[1]);
    expect(toy.findAll('.target__shot')).toHaveLength(firstShots);
    expect(toy.findAll('.target__shot--later')).toHaveLength(0);
    expect(drawingLabel(toy)).toBe(picture);
    expect(toy.html()).not.toMatch(secrets);
  });

  it('lands the later dots with the second button, and says how they landed', async () => {
    const toy = await fired(lesson);
    await press(toy, '.target__handle');

    await press(toy, '.target__show');

    expect(textAt(toy, 'h1')).toBe(headlines[2]);
    expect(toy.findAll('.target__shot--later')).toHaveLength(laterShots);
    expect(toy.findAll('.target__shot')).toHaveLength(shotsAtTheEnd);
    expect(textAt(toy, '[role="status"]')).toBe(status);
  });

  it('puts the circle on the answer with Show me the answer', async () => {
    const toy = mountToy(lesson);

    await press(toy, '.target__skip');

    expect(markerAt(toy)).toEqual(answer);
  });
});

describe.each([
  {
    name: 'ten orders of six examples',
    lesson: TEN_ORDERS,
    hints: ['Each dot is one test of your prompt. The closer to the middle, the better the score.', 'The same six examples, in ten new orders. Put the circle where you think the ten scores will land.'],
    reason: 'The same six examples, and all of them correct.',
    picture: 'A target. Ten tests with the examples in one order sit close together in the middle. Then the order changed. Two of ten orders landed in the middle. The other eight are spread over the whole field.',
  },
  {
    name: 'ten polite tries',
    lesson: POLITE,
    hints: ['The middle is the right answer. Each dot is one try.', 'The same question, with “please” and “thank you”. Put the circle where you think the next ten will land.'],
    reason: 'The question had the same facts in it. Only the tone was new.',
    picture: 'A target. Ten tries sit in one tight group near the top right edge, away from the right answer. All ten polite tries landed near the top right edge, where the first ten are.',
  },
  {
    name: 'a rule for its thinking',
    lesson: THINKING,
    hints: ['The middle is your rule. Each dot is one final answer.', 'You gave its thinking the same rule. Put the circle where you think those ten will land.'],
    reason: "It's the same model and the same rule.",
    picture: "A target. Six of ten answers are in the middle. The other four are far from it. None of the ten thoughts landed in the middle. They're spread over the whole field.",
  },
  {
    name: 'the best prompt on a new model',
    lesson: NEW_MODEL,
    hints: ['The middle is the right answer. Each dot is one answer from your old model.', 'It gets the same prompt, word for word. Put the circle where you think its ten answers will land.'],
    reason: 'Nobody had changed a word. The prompt was tuned to another model.',
    picture: 'A target. Ten answers of the old model sit close together in the middle. All ten answers of the new model landed near the top right edge, away from the right answer.',
  },
  {
    name: 'ten real users',
    lesson: REAL_USERS,
    hints: ['The middle is a good answer. Each dot is one of your test questions.', 'Now ten real users ask what they like. Put the circle where you think the answers will land.'],
    reason: 'You wrote the tests, so they only asked what you had thought of.',
    picture: 'A target. Ten test questions sit close together in the middle. Six of ten answers for real users landed in the middle. The other four are far from it.',
  },
  {
    name: 'the pages that helped',
    lesson: NEAREST,
    hints: ['The middle is a question. Each dot is a page, and the nearest ones are closest to the middle.', "It found the ten nearest pages, and that's all that this benchmark counts. Ten customers asked this. Put the circle where you think the pages are that helped them."],
    reason: 'The search did its job. Nobody had counted whether the nearest pages helped.',
    picture: 'A target. The ten nearest pages sit close together in the middle. Two of the ten pages that helped are in the middle. The other eight are spread over the whole field.',
  },
  {
    name: 'the smart cuts',
    lesson: SMART_CUTS,
    hints: ['Each dot is one test of a search. The closer to the middle, the more answers it found.', 'It cuts where the topic changes, and it costs six times as much. Put the circle where you think its ten tests will land.'],
    reason: 'It was the same search, with the same questions. Only the cuts and the bill had changed.',
    picture: 'A target. Ten tests with plain cuts landed in a ring around the middle. The ten new tests landed in the same ring as the first ten, about as far from the middle.',
  },
  {
    name: 'the four other pages',
    lesson: FOUR_OTHER_PAGES,
    hints: ['Each dot is the answer to one question. The middle is right. The bot gets five pages each time, with the right one on top.', 'The right page stays on top. The questions stay the same. Put the circle where you think the ten answers will land.'],
    reason: 'The right page was on top each time. Only the four under it had changed places.',
    picture: 'A target. Six of ten answers are still in the middle. The other four are far from it.',
  },
  {
    name: 'the same model for ten weeks',
    lesson: TEN_WEEKS,
    hints: ['The middle is the right answer. Each dot is one answer from the AI.', 'The same name and the same prompt, and one question a week. Put the circle where you think the answer of week ten will land.'],
    reason: 'The name and the prompt were the same all along. Nobody told you that anything had changed.',
    picture: 'A target. Ten answers from March sit close together in the middle. The ten weekly answers left the middle step by step. The last one landed near the top right edge, away from the right answer.',
  },
  {
    name: 'famous problems in other words',
    lesson: OTHER_WORDS,
    hints: ['The middle is the right answer. Each dot is one problem that everybody tests with.', 'The same ten problems, with new names and a new story. Put the circle where you think they will land.'],
    reason: 'They were the same ten problems. Only the words were new.',
    picture: 'A target. Ten famous problems sit close together in the middle. Six of the ten problems landed in the middle again. The other four are far from it.',
  },
  {
    name: 'ten jobs for the winner',
    lesson: TEN_JOBS,
    hints: ['The middle is a perfect score. The dot is the top model on a public test.', 'It gets ten different jobs from your company. Put the circle where you think they will land.'],
    reason: 'The test had asked about things like those three. It had never asked about the rest.',
    picture: 'A target. The top model is in the middle. Three of ten jobs landed in the middle. The other seven are spread over the whole field.',
  },
  {
    name: 'the whole program',
    lesson: WHOLE_PROGRAM,
    hints: ['The middle is the right time. Each dot is one answer from your bot. Its tool sends back one line, with the time in it.', 'Now the tool sends the whole program. That\'s 200 lines, and the same time is in there. Put the circle where you think the answers will land.'],
    reason: 'The time was in there on every try, with 199 other lines around it.',
    picture: 'A target. Ten answers from the short reply sit close together in the middle. Five of the ten answers from the whole program landed in the middle. The other five are far from it.',
  },
  {
    name: 'the two fields',
    lesson: SWAPPED_FIELDS_LESSON,
    hints: ['The middle is the right answer. Each dot is one try. The model fills in the answer, and then the field with its reasoning.', 'Now swap the two fields, and change nothing else. Put the circle where you think the next ten will land.'],
    reason: 'This time it had worked out the answer before it filled it in.',
    picture: 'A target. Ten tries sit close together near the top right edge, away from the middle. After the swap, nine of ten tries landed in the middle. One is far from it.',
  },
  {
    name: 'the cache at work',
    lesson: PUT_TO_WORK_LESSON,
    hints: ['The middle is right. Each dot is a test in which this model says which of two questions is more like a third.', 'Now it works in your cache, which reuses each answer with a score above 0.90. Put the circle where you think the reused answers will land.'],
    reason: 'It had put each pair in the right order. But in the cache, wrong matches scored above 0.90, too.',
    picture: 'A target. Ten tests of the ranking sit close together in the middle. Four of ten reused answers landed in the middle. The other six are far from it.',
  },
  {
    name: 'the small writer',
    lesson: SMALL_WRITER_LESSON,
    hints: ['The middle is a perfect reminder for a dentist appointment. Each dot is one reminder by the biggest model.', 'Now a small model writes them, for a tenth of the money. Put the circle where you think its ten will land.'],
    reason: 'A reminder is an everyday task. For a hard one, the biggest may still be worth its price.',
    picture: 'A target. Ten reminders by the biggest model sit close together in the middle. Nine of ten reminders by the small model landed in the middle. One is far from it.',
  },
  {
    name: 'the questions after an upgrade',
    lesson: AFTER_UPGRADE_LESSON,
    hints: ['The middle is a right answer. Each dot is one question that it always gets right.', 'The new model scores 7 points higher on the whole test. It gets the same ten questions. Put the circle where you think they will land.'],
    reason: 'It got more of the other questions right. So the score went up, and it hid these two.',
    picture: 'A target. Ten answers of the old model sit close together in the middle. Eight of ten questions still land in the middle with the new model. Two are far from it.',
  },
])('the words around the target with $name', ({ lesson, hints, reason, picture }) => {
  it('explains the dots, and then the circle', async () => {
    const toy = mountToy(lesson);
    expect(textAt(toy, '.target__hint')).toBe(hints[0]);

    await press(toy, '.target__fire');

    expect(textAt(toy, '.target__hint')).toBe(hints[1]);
    expect(toy.get('.target__handle').attributes('aria-label')).toBe('Your circle. The arrow keys move it.');
  });

  it('ends with the reason, and with the whole drawing in words', async () => {
    const toy = mountToy(lesson);

    await press(toy, '.target__skip');

    expect(textAt(toy, '.target__reason')).toBe(reason);
    expect(drawingLabel(toy)).toBe(picture);
  });
});
