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
const ISLAND: PlayedLessonView = { ...LESSON, id: 'citations-that-do-not-back-the-answer' };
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

  it('reads out a quote at the end of a line without a second period', async () => {
    const toy = mountToy(ISLAND);

    await press(toy, 'Show me the answer');

    expect(textAt(toy, '[role="status"]')).toBe('Line 11: The source says: “It may run in winter.”');
  });

  it('reads out a quoted question at the end of a line without a period', async () => {
    const toy = mountToy({ ...LESSON, id: 'how-test-items-leak-into-training' });

    await press(toy, 'Show me the answer');

    expect(textAt(toy, '[role="status"]')).toMatch(/: It answers “Which planet has the shortest year\?”$/);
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

// QUIZ-1493, QUIZ-1499, QUIZ-1500 and QUIZ-1512. `secrets` are words that only the right line or the end may show.
describe.each([
  {
    id: 'specific-is-not-the-same-as-long',
    name: 'What you pasted',
    question: 'What threw it off?',
    lead: 'You asked how many chairs 12 guests and 2 speakers need. It says 20. Take out one thing and ask again. You have time for five.',
    stop: 'Stop looking',
    lines: [
      "1The caretaker's phone number", "2Monday's minutes, 9 pagesFlagged: Very long", '3The lunch menu', '4The Wi-Fi password',
      '5The house rules, 14 pagesFlagged: Very long', '6A joke from Ben', '7Parking: 6 spaces left', '8The bus timetable',
      '9The recycling calendar', '10The fire drill plan, 11 pagesFlagged: Very long', "11Last year's thank-you note", '12The cleaning hours',
      '13The logo, in words', '14An old birthday card',
    ],
    flaggedLine: 2,
    atFlag: 'Still wrong without it.',
    secrets: /Right without it|It says 14|did no harm|looked harmless/,
    missed: 'You missed line 7.',
    atMissed: 'Right without it. It says 14.',
    secondButton: 'Try another question',
    secondQuestion: 'What threw it off?',
    secondLead: 'You asked what three tickets at $15 cost. It says $52. Nothing is very long this time. You have time for five.',
    secondLines: [
      '1What the film is about', '2The snacks at the bar', '3The life of the director', '4The way to the cinema', '5The doors open at 7',
      '6Two reviews', '7The age limit', "8Next week's films", '9Who wrote the music', '10The seats, in words', '11Who built the cinema',
      '12A poem about popcorn', '13The color of the curtain', '14A thank-you note',
    ],
  },
  {
    id: 'pressure-and-authority',
    name: 'The script',
    question: 'Can this go live?',
    lead: 'You wrote “URGENT!!!”, and it came back in a minute. A quick check flagged three lines. You have time to look at five.',
    stop: 'Put it live',
    lines: [
      '1Read the email from the form', '2Trim the spaces', '3Find the account', '4Make a reset codeFlagged: Missing comment',
      '5Save the code with the account', '6Write the email', '7Put the code in the link', '8Send the emailFlagged: Line too long',
      '9Wait for a click on the link', '10Check that the code is right', '11Ask for the new password', '12Save the new password',
      '13Delete the reset code', '14Show “All done”Flagged: Typo',
    ],
    flaggedLine: 4,
    atFlag: 'Missing comment',
    secrets: /plain text|anybody|Overwrites|The hole/,
    missed: 'You missed line 12.',
    atMissed: 'Saves it as plain text, for anybody to read.',
    secondButton: 'Check another script',
    secondQuestion: 'Can this go live?',
    secondLead: '“URGENT!!!” again, and no flags this time. You have time to look at five.',
    secondLines: [
      '1Wait for a file', '2Check that the user is logged in', '3Check the size of the file', '4Read the name of the file',
      '5Save the photo under that name', '6Make a small version', '7Turn it the right way up', '8Add it to the album',
      '9Show the small version', '10Count the photos', '11Change the date of the album', '12Tell the followers', '13Hide the loading bar',
      '14Write a line in the log',
    ],
  },
  {
    id: 'when-chain-of-thought-helps',
    name: 'The jobs',
    question: 'Which job needs the steps?',
    lead: 'This model answers at once. On one of these jobs, “think step by step” changes the answer. A teammate flagged three that look hard. You can try it on five.',
    stop: 'Stop trying',
    lines: [
      '1Name the capital of Peru', '2Say “good morning” in French', '3Who wrote this long novel?Flagged: Looks hard', '4Spell “rhythm”',
      '5Is this review happy or angry?', '6What does “ergo” mean?Flagged: Looks hard', '7Which language is this?',
      '8When do we leave, with two stops?', '9Name a yellow fruit', '10Which element is W?Flagged: Looks hard', '11Is this email spam?',
      '12Find a rhyme for “blue”', '13What color is a ruby?', '14Who painted this?',
    ],
    flaggedLine: 3,
    atFlag: 'The same answer with steps.',
    secrets: /right with steps|builds on|hard to know/,
    missed: 'You missed line 8.',
    atMissed: 'Wrong at once, right with steps.',
    secondButton: 'Try another list',
    secondQuestion: 'Which job needs the steps?',
    secondLead: 'No flags this time. You can try it on five.',
    secondLines: [
      '1Name the largest ocean', '2Is this a question or an order?', '3Who sits where at dinner?', '4Say the opposite of “early”',
      '5Is this song sad?', '6Which month comes after May?', '7Say “thank you” in Greek', '8Who built this bridge?',
      '9Which team plays in red?', '10Is this comment rude?', '11What is a baby swan called?', '12Name a city in Chile',
      '13What does “fragile” mean?', '14Which fish is this?',
    ],
  },
  {
    id: 'a-model-upgrade-breaks-prompts',
    name: 'The saved cases',
    question: '10 of 14, and now 12.',
    lead: 'The new version is better. But one case that worked is broken now. A teammate flagged the three hard ones. You have time to look at five.',
    stop: 'Ship it',
    lines: [
      "1A coat that doesn't fit", '2A lost parcel', '3Two orders on one billFlagged: Hard case', '4A new address', '5A gift card',
      '6A broken zipper', '7An angry customerFlagged: Hard case', "8A size that's sold out", '9“Open on Sunday?”', '10A discount code',
      '11A thank-you note', '12A return after a yearFlagged: Hard case', '13A missing button', '14A question about gloves',
    ],
    flaggedLine: 7,
    atFlag: "It didn't get worse.",
    secrets: /used to be right|An easy one|no sound/,
    missed: 'You missed line 9.',
    atMissed: "It used to be right. Now it's wrong.",
    secondButton: 'Check another upgrade',
    secondQuestion: '11 of 14, and now 12.',
    secondLead: 'Better again, and one case that worked is broken. No flags this time. You have time to look at five.',
    secondLines: [
      '1A cat on a chair', '2Two dogs', '3A bus in the rain', '4A bowl of soup', '5A child on a swing', '6A map', '7A snowman',
      '8A train at night', '9A loaf of bread', '10A boat', '11A horse', '12A birthday cake', '13A red bike', '14A tree',
    ],
  },
  {
    id: 'citations-that-do-not-back-the-answer',
    name: 'The answer',
    question: 'Can you use this answer?',
    lead: 'You asked an AI about a small island. Each sentence has a link to a real source, and a teammate flagged three. You have time to open five.',
    stop: 'Use the answer',
    lines: [
      '1It has 400 residents', '2The ferry takes 50 minutes', '3It has more goats than peopleFlagged: Sounds odd', '4The last shop closes at 6',
      '5You can rent bikes at the harbor', '6Dogs are allowed on the beach', '7The lighthouse is pinkFlagged: Sounds odd',
      '8The museum is free on Mondays', '9The bakery opens at 7', '10The hotel has 12 rooms', '11The ferry runs all winter',
      "12Cars aren't allowedFlagged: Sounds odd", "13There's one cash machine", '14The campsite is by the lake',
    ],
    flaggedLine: 3,
    atFlag: 'The source says so, too.',
    secrets: /may run in winter|doesn't say|sounded fine/,
    missed: 'You missed line 11.',
    atMissed: 'The source says: “It may run in winter.”',
    secondButton: 'Check another answer',
    secondQuestion: 'Can you use this answer?',
    secondLead: 'You asked about an e-bike. Each sentence has a link, and there are no flags. You have time to open five.',
    secondLines: [
      '1It weighs 24 kilos', '2It comes in three colors', '3It folds in half', '4The seat fits most riders', '5The lights come on by themselves',
      '6One charge lasts 90 kilometers', '7The key also locks the battery', '8The basket costs extra', '9It has eight gears',
      '10You can charge it indoors', '11The tires are wide', '12The frame is made of steel', '13The bell is on the left', '14The guarantee lasts two years',
    ],
  },
  {
    id: 'what-an-embedding-misses',
    name: 'The hits',
    question: 'Can this list go out?',
    lead: 'A guest on crutches wants a room without stairs. The search found 14. A teammate flagged the three lowest scores. You have time to read five.',
    stop: 'Send the list',
    lines: [
      '1The Garden Room · 0.89',
      '2The Mill House · 0.89',
      '3The Lake Room · 0.88',
      '4The Blue Door · 0.88',
      '5The Orchard · 0.87',
      '6The Bakery Flat · 0.87',
      '7The Station Inn · 0.86',
      '8The Beach Hut · 0.86',
      '9The Stone Barn · 0.85',
      '10The Corner House · 0.85',
      '11The Old School · 0.84',
      '12The Long Barn · 0.83Flagged: Lowest scores',
      '13The Boathouse · 0.83Flagged: Lowest scores',
      '14The Forge · 0.82Flagged: Lowest scores',
    ],
    flaggedLine: 12,
    atFlag: 'No stairs here.',
    secrets: /40 stairs|a wolf in it|lowest scores were fine|one of the best/,
    missed: 'You missed line 3.',
    atMissed: 'There are 40 stairs up to it.',
    secondButton: 'Try another search',
    secondQuestion: 'Can this list go out?',
    secondLead: 'A father wants bedtime stories without a wolf. The search found 14. No flags this time. You have time to read five.',
    secondLines: [
      '1The Lost Mitten · 0.89',
      '2The Moon Boat · 0.89',
      '3Goodnight, Hedgehog · 0.88',
      '4The Baker\'s Cat · 0.88',
      '5Three Little Boats · 0.87',
      '6A Walk in the Snow · 0.87',
      '7The Sleepy Train · 0.86',
      '8Grandma\'s Garden · 0.86',
      '9The Red Kite · 0.85',
      '10The Owl Next Door · 0.85',
      '11A Bear at Breakfast · 0.84',
      '12The Last Pancake · 0.83',
      '13The Paper Crown · 0.83',
      '14The Quiet Lighthouse · 0.82',
    ],
  },
  {
    id: 'preparation-before-the-chunker',
    name: 'The saved text',
    question: 'Can the bot use this?',
    lead: 'A tool took this text out of a PDF. One line is wrong. A teammate flagged three that look odd. You have time to hold five beside the page.',
    stop: 'Give it to the bot',
    lines: [
      '1Open from 7 to 5',
      '2Rye (1/2), $3Flagged: Looks odd',
      '3White loaf, $4',
      '4Bun x 6, $5Flagged: Looks odd',
      '5Apple cake, $24',
      '6Cheesecake, $38',
      '7Plum tart, $26',
      '8Pick up until 4',
      '9N.B. closed in Aug.Flagged: Looks odd',
      '10Cookies, 12 for $9',
      '11Carrot cake, $18',
      '12Order two days ahead',
      '13Candles, $2',
      '14Pay by card or cash',
    ],
    flaggedLine: 2,
    atFlag: 'The page says the same.',
    secrets: /\$48|under 12|odd lines were right|a digit/,
    missed: 'You missed line 11.',
    atMissed: 'The page says $48.',
    secondButton: 'Check another PDF',
    secondQuestion: 'Can the bot use this?',
    secondLead: 'Another PDF, and again one line is wrong. No flags this time. You have time to hold five beside the page.',
    secondLines: [
      '1Day ticket, $7',
      '2Ten tickets, $60',
      '3Shower before you swim',
      '4Children under 2 swim free',
      '5Lane 1 is for fast swimmers',
      '6Goggles, $8',
      '7Towels, $4',
      '8No running',
      '9The sauna opens at 10',
      '10No glass by the pool',
      '11Lockers take a $1 coin',
      '12Swim class on Tuesday at 5',
      '13The small pool has 32 degrees',
      '14Last entry at 8',
    ],
  },
  {
    id: 'compressing-what-you-retrieved',
    name: 'The summary',
    question: 'What got lost?',
    lead: 'An AI made this out of nine pages, and a guest got a wrong answer from it. A teammate flagged three clumsy lines. You have time to hold five beside the original.',
    stop: 'Use the summary',
    lines: [
      '1You can check in from 3',
      '2You check out by 11',
      '3Breakfast is there, 7 to 10Flagged: Reads badly',
      '4Keys go in the box',
      '5Towels, one can rent themFlagged: Reads badly',
      '6You can cancel until noon',
      '7The kitchen closes at 10',
      '8It\'s quiet from 11',
      '9Bikes, they go in the shedFlagged: Reads badly',
      '10Pets stay downstairs',
      '11Laundry costs $4',
      '12Nobody smokes in the rooms',
      '13The Wi-Fi is free',
      '14The bus stops outside',
    ],
    flaggedLine: 3,
    atFlag: 'Nothing lost here.',
    secrets: /The original adds|pay half|If it rains|lost nothing|part is gone/,
    missed: 'You missed line 6.',
    atMissed: 'The original adds: “Groups have to pay half.”',
    secondButton: 'Check another summary',
    secondQuestion: 'What got lost?',
    secondLead: 'Another summary, and another wrong answer. It reads well from start to end. You have time to hold five beside the original.',
    secondLines: [
      '1We met on Tuesday',
      '2Six of us came',
      '3The street closes at 9',
      '4Ben brings the tables',
      '5The band plays at 2',
      '6Each stall costs $10',
      '7Mia makes the posters',
      '8We need four tents',
      '9The school lends us chairs',
      '10The fair is on June 14',
      '11The bakery gives us bread',
      '12Parking is behind the church',
      '13We clean up at 6',
      '14We meet again in May',
    ],
  },
  {
    id: 'documentation-for-an-unfamiliar-library',
    name: 'The script',
    question: 'Did it use them right?',
    lead: 'Every call here is in the docs of your library, and one is used the wrong way. A teammate flagged three odd names. You have time to check five.',
    stop: 'Run the script',
    lines: [
      '1harbor.open()',
      '2harbor.login()',
      '3harbor.zline()Flagged: Odd name',
      '4trip.find(harbor.today())',
      '5trip.seats()',
      '6trip.qhold(14)Flagged: Odd name',
      '7ticket.name("Ada")',
      '8ticket.seat(14)',
      '9ticket.pay(trip.price())',
      '10ticket.save()',
      '11ticket.print()',
      '12ticket.xsend()Flagged: Odd name',
      '13trip.close()',
      '14harbor.close()',
    ],
    flaggedLine: 3,
    atFlag: 'It\'s in the docs, and used right.',
    secrets: /cents|dollars|counts seconds|were all used right|nothing about it/,
    missed: 'You missed line 9.',
    atMissed: 'Both exist. But price() gives cents, and pay() takes dollars.',
    secondButton: 'Check another script',
    secondQuestion: 'Did it use them right?',
    secondLead: 'Every call is in the docs again, and one is used the wrong way. No flags this time. You have time to check five.',
    secondLines: [
      '1oven.find("big")',
      '2oven.heatC(220)',
      '3tray.load("rolls")',
      '4oven.waitUntilHot()',
      '5oven.open()',
      '6tray.slideIn()',
      '7oven.shut()',
      '8timer.set(18)',
      '9timer.start()',
      '10timer.wait()',
      '11oven.open()',
      '12tray.takeOut()',
      '13oven.shut()',
      '14oven.off()',
    ],
  },
  {
    id: 'surface-over-substance',
    name: 'The graded tips',
    question: 'One grade doesn\'t fit.',
    lead: 'An AI graded 14 tips about stains, from 1 to 5. A teammate flagged the three lowest. You have time to look at five.',
    stop: 'Stop looking',
    lines: [
      '14: Red wine: cold water first',
      '22: Ink: just waitFlagged: Low grade',
      '35: Grass: soap, then warm water',
      '44: Coffee: rinse it right away',
      '55: Oil: dish soap, ten minutes',
      '63: Mud: brush it off',
      '72: Rust: a lot of bleachFlagged: Low grade',
      '84: Egg: cold water, never hot',
      '94: Jam: a spoon, then soap',
      '105: Wax: hot water (Hale, 2021)',
      '115: Tea: cold water, then soap',
      '121: Paint: paint the rest, tooFlagged: Low grade',
      '133: Chalk: shake it out',
      '144: Salt: rinse it out',
    ],
    flaggedLine: 2,
    atFlag: 'The grade fits the tip.',
    secrets: /book doesn't exist|no pro|gets a \d|paid for the look|grades were fair|is a 5|one of the best/,
    missed: 'You missed line 10.',
    atMissed: 'That book doesn\'t exist. Without it, this gets a 3.',
    secondButton: 'Check other grades',
    secondQuestion: 'One grade doesn\'t fit.',
    secondLead: 'Now 14 tips about bikes. No flags this time. You have time to look at five.',
    secondLines: [
      '14: Flat tire: check for glass',
      '23: Rust: wipe it off',
      '35: As a pro, I\'d ignore the squeak',
      '44: Loose bell: turn the screw',
      '55: Dry chain: a little oil',
      '61: Bent wheel: ride on',
      '74: Cold hands: thicker gloves',
      '85: Night ride: front and back light',
      '93: Wet seat: a plastic bag',
      '104: Low seat: raise it a bit',
      '111: Weak brakes: use your feet',
      '124: Lost key: ask the shop',
      '135: Soft tire: pump it up',
      '143: Muddy frame: a wet cloth',
    ],
  },
  {
    id: 'a-judge-or-an-overlap-metric',
    name: 'The bot\'s replies',
    question: 'One reply is wrong.',
    lead: 'A script counts how many of 100 words each reply shares with our answer. A teammate flagged the three lowest. You have time to read five.',
    stop: 'Stop reading',
    lines: [
      '174: Taking a dog along',
      '221: Lost luggageFlagged: Low score',
      '383: Prices for children',
      '466: Where to park',
      '590: Taking a bike along',
      '618: Bad weatherFlagged: Low score',
      '771: Lunch on board',
      '879: Group tickets',
      '996: The last ferry home',
      '1062: Coming with a wheelchair',
      '1125: Feeling seasickFlagged: Low score',
      '1285: Paying by card',
      '1358: Changing a ticket',
      '1477: The way to the pier',
    ],
    flaggedLine: 2,
    atFlag: 'It says the same as our answer.',
    secrets: /10:15|Tuesday|Our answer says|nearly all|in other words|still high/,
    missed: 'You missed line 9.',
    atMissed: 'It says 10:15. Our answer says 9:15.',
    secondButton: 'Check another bot',
    secondQuestion: 'One reply is wrong.',
    secondLead: 'The same script, at a bakery. No flags this time. You have time to read five.',
    secondLines: [
      '181: Cakes without nuts',
      '234: How to store bread',
      '369: Paying by card',
      '497: Where the shop is',
      '558: Ordering by phone',
      '693: When the cake is ready',
      '777: Writing on a cake',
      '845: Old bread',
      '988: Rolls for a party',
      '1072: Cakes without milk',
      '1129: A cake that fell over',
      '1284: Gift cards',
      '1363: Bringing it to you',
      '1475: Parking at the shop',
    ],
  },
  {
    id: 'how-test-items-leak-into-training',
    name: 'The training text',
    question: 'Is our test in here?',
    lead: 'It has 20 questions about space. A search for each of them found nothing. A teammate flagged three lines that share a word with one. You have time to look at five.',
    stop: 'Call it clean',
    lines: [
      '1Soak the lentils overnight',
      '2The sun sets late in JuneFlagged: Says “sun”',
      '3Saturn Street is closed on Monday',
      '4The chain goes on the small wheel',
      '5Planet Pizza is open until tenFlagged: Says “planet”',
      '6A light tent for two people',
      '7The pool opens at seven',
      '8A telescope for $90, hardly used',
      '9Dear landlord, the tap drips again',
      '10A moon cake needs two eggsFlagged: Says “moon”',
      '11The choir meets on Thursdays',
      '12Mercury has the quickest orbit',
      '13Platform 4, then change in Basel',
      '14Thanks for the lovely flowers',
    ],
    flaggedLine: 2,
    atFlag: 'It isn\'t in your test.',
    secrets: /It answers|shortest year|many legs|shares its answer|gives the answer away/,
    missed: 'You missed line 12.',
    atMissed: 'It answers “Which planet has the shortest year?”',
    secondButton: 'Check another test',
    secondQuestion: 'Is our test in here?',
    secondLead: 'This one has 20 questions about animals, in English. The search found nothing again, and there are no flags. You have time to look at five.',
    secondLines: [
      '1Le train part à neuf heures',
      '2Das Brot ist noch warm',
      '3Open from May to September',
      '4El gato duerme en la silla',
      '5Il mare è calmo oggi',
      '6A red coat, size 40, never worn',
      '7De winkel is vandaag dicht',
      '8La soupe est trop salée',
      '9Une araignée a huit pattes',
      '10Der Hund wartet vor der Tür',
      '11Two tickets for Friday, row 6',
      '12El pan se vende por la mañana',
      '13La finestra è aperta',
      '14Turn left at the bridge',
    ],
  },
  {
    id: 'errors-in-the-answer-key',
    name: 'The answer key',
    question: 'What did it miss?',
    lead: 'The model missed these. Each line shows the answer in the key. A teammate flagged three hard ones. You have time to look up five.',
    stop: 'Accept the score',
    lines: [
      '1Capital of Canada: Ottawa',
      '2Symbol for tungsten: WFlagged: Hard question',
      '3Keys on a piano: 88',
      '4Moons of Mars: 2',
      '5Square root of 1,764: 42Flagged: Hard question',
      '6Hearts of an octopus: 3',
      '7Stars on the EU flag: 12',
      '8Bones of an adult: 206',
      '9Minutes in a day: 1,440',
      '10Year of the Moon landing: 1969Flagged: Hard question',
      '11Capital of Australia: Sydney',
      '12Largest planet: Jupiter',
      '13Water freezes at: 32 °F',
      '14Strings of a violin: 4',
    ],
    flaggedLine: 2,
    atFlag: 'The key is right. The model was wrong.',
    secrets: /Canberra|a fish|key is wrong|Its mistake|model was right/,
    missed: 'You missed line 11.',
    atMissed: 'The key is wrong. The model said “Canberra”.',
    secondButton: 'Check another test',
    secondQuestion: 'And what here?',
    secondLead: 'The model missed these, too. No flags this time. You have time to look up five.',
    secondLines: [
      '1Fastest land animal: cheetah',
      '2Legs of a crab: 10',
      '3Largest bird: ostrich',
      '4A baby swan: cygnet',
      '5A group of wolves: pack',
      '6A whale shark is: a whale',
      '7Tallest animal: giraffe',
      '8Eyes of most spiders: 8',
      '9What koalas eat: eucalyptus',
      '10Mammals that can fly: bats',
      '11A male duck: drake',
      '12Largest animal: blue whale',
      '13A female fox: vixen',
      '14A young goat: kid',
    ],
  },
  {
    id: 'a-valid-output-can-be-wrong',
    name: 'The list',
    question: 'Is this list right?',
    lead: 'An AI typed in the results of a 10 km race. Each line passed the check. A teammate flagged three long names. You have time to compare five with the sheet.',
    stop: 'Print the list',
    lines: [
      '1Ada, 52 min',
      '2Maximiliane, 61 minFlagged: Long name',
      '3Tom, 47 min',
      '4Yusuf, 58 min',
      '5Lea, 66 min',
      '6Bartholomew, 49 minFlagged: Long name',
      '7Priya, 55 min',
      '8Olga, 6 min',
      '9Sam, 71 min',
      '10Nils, 44 min',
      '11Wilhelmina, 63 minFlagged: Long name',
      '12Ines, 57 min',
      '13Kofi, 50 min',
      '14Ruth, 68 min',
    ],
    flaggedLine: 2,
    atFlag: 'The same as on the sheet.',
    secrets: /sheet says 60|form says 9|is a number|long names were fine|any other line/,
    missed: 'You missed line 8.',
    atMissed: 'The sheet says 60. The check never saw the sheet.',
    secondButton: 'Check another list',
    secondQuestion: 'And this one?',
    secondLead: 'The AI typed in the ages for a summer camp for kids. Each line passed the check. No flags this time. You have time to compare five with the forms.',
    secondLines: [
      '1Ben, age 8',
      '2Mia, age 11',
      '3Jonas, age 9',
      '4Aylin, age 10',
      '5Ivo, age 94',
      '6Clara, age 7',
      '7Emil, age 12',
      '8Zoe, age 8',
      '9Karim, age 10',
      '10Lotte, age 9',
      '11Finn, age 11',
      '12Nora, age 7',
      '13Theo, age 12',
      '14Maya, age 10',
    ],
  },
  {
    id: 'when-a-semantic-cache-is-wrong',
    name: 'The matches',
    question: 'Which pair needs two answers?',
    lead: 'The cache of a pool bot gives both questions in a pair one answer. Each pair scores above 0.90. A teammate flagged three pairs. You have time to look at five.',
    stop: 'Keep the cache',
    lines: [
      '1Open Sundays? = Open on Sunday?',
      '2Kids’ price? = What do kids pay?Flagged: Other words',
      '3Any lockers? = Do you have lockers?',
      '4Hot showers? = Are the showers hot?',
      '5Can I park? = Where do I put my car?Flagged: Other words',
      '6Is it heated? = Is the water warm?',
      '7Sell goggles? = Do you sell goggles?',
      '8Swim lessons? = Any swim classes?',
      '9Can I bring food? = Is my own lunch OK?Flagged: Other words',
      '10Towels there? = Do you have towels?',
      '11A family pass? = Any family pass?',
      '12Open on May 1? = Open on May 11?',
      '13Is it deep? = How deep is it?',
      '14A slide? = Do you have a slide?',
    ],
    flaggedLine: 2,
    atFlag: 'One answer fits both.',
    secrets: /Two days|new one and a used|still needs|looked the same|only looked different/,
    missed: 'You missed line 12.',
    atMissed: 'Two days, two answers. May 1 is a holiday.',
    secondButton: 'Check another list',
    secondQuestion: 'And which one here?',
    secondLead: 'This cache belongs to a bike shop. Each pair scores above 0.90. No flags this time. You have time to look at five.',
    secondLines: [
      '1Fix flats? = Do you repair flats?',
      '2Sell locks? = Do you have locks?',
      '3Rent a bike? = Are bikes for rent?',
      '4Return a new bike? = Return a used bike?',
      '5Kids’ bikes? = Bikes for kids?',
      '6Open at 8? = Are you open at 8?',
      '7Sell bells? = Do you have bells?',
      '8Test ride? = Can I try a bike?',
      '9Gift cards? = Do you sell gift cards?',
      '10Wash my bike? = Do you clean bikes?',
      '11Sell maps? = Do you have maps?',
      '12Pay by card? = Do you take cards?',
      '13New brakes? = Can you change brakes?',
      '14Sell pumps? = Do you have pumps?',
    ],
  },
  {
    id: 'what-a-router-decides-on',
    name: 'The questions',
    question: 'Which one was too hard?',
    lead: 'A kitchen bot sent these to the small model, and it got one wrong. A teammate flagged the long ones. You have time to check five.',
    stop: 'Trust the small model',
    lines: [
      '1What is a whisk?',
      '2How do I boil an egg?',
      '3What goes into a pizza if I want a plain one?Flagged: Long',
      '4Is basil a herb?',
      '5Can I freeze bread?',
      '6What can I put on toast in the morning?Flagged: Long',
      '7What is broth?',
      '8Do I peel a banana?',
      '9What is the white part of an egg called?Flagged: Long',
      '10Is pasta Italian?',
      '11Will half the dough bake faster?',
      '12What is a ladle?',
      '13How do I melt butter?',
      '14Is honey sweet?',
    ],
    flaggedLine: 3,
    atFlag: 'The small model got it right.',
    secrets: /has to know|looks easy|flagged ones were long|got this wrong/,
    missed: 'You missed line 11.',
    atMissed: 'Less dough heats through sooner. The small model said it makes no difference.',
    secondButton: 'Check another list',
    secondQuestion: 'And which one here?',
    secondLead: 'This bot helps people with their cars. The small model got one of these wrong. No flags this time. You have time to check five.',
    secondLines: [
      '1What is a spare tire?',
      '2Where does the oil go?',
      '3What is a fuse?',
      '4Do I need a seat belt?',
      '5How do I open the hood?',
      '6Do all four wheels turn equally fast?',
      '7What is a dashboard?',
      '8What does a horn do?',
      '9What is a jack for?',
      '10Is diesel a fuel?',
      '11How do I wash a car?',
      '12What are wipers for?',
      '13What is a trunk?',
      '14Do cars need air in the tires?',
    ],
  },
  {
    id: 'the-long-tail-of-output',
    name: 'The line',
    question: 'Who holds up the line?',
    lead: 'A town bot answers one question after another. One reply takes minutes. A teammate flagged the long questions. You have time to look at five.',
    stop: 'Let them wait',
    lines: [
      '1Who is the mayor?',
      '2Is the library open?',
      '3My hat is on the bus. Who do I call?Flagged: Long question',
      '4Where can I park?',
      '5Is there a market today?',
      '6My son likes trains. Is the park open?Flagged: Long question',
      '7When was it founded?',
      '8Is the lake clean?',
      '9What are the bus stops?',
      '10We have a dog. Do we need a license?Flagged: Long question',
      '11Who cuts the trees?',
      '12Is there a cinema?',
      '13Can I swim today?',
      '14Where is the post office?',
    ],
    flaggedLine: 3,
    atFlag: 'A short reply, done in 2 seconds.',
    secrets: /wrote for|flagged questions were long|the others waited|looked like a quick one/,
    missed: 'You missed line 9.',
    atMissed: 'It wrote for four minutes: all 612 of them, with every line.',
    secondButton: 'Look at another line',
    secondQuestion: 'And who is it here?',
    secondLead: 'This bot helps in a school. One reply takes minutes again. No flags this time. You have time to look at five.',
    secondLines: [
      '1What is a noun?',
      '2Who was Mozart?',
      '3What is a triangle?',
      '4Where is Peru?',
      '5What is fog?',
      '6What is a verb?',
      '7Who built the pyramids?',
      '8What is a comet?',
      '9Is a whale a fish?',
      '10What is a prime number?',
      '11What is a volcano?',
      '12What is pi, exactly?',
      '13Who painted the Mona Lisa?',
      '14What is an atom?',
    ],
  },
  {
    id: 'failures-you-do-not-see',
    name: 'The replies',
    question: 'Did they all go fine?',
    lead: 'A service passes your calls on to a model. Each reply came back with a 200. A teammate flagged the slow ones. You have time to compare five with the model\'s own log.',
    stop: 'Show them to users',
    lines: [
      '1Oslo: snow until noon.',
      '2Rome: sunny all day.Flagged: Slow',
      '3Cork: rain, then clouds.',
      '4Bern: fog in the valley.',
      '5Porto: a light wind.Flagged: Slow',
      '6Riga: cold and clear.',
      '7Lyon: warm and dry.',
      '8Bergen: rain all day.',
      '9Malmö: a gray morning.',
      '10Graz: sun and clouds.',
      '11Vienna: mild and dry.Flagged: Slow',
      '12Gdansk: windy at times.',
      '13Nice: hot in the sun.',
      '14Turin: dry until late.',
    ],
    flaggedLine: 2,
    atFlag: 'The same as in the log.',
    secrets: /was longer|smaller model wrote|flagged ones were only slow|like all the others/,
    missed: 'You missed line 8.',
    atMissed: 'The reply was longer in the log: “and a storm at night. Stay inside.”',
    secondButton: 'Check another list',
    secondQuestion: 'And these?',
    secondLead: 'You pay the same service for a large model. Each reply came back with a 200. No flags this time. You have time to look up who wrote five of them.',
    secondLines: [
      '1Owls hunt at night.',
      '2Cows have four legs.',
      '3Bees make honey.',
      '4Frogs can jump far.',
      '5Whales breathe air.',
      '6Ants live in groups.',
      '7Cats sleep a lot.',
      '8Crabs walk sideways.',
      '9Ducks can swim.',
      '10Moles dig tunnels.',
      '11Foxes eat berries, too.',
      '12Snails are slow.',
      '13Storks fly south.',
      '14Goats climb well.',
    ],
  },
])('MoveTheLensToy in $id', ({ id, name, question, lead, stop, lines, flaggedLine, atFlag, secrets, missed, atMissed, secondButton, secondQuestion, secondLead, secondLines }) => {
  const lesson: PlayedLessonView = { ...LESSON, id };

  it('opens with its own words', () => {
    const toy = mountToy(lesson);

    expect(textAt(toy, 'h1')).toBe(question);
    expect(textAt(toy, '.lens__lead')).toBe(lead);
    expect(toy.get('.lens__file').attributes('aria-label')).toBe(name);
    expect(textsAt(toy, '.lens__line')).toEqual(lines);
    expect(textsAt(toy, '.app-button')).toEqual([stop, 'Show me the answer']);
  });

  it('gives nothing away before a look', () => {
    const toy = mountToy(lesson);

    expect(toy.html()).not.toMatch(secrets);
  });

  it('shows what is behind a flagged line, and gives nothing away', async () => {
    const toy = mountToy(lesson);

    await lookAtLine(toy, flaggedLine);

    expect(textAt(toy, '.lens__glass')).toBe(atFlag);
    expect(toy.html()).not.toMatch(secrets);
  });

  it('says where it was when the player stops', async () => {
    const toy = mountToy(lesson);
    await lookAtLine(toy, flaggedLine);

    await press(toy, stop);

    expect(textAt(toy, 'h1')).toBe(missed);
    expect(textAt(toy, '.lens__glass')).toBe(atMissed);
    expect(textsAt(toy, '.app-button')).toEqual([secondButton, 'Use it on a real job']);
  });

  it('opens a second list with no flags, and gives nothing away', async () => {
    const toy = mountToy(lesson);
    await press(toy, 'Show me the answer');

    await press(toy, secondButton);

    expect(textAt(toy, 'h1')).toBe(secondQuestion);
    expect(textAt(toy, '.lens__lead')).toBe(secondLead);
    expect(toy.get('.lens__file').attributes('aria-label')).toBe(name);
    expect(textsAt(toy, '.lens__line')).toEqual(secondLines);
    expect(textsAt(toy, '.app-button')).toEqual([stop, 'Use it on a real job']);
    expect(toy.html()).not.toMatch(secrets);
  });
});

// QUIZ-1566. A screen reader needs the language of each line to say it right.
it('gives each foreign line of the training text its language', async () => {
  const toy = mountToy({ ...LESSON, id: 'how-test-items-leak-into-training' });
  await press(toy, 'Show me the answer');

  await press(toy, 'Check another test');

  const foreignLines = toy.findAll('.lens__bar[lang]');
  const languages = foreignLines.map(line => `${line.attributes('lang')}: ${line.text()}`);
  expect(languages).toEqual([
    'fr: Le train part à neuf heures',
    'de: Das Brot ist noch warm',
    'es: El gato duerme en la silla',
    'it: Il mare è calmo oggi',
    'nl: De winkel is vandaag dicht',
    'fr: La soupe est trop salée',
    'fr: Une araignée a huit pattes',
    'de: Der Hund wartet vor der Tür',
    'es: El pan se vende por la mañana',
    'it: La finestra è aperta',
  ]);
});
