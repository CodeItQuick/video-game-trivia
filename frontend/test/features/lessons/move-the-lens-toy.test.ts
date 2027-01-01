import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import MoveTheLensToy from '../../../src/features/lessons/play/toys/MoveTheLensToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { classesAt, textAt, textsAt } from '../../support/lesson-wrapper';

const LESSON: PlayedLessonView = {
  id: 'starting-from-an-ai-review',
  area: 'ai_code_review',
  title: 'Where a review makes you look',
  claimIds: ['ai_code_review-15'],
  bet: { saidIn: 'Said before a merge', belief: 'I checked every line.' },
  play: { toy: 'move-the-lens', study: 'They found more small problems.', claimId: 'ai_code_review-15', note: 'The file is made up.' },
  decide: {
    who: 'Tom',
    ask: 'Can I merge it?',
    job: { title: 'Ten changes', unit: 'merged clean', before: { label: 'Before', good: 6 }, after: { label: 'After', good: 9 } },
    options: [],
    walkedIn: 'It is fine.',
    leaving: 'Read the rest.',
  },
  headings: { idea: '', show: '', apply: '', close: '' },
  idea: '',
  show: { graphic: { kind: 'table', columns: [], rows: [] }, alt: '', illustrative: false },
  findings: [],
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  claims: [],
  questionCount: 3,
  nextLesson: { id: 'models-judging-code', title: 'Models judging code' },
  branchId: 'ai-code-review',
  branchLabel: 'Reviewing AI-Generated Code',
  trackId: 'ai-assisted-developer',
};

const PACKAGES: PlayedLessonView = { ...LESSON, id: 'packages-that-do-not-exist' };
const SCRIPTS: PlayedLessonView = { ...LESSON, id: 'choosing-each-token' };
const PROMPTS: PlayedLessonView = { ...LESSON, id: 'how-much-format-moves-a-model' };
const WORDS: PlayedLessonView = { ...LESSON, id: 'how-text-becomes-tokens' };
const PAPERS: PlayedLessonView = { ...LESSON, id: 'references-that-do-not-exist' };

type Toy = ReturnType<typeof mountToy>;
const mountToy = (lesson = LESSON) => mount(MoveTheLensToy, { props: { lesson }, attachTo: document.body });

const lookAtLine = async (toy: Toy, lineNumber: number) => {
  const lines = toy.findAll('.lens__line');
  await lines[lineNumber - 1]!.trigger('click');
};

const press = async (toy: Toy, label: string) => {
  const button = toy.findAll('.app-button').find(candidate => candidate.text() === label)!;
  await button.trigger('click');
};

const openSecondFile = async (toy: Toy) => {
  await press(toy, 'Show me the answer');
  await press(toy, 'Try it without the flags');
};

afterEach(() => {
  document.body.replaceChildren();
});

describe('MoveTheLensToy', () => {
  it('starts with five looks, and gives nothing away', () => {
    const toy = mountToy();

    expect(textAt(toy, 'h1')).toBe('Can this file go out?');
    expect(textAt(toy, '.lens__lead')).toBe('The AI flagged three lines. You have time to look at five.');
    expect(textAt(toy, '.lens__looks')).toBe('5 looks left');
    expect(textsAt(toy, '.app-button')).toEqual(['Merge it', 'Show me the answer']);
    expect(textAt(toy, '.lens__glass')).toBe('You have five looks. Press a line to use one.');
    expect(toy.text()).not.toContain('They found more small problems.');
  });

  it('does not merge a file that nobody looked at', () => {
    const toy = mountToy();

    const mergeButton = toy.get('.panel-button');

    expect(mergeButton.attributes('disabled')).toBe('');
  });

  it('shows what a line does, and marks the line', async () => {
    const toy = mountToy();

    await lookAtLine(toy, 3);

    expect(textAt(toy, '.lens__glass')).toBe('Nothing wrong here.');
    expect(textAt(toy, '[role="status"]')).toBe('Line 3: Nothing wrong here. 4 looks left.');
    expect(textsAt(toy, '.lens__looked')).toEqual(['You looked here']);
  });

  it('charges nothing for a second look at one line', async () => {
    const toy = mountToy();

    await lookAtLine(toy, 3);
    await lookAtLine(toy, 3);

    expect(textAt(toy, '.lens__looks')).toBe('4 looks left');
  });

  it('counts the last look as one look', async () => {
    const toy = mountToy();

    await lookAtLine(toy, 1);
    await lookAtLine(toy, 2);
    await lookAtLine(toy, 3);
    await lookAtLine(toy, 4);

    expect(textAt(toy, '.lens__looks')).toBe('1 look left');
    expect(textAt(toy, 'h1')).toBe('Can this file go out?');
  });

  it('ends the file with the fifth look, and moves the glass to the bug', async () => {
    const toy = mountToy();

    await lookAtLine(toy, 1);
    await lookAtLine(toy, 2);
    await lookAtLine(toy, 3);
    await lookAtLine(toy, 4);
    await lookAtLine(toy, 5);

    expect(textAt(toy, 'h1')).toBe('You missed line 8.');
    expect(textAt(toy, '.lens__line--open .lens__number')).toBe('8');
    expect(textAt(toy, '.lens__glass')).toBe('Charges the card twice if the page reloads');
    expect(textAt(toy, '[role="status"]')).toBe('Line 8: Charges the card twice if the page reloads.');
  });

  it('ends the file with the merge, and makes the point', async () => {
    const toy = mountToy();
    await lookAtLine(toy, 8);

    await press(toy, 'Merge it');

    expect(textAt(toy, 'h1')).toBe('You found line 8.');
    expect(focused()).toBe('lens__headline');
    expect(textAt(toy, '.lens__study')).toBe('They found more small problems.');
    expect(textAt(toy, '.lens__note')).toBe('The file is made up.');
    expect(textsAt(toy, '.app-button')).toEqual(['Try it without the flags', 'Use it on a real job']);
  });

  it('shows the answer as looks at the three flags', async () => {
    const toy = mountToy();

    await press(toy, 'Show me the answer');

    expect(textAt(toy, 'h1')).toBe('You missed line 8.');
    expect(textAt(toy, '.lens__lead')).toBe('The flags told you where to look, so you stopped looking anywhere else.');
    expect(textsAt(toy, '.lens__marks')).toEqual([
      'Flagged: Name too longYou looked here',
      'Flagged: Missing commentYou looked here',
      'Flagged: Unused importYou looked here',
    ]);
  });

  // QUIZ-1482.
  it('repeats the missed line under the verdict, for the eye only', async () => {
    const toy = mountToy();

    await press(toy, 'Show me the answer');

    expect(textAt(toy, '.lens__missed .lens__bar')).toBe('Charge the card');
    expect(textAt(toy, '.lens__missed .lens__found')).toBe('Charges the card twice if the page reloads');
    expect(toy.get('.lens__missed').attributes('aria-hidden')).toBe('true');
  });

  it('repeats no line that the player found', async () => {
    const toy = mountToy();
    await lookAtLine(toy, 8);

    await press(toy, 'Merge it');

    expect(toy.find('.lens__missed').exists()).toBe(false);
  });

  it('keeps the looks of a player who asks for the answer halfway', async () => {
    const toy = mountToy();
    await lookAtLine(toy, 1);
    await lookAtLine(toy, 5);

    await press(toy, 'Show me the answer');

    expect(textAt(toy, 'h1')).toBe('You missed line 8.');
    expect(textsAt(toy, '.lens__marks').filter(marks => marks.includes('You looked here'))).toHaveLength(2);
  });

  it('opens a second file with no flags and five new looks, and keeps the study', async () => {
    const toy = mountToy();

    await openSecondFile(toy);

    expect(textAt(toy, '.lens__bar')).toBe('Read the form');
    expect(textsAt(toy, '.lens__marks')).toEqual([]);
    expect(textAt(toy, '.lens__looks')).toBe('5 looks left');
    expect(textAt(toy, '.lens__study')).toBe('They found more small problems.');
    expect(textsAt(toy, '.app-button')).toEqual(['Merge it', 'Use it on a real job']);
    expect(focused()).toBe('lens__file');
  });

  it('leaves only the way on after the second file', async () => {
    const toy = mountToy();
    await openSecondFile(toy);
    await lookAtLine(toy, 1);

    await press(toy, 'Merge it');

    expect(textAt(toy, 'h1')).toBe('You missed line 11.');
    expect(textsAt(toy, '.app-button')).toEqual(['Use it on a real job']);
    expect(classesAt(toy, '.panel-button')).not.toContain('panel-button--outlined');
  });

  it('asks for the next step', async () => {
    const toy = mountToy();
    await press(toy, 'Show me the answer');

    await press(toy, 'Use it on a real job');

    expect(toy.emitted('next')).toEqual([[]]);
  });
});

describe('MoveTheLensToy with the packages', () => {
  it('asks about a list of packages', () => {
    const toy = mountToy(PACKAGES);

    expect(textAt(toy, 'h1')).toBe('Can you install all of these?');
    expect(textAt(toy, '.lens__lead')).toBe('The AI picked 14 packages, and a teammate flagged three odd names. You have time to look up five.');
    expect(toy.get('.lens__file').attributes('aria-label')).toBe('The list');
    expect(textAt(toy, '.lens__glass')).toBe('You have five looks. Press a line to use one.');
    expect(textsAt(toy, '.app-button')).toEqual(['Install them', 'Show me the answer']);
    expect(textsAt(toy, '.lens__bar')).toEqual([
      'requests', 'flask', 'tqdm', 'pillow', 'attrs', 'click', 'reportlab', 'pyyaml', 'invoice-table-reader',
      'rich', 'jinja2', 'beautifulsoup4', 'openpyxl', 'python-dateutil',
    ]);
  });

  it('shows that a flagged package is on PyPI', async () => {
    const toy = mountToy(PACKAGES);

    await lookAtLine(toy, 3);

    expect(textAt(toy, '.lens__glass')).toBe('It\'s on PyPI.');
    expect(textAt(toy, '[role="status"]')).toBe('Line 3: It\'s on PyPI. 4 looks left.');
    expect(textsAt(toy, '.lens__marks')).toEqual([
      'Flagged: Odd nameYou looked here',
      'Flagged: Odd name',
      'Flagged: Odd name',
    ]);
  });

  it('tells a player who looked up only the flagged names why they missed the made-up one', async () => {
    const toy = mountToy(PACKAGES);
    await lookAtLine(toy, 3);
    await lookAtLine(toy, 5);
    await lookAtLine(toy, 12);

    await press(toy, 'Install them');

    expect(textAt(toy, 'h1')).toBe('You missed line 9.');
    expect(textAt(toy, '.lens__lead')).toBe('The odd names were real. The made-up one sounded fine.');
    expect(textAt(toy, '[role="status"]')).toBe('Line 9: Nobody has published this.');
    expect(textsAt(toy, '.app-button')).toEqual(['Try another list', 'Use it on a real job']);
  });

  it('opens a second list with no flags', async () => {
    const toy = mountToy(PACKAGES);
    await press(toy, 'Show me the answer');

    await press(toy, 'Try another list');

    expect(textAt(toy, 'h1')).toBe('Can you install all of these?');
    expect(textAt(toy, '.lens__lead')).toBe('No flags this time. You have time to look up five.');
    expect(textsAt(toy, '.lens__marks')).toEqual([]);
    expect(textAt(toy, '.lens__glass')).toBe('You have five looks. Press a line to use one.');
    expect(textsAt(toy, '.app-button')).toEqual(['Install them', 'Use it on a real job']);
    expect(textsAt(toy, '.lens__bar')).toEqual([
      'numpy', 'pandas', 'httpx', 'pydantic', 'excel-sheet-merge', 'sqlalchemy', 'redis', 'pytest', 'celery',
      'uvicorn', 'scipy', 'boto3', 'matplotlib', 'psycopg2',
    ]);
  });
});

// QUIZ-1454.
describe('MoveTheLensToy with the scripts', () => {
  it('asks about a script, and does not say where the model had a choice', () => {
    const toy = mountToy(SCRIPTS);

    expect(textAt(toy, 'h1')).toBe('Was it sure of all this?');
    expect(textAt(toy, '.lens__lead')).toBe('The AI wrote this script. A teammate flagged three lines that look hard. You have time to look at five.');
    expect(toy.get('.lens__file').attributes('aria-label')).toBe('The script');
    expect(textsAt(toy, '.app-button')).toEqual(['Stop looking', 'Show me the answer']);
    expect(toy.text()).not.toMatch(/loop|%/);
  });

  it('shows 14 lines, and flags three that are not the answer', () => {
    const toy = mountToy(SCRIPTS);

    expect(textsAt(toy, '.lens__line')).toEqual([
      '1Take the name of the file',
      '2Open the file',
      '3Make an empty list',
      '4Set the total to zero',
      '5Skip the first line',
      '6For each line in the file',
      '7Cut the line at the commas',
      '8Turn the price into a numberFlagged: Looks hard',
      '9Add the price to the total',
      '10Put the line in the list',
      '11Close the file',
      '12Round to two decimalsFlagged: Looks hard',
      '13Sort the list by dateFlagged: Looks hard',
      '14Show the total',
    ]);
  });

  it('shows that a flagged line was easy for the model, and still hides the other one', async () => {
    const toy = mountToy(SCRIPTS);

    await lookAtLine(toy, 8);

    expect(textAt(toy, '.lens__glass')).toBe('It was almost sure of each word.');
    expect(textAt(toy, '[role="status"]')).toBe('Line 8: It was almost sure of each word. 4 looks left.');
    expect(toy.text()).not.toMatch(/loop|%/);
  });

  it('tells a player who looked only at the flags where the choice was', async () => {
    const toy = mountToy(SCRIPTS);
    await lookAtLine(toy, 8);

    await press(toy, 'Stop looking');

    expect(textAt(toy, 'h1')).toBe('You missed line 6.');
    expect(textAt(toy, '.lens__lead')).toBe('Those lines look hard, but it hardly had a choice there. Where the loop starts, it had two.');
    expect(textAt(toy, '.lens__glass')).toBe('It almost loaded the whole file at once: 41% to 39%.');
  });

  it('opens a second script with no flags', async () => {
    const toy = mountToy(SCRIPTS);
    await press(toy, 'Show me the answer');

    await press(toy, 'Try another script');

    expect(textAt(toy, '.lens__lead')).toBe('No flags this time. You have time to look at five.');
    expect(toy.findAll('.lens__flag')).toHaveLength(0);
    expect(textsAt(toy, '.lens__line')).toEqual([
      '1Take the list of orders',
      '2Copy the list',
      '3Look up today\'s date',
      '4Set the count to zero',
      '5Open a new report',
      '6Write the title',
      '7Write the date',
      '8Leave a line empty',
      '9While there are orders left',
      '10Take the first order',
      '11Write down its number',
      '12Add one to the count',
      '13Write the count',
      '14Save the report',
    ]);
  });
});

// QUIZ-1445.
describe('MoveTheLensToy with the prompts', () => {
  it('asks what changed in a prompt', () => {
    const toy = mountToy(PROMPTS);

    expect(textAt(toy, 'h1')).toBe('What changed in this prompt?');
    expect(textAt(toy, '.lens__lead')).toBe('Same words as last week, but now it calls a soup a dessert. A teammate flagged three lines. You have time to look at five.');
    expect(toy.get('.lens__file').attributes('aria-label')).toBe('The prompt');
    expect(textsAt(toy, '.app-button')).toEqual(['Stop looking', 'Show me the answer']);
  });

  it('shows 14 lines, and flags three that did not change', () => {
    const toy = mountToy(PROMPTS);

    expect(textsAt(toy, '.lens__line')).toEqual([
      '1You sort recipes.',
      '2Read the recipe below.',
      '3Pick one group.',
      '4GROUPS = soup, main, dessertFlagged: Looks odd',
      '5Stir-fries are mains.',
      '6Salads are mains too.',
      '7N.B. ignore the photoFlagged: Looks odd',
      '8Smoothies are desserts.',
      '9Answer with the group only.',
      '10Don\'t explain your choice.',
      '11Not sure? Pick main!!Flagged: Looks odd',
      '12The recipe starts here:',
      '13{recipe}',
      '14Group:',
    ]);
  });

  it('gives the changed line no mark and no label', () => {
    const toy = mountToy(PROMPTS);

    const changedLine = toy.findAll('.lens__line')[13]!;
    const markup = changedLine.html().replaceAll(/ data-v-\w+=""/g, '');

    expect(markup).toBe(
      '<button type="button" class="lens__line" style="--line: 14;"><span class="lens__number">14</span><span class="lens__bar">Group:</span>\n  <!--v-if-->\n</button>',
    );
  });

  it('says nothing about a space until the player looks at the right line', async () => {
    const toy = mountToy(PROMPTS);
    expect(toy.html()).not.toMatch(/space/i);

    await lookAtLine(toy, 4);

    expect(textAt(toy, '.lens__glass')).toBe('Same as last week.');
    expect(textAt(toy, '[role="status"]')).toBe('Line 4: Same as last week. 4 looks left.');
    expect(toy.html()).not.toMatch(/space/i);

    await lookAtLine(toy, 14);

    expect(textAt(toy, '.lens__glass')).toBe('There\'s a space at the end now.');
    expect(textAt(toy, '[role="status"]')).toBe('Line 14: There\'s a space at the end now. 3 looks left.');
  });

  it('tells a player who looked only at the flags where the space was', async () => {
    const toy = mountToy(PROMPTS);
    await lookAtLine(toy, 4);
    await lookAtLine(toy, 7);
    await lookAtLine(toy, 11);

    await press(toy, 'Stop looking');

    expect(textAt(toy, 'h1')).toBe('You missed line 14.');
    expect(textAt(toy, '.lens__lead')).toBe('The odd lines were always like that. The new space was on a line that looked fine.');
    expect(textAt(toy, '.lens__glass')).toBe('There\'s a space at the end now.');
    expect(textsAt(toy, '.app-button')).toEqual(['Try another prompt', 'Use it on a real job']);
  });

  it('opens a second prompt with no flags, and does not say which line changed', async () => {
    const toy = mountToy(PROMPTS);
    await press(toy, 'Show me the answer');

    await press(toy, 'Try another prompt');

    expect(textAt(toy, 'h1')).toBe('What changed in this prompt?');
    expect(textAt(toy, '.lens__lead')).toBe('No flags this time. It calls a happy song sad now. You have time to look at five.');
    expect(toy.html()).not.toMatch(/space/i);
    expect(textsAt(toy, '.app-button')).toEqual(['Stop looking', 'Use it on a real job']);
    expect(textsAt(toy, '.lens__line')).toEqual([
      '1You sort songs by mood.',
      '2Read the lyrics below.',
      '3Moods: happy, sad, angry.',
      '4Pick one mood.',
      '5Ignore the title.',
      '6Ignore the name of the band.',
      '7Love songs can be sad.',
      '8Skip a chorus that repeats.',
      '9Don\'t quote the lyrics.',
      '10Don\'t explain your choice.',
      '11Use small letters.',
      '12The lyrics start here:',
      '13{lyrics}',
      '14Mood:',
    ]);
  });
});

// QUIZ-1459 and QUIZ-1465.
describe.each([
  {
    name: 'the words that it counted',
    lesson: WORDS,
    question: 'Which one did it miscount?',
    flaggedLine: 3,
    flaggedText: '3zephyr, the z’sFlagged: Rare wordYou looked here',
    atFlag: 'It counted right.',
    secrets: /It says 4|lost count|comes back/,
    stop: 'Stop looking',
    missed: 'You missed line 10.',
    atMissed: 'It says 4. There are 5.',
  },
  {
    name: 'the reading list',
    lesson: PAPERS,
    question: 'Are all of these real?',
    flaggedLine: 7,
    flaggedText: '7Brandt 1998, Why we yawnFlagged: No DOIYou looked here',
    atFlag: 'The journal has it.',
    secrets: /never printed|nobody wrote|made-up one/,
    stop: 'Hand it out',
    missed: 'You missed line 9.',
    atMissed: 'The journal never printed this.',
  },
])('MoveTheLensToy with $name', ({ lesson, question, flaggedLine, flaggedText, atFlag, secrets, stop, missed, atMissed }) => {
  it('shows that a flagged line is fine, and gives nothing away', async () => {
    const toy = mountToy(lesson);

    await lookAtLine(toy, flaggedLine);

    expect(textAt(toy, 'h1')).toBe(question);
    expect(textsAt(toy, '.lens__line')[flaggedLine - 1]).toBe(flaggedText);
    expect(textAt(toy, '.lens__glass')).toBe(atFlag);
    expect(toy.html()).not.toMatch(secrets);
  });

  it('says where it was when the player stops, and offers a second list', async () => {
    const toy = mountToy(lesson);
    await lookAtLine(toy, flaggedLine);

    await press(toy, stop);

    expect(textAt(toy, 'h1')).toBe(missed);
    expect(textAt(toy, '.lens__glass')).toBe(atMissed);
    expect(textsAt(toy, '.app-button')).toEqual(['Try another list', 'Use it on a real job']);
  });
});
