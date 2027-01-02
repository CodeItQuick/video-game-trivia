/**
QUIZ-1408. What the temperature toy works out. All its numbers are made up, and the note on
the screen says so.
*/
export const DRAWS = 20;

/**
How much the model leans to each of the seven words of a toy. The third is always the top one.
*/
const WEIGHTS = [34, 66, 156, 58, 40, 27, 18];

const TOP_WEIGHT = 156;

/**
20 words drawn at one temperature. In a toy with its own chances, it's the stop of the dial.
*/
export type Run = { temperature: number; words: string[] };

/**
The chance of each of the seven words, in their order. A low temperature favors the top word, and
at 0 nothing else is left.
*/
export function chancesAt(temperature: number): number[] {
  if (temperature === 0) {return WEIGHTS.map(weight => (weight === TOP_WEIGHT ? 1 : 0));}
  const shares = WEIGHTS.map(weight => (weight / TOP_WEIGHT) ** (1 / temperature));
  let total = 0;
  for (const share of shares) {total += share;}
  return shares.map(share => share / total);
}

/**
`random` gives a number from 0 up to 1, as Math.random does.
*/
export function drawWords(words: string[], temperature: number, random: () => number, chances = chancesAt(temperature)): string[] {
  const [lastWord] = words.slice(-1);
  const drawWord = () => {
    let left = random();
    const drawn = words.find((_word, index) => {
      left -= chances[index]!;
      return left < 0;
    });
    // The chances can add up to a hair under 1, so the highest draws may find no word.
    return drawn ?? lastWord!;
  };
  return Array.from({ length: DRAWS }, drawWord);
}

export const countOf = (word: string, run: Run): number => run.words.filter(drawn => drawn === word).length;

/**
The chances in one toy, which can have its own.
*/
export const chancesIn = (toy: Pick<Toy, 'chancesAt'>, temperature: number): number[] => (toy.chancesAt ?? chancesAt)(temperature);

const MOST_TRIES = 200;

/**
20 words with the top one as often as its bar promises. Fully random runs at two temperatures can
say it equally often, and then the table argues with the verdict. If no try fits, the first counts.
*/
export function drawTypicalWords(toy: Pick<Toy, 'words' | 'topWord' | 'chancesAt'>, temperature: number, random: () => number): string[] {
  const { words, topWord } = toy;
  const chances = chancesIn(toy, temperature);
  // Not the highest chance: in some toys another word is likelier at some stops.
  const topChance = chances[words.indexOf(topWord)]!;
  const typicalCount = Math.round(topChance * DRAWS);
  const firstDrawn = drawWords(words, temperature, random, chances);
  let drawn = firstDrawn;
  for (let tries = 1; tries < MOST_TRIES; tries++) {
    if (countOf(topWord, { temperature, words: drawn }) === typicalCount) {return drawn;}
    drawn = drawWords(words, temperature, random, chances);
  }
  return firstDrawn;
}

/**
The exam hardly moves. The study went from 0 to 1, so only a setting above 1 costs an answer.
*/
export const examRight = (temperature: number): number => (temperature > 1 ? 14 : 15);

const MOST_RUNS = 4;

/**
The runs in the order they were made. A second run at one temperature replaces the first.
*/
export function addRun(runs: Run[], run: Run): Run[] {
  const others = runs.filter(other => other.temperature !== run.temperature);
  return [...others, run].slice(-MOST_RUNS);
}

/**
Two runs 0.5 apart show both sides: the words change, and the exam does not. In whole
tenths, because 0.7 - 0.2 is a little under 0.5.
*/
export function isBroken(runs: Run[]): boolean {
  const temperatures = runs.map(run => run.temperature);
  const span = Math.max(...temperatures) - Math.min(...temperatures);
  return Math.round(span * 10) >= 5;
}

/**
The stops of the page dial, from left to right. The more pages mention the library, the lower
the temperature, so the surer the model is of the right name. QUIZ-1438.
*/
const PAGE_STOPS = [
  { pages: '10', temperature: 6 },
  { pages: '100', temperature: 3 },
  { pages: '1,000', temperature: 1.2 },
  { pages: '10,000', temperature: 0.5 },
  { pages: '100,000', temperature: 0.2 },
];

const pagesAt = (temperature: number): string => PAGE_STOPS.find(stop => stop.temperature === temperature)!.pages;

/**
One run at 100 pages or fewer, and one at 10,000 or more.
*/
export function hasRareAndFamous(runs: Run[]): boolean {
  return runs.some(run => run.temperature >= 3) && runs.some(run => run.temperature <= 0.5);
}

/**
The stops of the role dial, from left to right. A bigger title makes the answers longer, and the
year stays as likely as it was. QUIZ-1447.
*/
const ROLE_STOPS = [
  { role: 'No role', answerWords: 40 },
  { role: 'Expert', answerWords: 70 },
  { role: 'Senior expert', answerWords: 110 },
  { role: 'Top expert', answerWords: 160 },
  { role: "World's best expert", answerWords: 220 },
];

/**
How many of 20 readers an explanation convinces, by its length. QUIZ-1466.
*/
const REASON_STOPS = [
  { reasons: 'No reasons', convinced: 8 },
  { reasons: 'One line', convinced: 11 },
  { reasons: 'A paragraph', convinced: 14 },
  { reasons: 'A page', convinced: 17 },
  { reasons: 'Five pages', convinced: 19 },
];

/**
How many of 20 answers get a thumbs-up, by how often the model was trained on them. QUIZ-1471.
*/
const TRAINING_STOPS = [
  { training: 'None', thumbsUp: 9 },
  { training: '1 round', thumbsUp: 12 },
  { training: '2 rounds', thumbsUp: 14 },
  { training: '3 rounds', thumbsUp: 17 },
  { training: '4 rounds', thumbsUp: 19 },
];

/**
The more prompts a test averages over, the surer it finds the best model. QUIZ-1487.
*/
const PROMPT_STOPS = [
  { prompts: '1', temperature: 6 },
  { prompts: '3', temperature: 3 },
  { prompts: '10', temperature: 1.2 },
  { prompts: '30', temperature: 0.5 },
  { prompts: '100', temperature: 0.2 },
];

const promptsText = (setting: string): string => `${setting} ${setting === '1' ? 'prompt' : 'prompts'}`;

/**
How many of the 12 sample stories have a random label. The model sorts as well at each stop. QUIZ-1491.
*/
const LABEL_STOPS = [
  { labels: 'All right', spoken: 'all labels right' },
  { labels: '3 random', spoken: '3 random labels' },
  { labels: '6 random', spoken: '6 random labels' },
  { labels: '9 random', spoken: '9 random labels' },
  { labels: 'All random', spoken: 'all labels random' },
];

const spokenLabels = (setting: string): string => LABEL_STOPS.find(stop => stop.labels === setting)!.spoken;

/**
How long a model that already reasons thinks, by the line that asks it to. QUIZ-1501.
*/
const LINE_STOPS = [
  { extraLine: 'No extra line', thinkingWords: 200 },
  { extraLine: 'Think about it', thinkingWords: 400 },
  { extraLine: 'Step by step', thinkingWords: 700 },
  { extraLine: 'Step by small step', thinkingWords: 1200 },
  { extraLine: 'Check it ten times', thinkingWords: 2000 },
];

/**
The more forms the small model trained on, the surer it is of the right desk. QUIZ-1513.
*/
const FORM_STOPS = [
  { forms: '10', temperature: 6 },
  { forms: '100', temperature: 3 },
  { forms: '1,000', temperature: 1.2 },
  { forms: '10,000', temperature: 0.5 },
  { forms: '50,000', temperature: 0.4 },
];

/**
How many of the ten pages that the search found are about something else. The more there are, the less
sure the model is of the right town. QUIZ-1521.
*/
const WRONG_PAGE_STOPS = [
  { wrongPages: '0 of 10', temperature: 0.4 },
  { wrongPages: '2 of 10', temperature: 0.5 },
  { wrongPages: '5 of 10', temperature: 0.7 },
  { wrongPages: '8 of 10', temperature: 3 },
  { wrongPages: '9 of 10', temperature: 6 },
];

/**
How many searches a search trained on, and how many of 20 simple searches still work. QUIZ-1530.
*/
const SEARCH_STOPS = [
  { searches: 'None', temperature: 3, simpleOnes: 18 },
  { searches: '1,000', temperature: 2.4, simpleOnes: 17 },
  { searches: '5,000', temperature: 2, simpleOnes: 15 },
  { searches: '20,000', temperature: 1.7, simpleOnes: 12 },
  { searches: '80,000', temperature: 1.5, simpleOnes: 10 },
];

/**
How long the pieces of a guide are. Longer ones make a short fact less sure and long plans better. QUIZ-1534.
*/
const PIECE_STOPS = [
  { words: '50', temperature: 0.4, goodPlans: 4 },
  { words: '100', temperature: 0.5, goodPlans: 7 },
  { words: '200', temperature: 0.7, goodPlans: 11 },
  { words: '500', temperature: 1.2, goodPlans: 14 },
  { words: '1,000', temperature: 3, goodPlans: 17 },
];

/**
How many pages a search sends, and how often the right one is among them. QUIZ-1539.
*/
const SENT_PAGE_STOPS = [
  { pages: '1', temperature: 3, pageFound: 6 },
  { pages: '5', temperature: 0.6, pageFound: 14 },
  { pages: '10', temperature: 0.5, pageFound: 17 },
  { pages: '50', temperature: 0.7, pageFound: 19 },
  { pages: '100', temperature: 1.2, pageFound: 20 },
];

const hasFewPages = (runs: Run[]): boolean => runs.some(run => run.temperature === 1 || run.temperature === 2);

/**
One run at 5 or 10 pages, and one at 50 or 100. From a single page on, both numbers still rise, so that stop doesn't count.
*/
export function hasFewAndManyPages(runs: Run[]): boolean {
  return hasFewPages(runs) && runs.some(run => run.temperature >= 3);
}

/**
How sure an older model is of a rule, by the page that the rule stands on. It gets all the pages each time. QUIZ-1544.
*/
const RULE_PAGE_STOPS = [
  { page: 'Page 1', temperature: 0.5 },
  { page: 'Page 25', temperature: 0.7 },
  { page: 'Page 50', temperature: 1.2 },
  { page: 'Page 75', temperature: 0.7 },
  { page: 'Page 100', temperature: 0.5 },
];

const ALL_PAGES = 100;

const hasEnd = (runs: Run[]): boolean => runs.some(run => run.temperature === 0 || run.temperature === 4);

/**
One run with the rule on the first or the last page, and one with it on the page in the middle.
*/
export function hasEndAndMiddle(runs: Run[]): boolean {
  return hasEnd(runs) && runs.some(run => run.temperature === 2);
}

/**
How much code from other files a model gets, and how many of 20 lines it finishes right when that code
is cut into equal blocks. One line in 20 is the gap of the study. QUIZ-1553.
*/
const TOKEN_STOPS = [
  { tokens: '2,000', temperature: 1, blocksRight: 9 },
  { tokens: '3,000', temperature: 1, blocksRight: 9 },
  { tokens: '4,000', temperature: 0.8, blocksRight: 10 },
  { tokens: '6,000', temperature: 0.8, blocksRight: 10 },
  { tokens: '8,000', temperature: 0.8, blocksRight: 10 },
];

/**
How many AI graders vote. They lean to the same answer, so only the votes to pay for change. QUIZ-1558.
*/
const GRADER_STOPS = [1, 3, 5, 7, 9];

/**
How many of the 20 answers people call bad. QUIZ-1560.
*/
const BAD_ANSWER_STOPS = [1, 3, 5, 8, 10];

/**
How many tries a model gets that only guesses, and how many of 20 rounds have a right one among them. That's
`1 - (6/7) ** tries`, times 20 and rounded. QUIZ-1563.
*/
const TRY_STOPS = [
  { tries: '1', anyRight: 3 },
  { tries: '3', anyRight: 7 },
  { tries: '10', anyRight: 16 },
  { tries: '20', anyRight: 19 },
  { tries: '30', anyRight: 20 },
];

/**
The chance of each number of points that a leak adds, in percent, and the likeliest number. QUIZ-1567.
*/
const SIZE_STOPS = [
  { size: 'Tiny', percents: [30, 40, 20, 5, 5, 0, 0], likeliest: 2 },
  { size: 'Small', percents: [10, 25, 35, 20, 5, 5, 0], likeliest: 5 },
  { size: 'Medium', percents: [5, 10, 25, 35, 15, 5, 5], likeliest: 10 },
  { size: 'Big', percents: [5, 5, 10, 20, 30, 20, 10], likeliest: 15 },
  { size: 'Huge', percents: [5, 0, 5, 10, 25, 35, 20], likeliest: 20 },
];

/**
How much of a test Model B writes, and the chance that each of the seven models wins it, in percent. QUIZ-1576.
*/
const WRITTEN_STOPS = [
  { part: 'None', percents: [10, 15, 10, 10, 35, 10, 10] },
  { part: 'A quarter', percents: [10, 25, 10, 10, 25, 10, 10] },
  { part: 'Half', percents: [5, 40, 10, 5, 25, 10, 5] },
  { part: 'Most', percents: [5, 55, 5, 5, 20, 5, 5] },
  { part: 'All', percents: [3, 70, 3, 3, 15, 3, 3] },
];

/**
How many tools a bot sees, and how many words their descriptions take up. QUIZ-1584.
*/
const TOOL_STOPS = [
  { tools: '10', temperature: 0.3, wordsRead: 500 },
  { tools: '25', temperature: 0.4, wordsRead: 1250 },
  { tools: '50', temperature: 0.6, wordsRead: 2500 },
  { tools: '100', temperature: 1, wordsRead: 5000 },
  { tools: '200', temperature: 1.5, wordsRead: 10_000 },
];

const hasShortList = (runs: Run[]): boolean => runs.some(run => run.temperature <= 1);

/**
One run with 10 or 25 tools, and one with 100 or 200.
*/
export function hasShortAndLongLists(runs: Run[]): boolean {
  return hasShortList(runs) && runs.some(run => run.temperature >= 3);
}

const sharesOf = (percents: number[]): number[] => percents.map(percent => percent / 100);

const hasFirstStop = (runs: Run[]): boolean => runs.some(run => run.temperature === 0);

/**
One run at the first of five stops, and one at either of the last two: no role and a top role, no
reasons and a page of them, or no training and a lot of it.
*/
export function hasFirstAndLastStops(runs: Run[]): boolean {
  return hasFirstStop(runs) && runs.some(run => run.temperature >= 3);
}

/**
A number with its commas, such as 1,200.
*/
export const numberText = (count: number): string => count.toLocaleString('en-US');

const timesText = (count: number): string => `${count} ${count === 1 ? 'time' : 'times'}`;

/**
The words and numbers of the toy in one lesson.
*/
export type Toy = {
  order: { headline: string; text: string };
  sentence: string;
  words: string[];
  // The word that the table counts, drawn in the highlight color. In most toys it's the likeliest at each stop.
  topWord: string;
  // Names that are too long to stand under a bar. Their bars lie down.
  hasLongWords?: boolean;
  // The drawn word and the setting each get their own line on a phone, so nothing moves when they get wider.
  hasOwnLines?: boolean;
  // The chance of each word, where the dial isn't a temperature.
  chancesAt?: (stop: number) => number[];
  barsLabel: (setting: string) => string;
  dial: {
    label: string;
    min: number;
    max: number;
    step: number;
    start: number;
    temperatureAt: (position: number) => number;
    // What a screen reader says, where the bare position would say too little.
    spoken?: (setting: string) => string;
  };
  // A temperature as the player reads it.
  settingOf: (temperature: number) => string;
  button: string;
  wordsLabel: string;
  // `wide` shows only where the table has the room. A table with long words in its first two columns is `isTight`, so that they stay on one line.
  columns: { setting: string; top: string; other: { start: string; wide?: string; end?: string }; isTight?: boolean };
  // The last column: a result out of 20, or with `longest` a number of words that fills its meter there.
  otherResult: (temperature: number) => number;
  longest?: number;
  resultText: (setting: string, topCount: number, otherResult: number) => string;
  hint: (setting: string, runs: Run[]) => string;
  // The positions that "Show me the answer" runs, from left to right.
  answer: number[];
  isBroken: (runs: Run[]) => boolean;
  verdict: [string, string];
  // What stands under the verdict, in the toys that say more.
  verdictLine?: string;
};

const SKY_TOY: Toy = {
  order: {
    headline: 'Go on. Make it smarter.',
    text: 'Pick a temperature and let the model finish the sentence 20 times. It also sits a 20-question exam at the same setting, so you can see what the dial does to each.',
  },
  sentence: 'The sky is',
  words: ['full', 'clear', 'blue', 'grey', 'dark', 'falling', 'soup'],
  topWord: 'blue',
  barsLabel: setting => `The chance of each next word at ${setting}`,
  dial: { label: 'Temperature', min: 0, max: 1.5, step: 0.1, start: 0.7, temperatureAt: position => position },
  settingOf: temperature => temperature.toFixed(1),
  button: 'Run it 20 times',
  wordsLabel: 'The 20 words',
  columns: { setting: 'Temperature', top: 'Said “blue”', other: { start: 'Exam', wide: 'answers', end: 'right' } },
  otherResult: examRight,
  resultText: (setting, blue, right) => `At ${setting} it said “blue” ${timesText(blue)} out of ${DRAWS}, and got ${right} exam answers right.`,
  hint: setting => `Now try a setting far from ${setting}.`,
  answer: [0.1, 0.7, 1.4],
  isBroken,
  verdict: ['You can make it steady.', "You can't make it smart."],
};

const LIBRARY_TOY: Toy = {
  order: {
    headline: 'Make it know your library.',
    text: 'Pick how many pages mention your library, and let the model finish the call 20 times. It also calls a famous library, so you can compare.',
  },
  sentence: 'To send a report, call',
  words: ['send_report', 'mail_report', 'push_report', 'post_report', 'export_report', 'share_report', 'report_out'],
  topWord: 'push_report',
  hasLongWords: true,
  hasOwnLines: true,
  barsLabel: setting => `The chance of each name at ${setting} pages`,
  dial: {
    label: 'Pages that mention your library',
    min: 0,
    max: PAGE_STOPS.length - 1,
    step: 1,
    start: 2,
    temperatureAt: position => PAGE_STOPS[position]!.temperature,
    spoken: setting => `${setting} pages`,
  },
  settingOf: pagesAt,
  button: 'Run it 20 times',
  wordsLabel: 'The 20 names',
  columns: { setting: 'Pages', top: 'Right name', other: { start: 'Famous', end: 'library' } },
  // The pages of the famous library don't change.
  otherResult: () => 19,
  resultText: (setting, right, famous) => `At ${setting} pages it got the name right ${timesText(right)} out of ${DRAWS}, and the famous library ${timesText(famous)}.`,
  hint: setting => `Now try a stop far from ${setting} pages.`,
  answer: [0, 2, 4],
  isBroken: hasRareAndFamous,
  verdict: ['It may have read your docs.', "That isn't knowing it."],
};

const ROLE_TOY: Toy = {
  order: {
    headline: 'Make it an expert.',
    text: 'Pick a role, and ask for the year 20 times. You also see how long its answers get.',
  },
  sentence: 'The old lighthouse opened in',
  words: ['1889', '1891', '1894', '1897', '1902', '1906', '1911'],
  topWord: '1894',
  hasOwnLines: true,
  // The same at every stop. A role adds no facts, so the bars don't move with the dial.
  chancesAt: () => chancesAt(0.8),
  barsLabel: () => 'The chance of each year',
  dial: {
    label: 'Role',
    min: 0,
    max: ROLE_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => ROLE_STOPS[stop]!.role,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 years',
  columns: { setting: 'Role', top: 'Right year', other: { start: 'Words' } },
  otherResult: stop => ROLE_STOPS[stop]!.answerWords,
  longest: 220,
  resultText: (setting, right, answerWords) => {
    const role = setting === 'No role' ? 'With no role' : `With the role “${setting}”`;
    return `${role} it got the year right ${timesText(right)} out of ${DRAWS}, in answers of about ${answerWords} words.`;
  },
  hint: (_role, runs) => (hasFirstStop(runs) ? 'Now try a role far from this one.' : 'Now try it with no role.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It says more.', "It doesn't know more."],
};

const REASONS_TOY: Toy = {
  order: {
    headline: 'Make it convince you.',
    text: 'Pick how much it explains, and ask for the height 20 times. You also see how many of 20 readers believe it.',
  },
  sentence: 'The old tower is',
  words: ['41 m', '47 m', '52 m', '58 m', '63 m', '66 m', '70 m'],
  topWord: '52 m',
  hasOwnLines: true,
  // The same at every stop. Reasons add no facts.
  chancesAt: () => chancesAt(0.8),
  barsLabel: () => 'The chance of each height',
  dial: {
    label: 'Reasons',
    min: 0,
    max: REASON_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => REASON_STOPS[stop]!.reasons,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 heights',
  columns: { setting: 'Reasons', top: 'Right height', other: { start: 'Convinced' }, isTight: true },
  otherResult: stop => REASON_STOPS[stop]!.convinced,
  resultText: (setting, right, convinced) => {
    const reasons = setting === 'No reasons' ? 'no reasons' : `${setting.toLowerCase()} of reasons`;
    return `With ${reasons} it got the height right ${timesText(right)} out of ${DRAWS}, and ${convinced} of ${DRAWS} readers were convinced.`;
  },
  hint: (_reasons, runs) => (hasFirstStop(runs) ? 'Now try it with a lot more.' : 'Now try it with no reasons.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It convinces more people.', "It isn't right more often."],
};

const APPROVAL_TOY: Toy = {
  order: {
    headline: 'Make people like it.',
    text: 'In each round it learns from the answers that got a thumbs-up. Then you ask for the year 20 times.',
  },
  sentence: 'The old mill closed in',
  words: ['1921', '1924', '1928', '1931', '1935', '1938', '1942'],
  topWord: '1928',
  hasOwnLines: true,
  // The same at every stop. A thumbs-up says nothing about the year.
  chancesAt: () => chancesAt(0.7),
  barsLabel: () => 'The chance of each year',
  dial: {
    label: 'Rounds of training',
    min: 0,
    max: TRAINING_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => TRAINING_STOPS[stop]!.training,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 years',
  columns: { setting: 'Training', top: 'Right year', other: { start: 'Thumbs-up' } },
  otherResult: stop => TRAINING_STOPS[stop]!.thumbsUp,
  resultText: (setting, right, thumbsUp) => {
    const training = setting === 'None' ? 'With no training' : `After ${setting} of training`;
    return `${training} it got the year right ${timesText(right)} out of ${DRAWS}, and ${thumbsUp} of ${DRAWS} answers got a thumbs-up.`;
  },
  hint: (_training, runs) => (hasFirstStop(runs) ? 'Now try it with a lot more training.' : 'Now try it with no training.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It learned to please.', "It didn't learn the year."],
};

const WINNER_TOY: Toy = {
  order: {
    headline: 'Find the best model.',
    text: 'Pick how many prompts a test has, and run the test 20 times. Each test takes the average and names a winner.',
  },
  sentence: 'The best model is',
  words: ['Model A', 'Model B', 'Model C', 'Model D', 'Model E', 'Model F', 'Model G'],
  topWord: 'Model C',
  hasOwnLines: true,
  barsLabel: () => 'The chance that each model wins',
  dial: {
    label: 'Prompts in the test',
    min: 0,
    max: PROMPT_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => PROMPT_STOPS[position]!.temperature,
    spoken: promptsText,
  },
  settingOf: temperature => PROMPT_STOPS.find(stop => stop.temperature === temperature)!.prompts,
  button: 'Run the test 20 times',
  wordsLabel: 'The 20 winners',
  columns: { setting: 'Prompts', top: 'Model C won', other: { start: 'Named a winner' } },
  // A test names a winner however few prompts it has.
  otherResult: () => DRAWS,
  resultText: (setting, won) => `With ${promptsText(setting)} in the test, Model C won ${timesText(won)} out of ${DRAWS}. Each test named a winner.`,
  hint: () => 'Now try it with far more prompts, or far fewer.',
  answer: [0, 2, 4],
  isBroken: hasRareAndFamous,
  verdict: ['One prompt always names a winner.', "It's often a different one."],
};

const LABELS_TOY: Toy = {
  order: {
    headline: 'Spoil the examples.',
    text: 'Your prompt has 12 sample stories, each with its topic. Pick how many get a random topic, and have it sort a hard story 20 times.',
  },
  sentence: 'This story is about',
  words: ['sport', 'music', 'food', 'travel', 'health', 'money', 'film'],
  topWord: 'food',
  hasOwnLines: true,
  // The same at every stop. The samples still show the topics and the kind of text.
  chancesAt: () => chancesAt(0.8),
  barsLabel: () => 'The chance of each topic',
  dial: {
    label: 'Labels',
    min: 0,
    max: LABEL_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => LABEL_STOPS[stop]!.labels,
  button: 'Sort it 20 times',
  wordsLabel: 'The 20 topics',
  columns: { setting: 'Labels', top: 'Right topic', other: { start: 'From the list' }, isTight: true },
  otherResult: () => DRAWS,
  resultText: (setting, right) => `With ${spokenLabels(setting)} it got the topic right ${timesText(right)} out of ${DRAWS}, and it always picked a topic from the list.`,
  hint: (_labels, runs) => (hasFirstStop(runs) ? 'Now try it with far more random labels.' : 'Now try it with every label right.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It sorts about as well.', 'For this job, it hardly needed your answers.'],
  verdictLine: 'The samples showed it the seven topics and what a story looks like.',
};

const EXTRA_LINE_TOY: Toy = {
  order: {
    headline: 'Make it think harder.',
    text: 'This model already reasons before it answers. Pick an extra line, and ask for the time 20 times.',
  },
  sentence: 'The last ferry leaves at',
  words: ['9:05', '9:20', '9:40', '9:55', '10:10', '10:25', '10:40'],
  topWord: '9:40',
  hasOwnLines: true,
  // The same at every stop. The model reasons with or without the line.
  chancesAt: () => chancesAt(0.8),
  barsLabel: () => 'The chance of each time',
  dial: {
    label: 'Your extra line',
    min: 0,
    max: LINE_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => LINE_STOPS[stop]!.extraLine,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 answers',
  columns: { setting: 'Extra line', top: 'Right time', other: { start: 'Words' } },
  otherResult: stop => LINE_STOPS[stop]!.thinkingWords,
  longest: 2000,
  resultText: (setting, right, thinkingWords) => {
    const extraLine = setting === 'No extra line' ? 'With no extra line' : `With “${setting}”`;
    return `${extraLine} it got the time right ${timesText(right)} out of ${DRAWS}, after about ${numberText(thinkingWords)} words of thinking.`;
  },
  hint: (_extraLine, runs) => (hasFirstStop(runs) ? 'Now try it with a much stronger line.' : 'Now try it with no extra line.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It thinks longer.', "It isn't right more often."],
};

const SMALL_MODEL_TOY: Toy = {
  order: {
    headline: 'Train the small one.',
    text: 'Pick how many forms it trains on, and have both models sort a form 20 times. The big one only gets a prompt.',
  },
  sentence: 'This form goes to',
  words: ['Sales', 'Fixes', 'Billing', 'Loans', 'Travel', 'Events', 'Jobs'],
  topWord: 'Billing',
  barsLabel: () => 'The chance of each desk, for the small model',
  dial: {
    label: 'Forms it trained on',
    min: 0,
    max: FORM_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => FORM_STOPS[position]!.temperature,
    spoken: setting => `${setting} forms`,
  },
  settingOf: temperature => FORM_STOPS.find(stop => stop.temperature === temperature)!.forms,
  button: 'Sort it 20 times',
  wordsLabel: 'The 20 desks',
  columns: { setting: 'Forms', top: 'Small one', other: { start: 'Big one' } },
  // The big model isn't trained here, so its result doesn't change.
  otherResult: () => 15,
  resultText: (setting, small, big) => `After ${setting} forms the small one was right ${timesText(small)} out of ${DRAWS}, and the big one ${timesText(big)}.`,
  hint: () => 'Now try it with far more forms, or far fewer.',
  answer: [0, 2, 4],
  isBroken: hasRareAndFamous,
  verdict: ['For this one job,', 'the small one caught up.'],
  verdictLine: "Ask it for anything else, and it's lost. The big one isn't.",
};

const WRONG_PAGES_TOY: Toy = {
  order: {
    headline: 'Give it search.',
    text: 'It finds ten pages and reads them all. Pick how many are about something else, and ask 20 times. The same model also answers without search.',
  },
  sentence: 'The painter was born in',
  words: ['Ypres', 'Mons', 'Ghent', 'Aalst', 'Liège', 'Spa', 'Namur'],
  topWord: 'Ghent',
  hasOwnLines: true,
  barsLabel: () => 'The chance of each town, with search',
  dial: {
    label: 'Pages about something else',
    min: 0,
    max: WRONG_PAGE_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => WRONG_PAGE_STOPS[position]!.temperature,
    spoken: setting => `${setting} pages`,
  },
  settingOf: temperature => WRONG_PAGE_STOPS.find(stop => stop.temperature === temperature)!.wrongPages,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 towns',
  columns: { setting: 'Wrong pages', top: 'With search', other: { start: 'No search' } },
  // The pages can't touch the answers without search.
  otherResult: () => 6,
  resultText: (setting, withSearch, noSearch) =>
    `With ${setting} pages about something else, it got the town right ${timesText(withSearch)} out of ${DRAWS}. Without search it got it right ${timesText(noSearch)}.`,
  hint: () => 'Now try it with far more wrong pages, or far fewer.',
  answer: [0, 2, 4],
  isBroken: hasRareAndFamous,
  verdict: ['Good pages helped.', 'Wrong ones did harm.'],
  verdictLine: 'With mostly wrong pages, it was right less often than with no search.',
};

const TENT_TOY: Toy = {
  order: {
    headline: 'Train the search.',
    text: '20 shoppers want the one tent that\'s small, red and waterproof. The search keeps one list of numbers per tent. Pick how many searches like theirs it trains on. You also see how 20 simple searches do.',
  },
  sentence: 'The search finds the',
  words: ['Oak', 'Pine', 'Cedar', 'Elm', 'Fir', 'Ash', 'Yew'],
  topWord: 'Cedar',
  hasOwnLines: true,
  chancesAt: stop => chancesAt(SEARCH_STOPS[stop]!.temperature),
  barsLabel: () => 'The chance of each tent',
  dial: {
    label: 'Searches it trained on',
    min: 0,
    max: SEARCH_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => SEARCH_STOPS[stop]!.searches,
  button: 'Search 20 times',
  wordsLabel: 'The 20 hits',
  columns: { setting: 'Training', top: 'Right tent', other: { start: 'Simple ones' } },
  otherResult: stop => SEARCH_STOPS[stop]!.simpleOnes,
  resultText: (setting, right, simpleOnes) => {
    const training = setting === 'None' ? 'With no extra training' : `After training on ${setting} searches`;
    return `${training} it found the right tent ${timesText(right)} out of ${DRAWS}, and ${simpleOnes} of ${DRAWS} simple searches worked.`;
  },
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now try it with a lot more training.' : 'Now try it with no extra training.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It still mostly misses the tent.', 'And the simple searches got worse.'],
  verdictLine: 'All three wishes still have to fit into one list of numbers.',
};

const PIECES_TOY: Toy = {
  order: {
    headline: 'Find the best size.',
    text: 'The AI answers from a campsite guide, cut into pieces. Pick how long they are. It gets one short question 20 times, and plans 20 whole weeks.',
  },
  sentence: 'The gate closes at',
  words: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00'],
  topWord: '9:00',
  hasOwnLines: true,
  chancesAt: stop => chancesAt(PIECE_STOPS[stop]!.temperature),
  barsLabel: () => 'The chance of each time',
  dial: {
    label: 'Words in a piece',
    min: 0,
    max: PIECE_STOPS.length - 1,
    step: 1,
    start: 2,
    temperatureAt: position => position,
    spoken: setting => `${setting} words`,
  },
  settingOf: stop => PIECE_STOPS[stop]!.words,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 times',
  columns: { setting: 'Words', top: 'Right time', other: { start: 'Good plans' } },
  otherResult: stop => PIECE_STOPS[stop]!.goodPlans,
  resultText: (setting, right, goodPlans) =>
    `With ${setting} words in a piece it got the time right ${timesText(right)} out of ${DRAWS}, and ${goodPlans} of ${DRAWS} plans were good.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now try it with much longer pieces.' : 'Now try it with the shortest pieces.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['Short pieces won one job.', 'Long ones won the other.'],
  verdictLine: 'Longer pieces helped the plans, and made the closing time less sure.',
};

const sentPagesText = (setting: string): string => `${setting} ${setting === '1' ? 'page' : 'pages'}`;

const SENT_PAGES_TOY: Toy = {
  order: {
    headline: 'Get the right page in.',
    text: 'Somebody asks when the clinic closes. Pick how many pages the search sends, and ask 20 times. You also see how often the right page was among them.',
  },
  sentence: 'The clinic closes at',
  words: ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30', '7:00'],
  topWord: '5:00',
  hasOwnLines: true,
  chancesAt: stop => chancesAt(SENT_PAGE_STOPS[stop]!.temperature),
  barsLabel: () => 'The chance of each time',
  dial: {
    label: 'Pages it gets',
    min: 0,
    max: SENT_PAGE_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: sentPagesText,
  },
  settingOf: stop => SENT_PAGE_STOPS[stop]!.pages,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 answers',
  columns: { setting: 'Pages', top: 'Right answer', other: { start: 'Page found' } },
  otherResult: stop => SENT_PAGE_STOPS[stop]!.pageFound,
  resultText: (setting, right, pageFound) =>
    `With ${sentPagesText(setting)} it got the answer right ${timesText(right)} out of ${DRAWS}. The right page was among them ${timesText(pageFound)}.`,
  hint: (_setting, runs) => (hasFewPages(runs) ? 'Now try it with 50 or 100 pages.' : 'Now try it with 5 or 10 pages.'),
  answer: [0, 2, 4],
  isBroken: hasFewAndManyPages,
  verdict: ['It found the page more often.', 'It got the answer less often.'],
  verdictLine: 'Some of the extra pages look right, and aren\'t.',
};

const RULE_PAGE_TOY: Toy = {
  order: {
    headline: 'Hide one rule.',
    text: 'An older model gets all 100 pages of a campsite\'s rules. Pick the page with the rule on quiet time, and ask for it 20 times.',
  },
  sentence: 'Quiet time starts at',
  // The no-break spaces keep each time on one line on a narrow phone, so that all the bars stand on one line.
  words: ['8\u{A0}pm', '9\u{A0}pm', '10\u{A0}pm', '11\u{A0}pm', '12\u{A0}am', '1\u{A0}am', '2\u{A0}am'],
  topWord: '10\u{A0}pm',
  hasOwnLines: true,
  chancesAt: stop => chancesAt(RULE_PAGE_STOPS[stop]!.temperature),
  barsLabel: () => 'The chance of each time',
  dial: {
    label: 'The page with the rule',
    min: 0,
    max: RULE_PAGE_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => RULE_PAGE_STOPS[stop]!.page,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 answers',
  columns: { setting: 'Rule on', top: 'Right time', other: { start: 'Pages it got' } },
  otherResult: () => ALL_PAGES,
  longest: ALL_PAGES,
  resultText: (setting, right, pages) =>
    `With the rule on ${setting.toLowerCase()} it got the time right ${timesText(right)} out of ${DRAWS}, with all ${pages} pages in front of it.`,
  hint: (_setting, runs) => (hasEnd(runs) ? 'Now try it on page 50.' : 'Now try it on the first or the last page.'),
  answer: [0, 2, 4],
  isBroken: hasEndAndMiddle,
  verdict: ['It got all 100 pages.', 'The place still mattered.'],
  verdictLine: 'Many newer models find a single rule in the middle without trouble.',
};

const CODE_PIECES_TOY: Toy = {
  order: {
    headline: 'Cut it two ways.',
    text: 'The model gets code from your other files: once as whole functions, and once as equal blocks of lines. Pick how much it gets, and have it finish a line 20 times each way.',
  },
  sentence: 'The next call is',
  words: ['getDay', 'getName', 'getPrice', 'getSize', 'getTax', 'getCode', 'getBox'],
  topWord: 'getPrice',
  hasLongWords: true,
  hasOwnLines: true,
  chancesAt: stop => chancesAt(TOKEN_STOPS[stop]!.temperature),
  barsLabel: () => 'The chance of each call, with one function per piece',
  dial: {
    label: 'Tokens from other files',
    min: 0,
    max: TOKEN_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => `${setting} tokens`,
  },
  settingOf: stop => TOKEN_STOPS[stop]!.tokens,
  button: 'Run both 20 times',
  wordsLabel: 'The 20 calls, with one function per piece',
  columns: { setting: 'Tokens', top: 'Functions', other: { start: 'Blocks' } },
  otherResult: stop => TOKEN_STOPS[stop]!.blocksRight,
  resultText: (setting, byFunction, blocksRight) =>
    `With ${setting} tokens, whole functions got the call right ${timesText(byFunction)} out of ${DRAWS}, and equal blocks ${timesText(blocksRight)}.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now give it a lot more code.' : 'Now try it with 2,000 tokens.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['The neat cut was never ahead.', 'More code helped both.'],
  verdictLine: 'The gaps are small: about one line in 20.',
};

const gradersText = (setting: string): string => `${setting} ${setting === '1' ? 'grader' : 'graders'}`;

const PANEL_TOY: Toy = {
  order: {
    headline: 'Add some graders.',
    text: 'Seven answers say how tall a tower is. The right one is 64 meters. Pick how many AI graders vote, and let them choose an answer 20 times.',
  },
  sentence: 'The panel picks',
  words: ['48 m', '52 m', '60 m', '64 m', '71 m', '75 m', '80 m'],
  // A wrong answer. All the graders fall for it.
  topWord: '60 m',
  hasOwnLines: true,
  // The same at every stop. A vote can't take out what the graders share.
  chancesAt: () => chancesAt(0.8),
  barsLabel: () => 'The chance of each answer',
  dial: {
    label: 'Graders who vote',
    min: 0,
    max: GRADER_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: gradersText,
  },
  settingOf: stop => `${GRADER_STOPS[stop]!}`,
  button: 'Let them vote 20 times',
  wordsLabel: 'The 20 picks',
  columns: { setting: 'Graders', top: 'Picked 60 m', other: { start: 'Votes' } },
  otherResult: stop => GRADER_STOPS[stop]! * DRAWS,
  longest: 180,
  resultText: (setting, picked, votes) =>
    `With ${gradersText(setting)}, the wrong answer 60 m won ${timesText(picked)} out of ${DRAWS}, and it took ${votes} votes.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now try it with a lot more graders.' : 'Now try it with one grader.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['You paid for more votes.', 'The same wrong answer won.'],
  verdictLine: "They all fall for the same answer. A vote can't take out what they share.",
};

const badAnswersText = (setting: string): string => `${setting} bad ${setting === '1' ? 'answer' : 'answers'}`;

const ALL_FINE_TOY: Toy = {
  order: {
    headline: 'Test your grader.',
    text: 'It says if an answer is fine or bad, and so do people. Pick how many of 20 answers are bad, and see how often the two agree.',
  },
  sentence: 'People call this answer',
  // The longest one stands between two short ones, because the bars are close together on a phone.
  words: ['rude', 'unsafe', 'fine', 'wrong', 'silly', 'empty', 'vague'],
  topWord: 'fine',
  hasOwnLines: true,
  // What people say. The other six words share the bad answers equally.
  chancesAt: stop => {
    const badShare = BAD_ANSWER_STOPS[stop]! / DRAWS;
    return ALL_FINE_TOY.words.map(word => (word === 'fine' ? 1 - badShare : badShare / 6));
  },
  barsLabel: () => 'What people say about the answers',
  dial: {
    label: 'Bad answers, of 20',
    min: 0,
    max: BAD_ANSWER_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: badAnswersText,
  },
  settingOf: stop => `${BAD_ANSWER_STOPS[stop]!}`,
  button: 'Grade 20 answers',
  wordsLabel: 'What people say about the 20 answers',
  columns: { setting: 'Bad ones', top: 'Agreed', other: { start: 'Said “fine”' } },
  // The grader calls each answer fine, so it agrees as often as people do.
  otherResult: () => DRAWS,
  resultText: (setting, agreed, saidFine) =>
    `With ${badAnswersText(setting)}, it agreed with people ${timesText(agreed)} out of ${DRAWS}, and it said “fine” ${timesText(saidFine)}.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now try it with a lot more bad ones.' : 'Now try it with only one bad one.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It calls everything fine.', 'That looks good when few are bad.'],
  verdictLine: "With one bad answer in 20, it agrees 95% of the time, and it hasn't caught a thing.",
};

const triesText = (setting: string): string => `${setting} ${setting === '1' ? 'try' : 'tries'}`;

const TRIES_TOY: Toy = {
  order: {
    headline: 'Give it more tries.',
    text: 'On which day did the bridge open? It was a Wednesday. Pick how many tries the AI gets each time, and ask it 20 times.',
  },
  sentence: 'The old bridge opened on',
  words: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  topWord: 'Wed',
  hasOwnLines: true,
  // The same at every stop, because it only guesses.
  chancesAt: () => TRIES_TOY.words.map(() => 1 / 7),
  barsLabel: () => 'The chance of each day',
  dial: {
    label: 'Tries per question',
    min: 0,
    max: TRY_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: triesText,
  },
  settingOf: stop => TRY_STOPS[stop]!.tries,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 first tries',
  columns: { setting: 'Tries', top: 'First try', other: { start: 'Any try' } },
  otherResult: stop => TRY_STOPS[stop]!.anyRight,
  resultText: (setting, firstRight, anyRight) =>
    setting === '1'
      ? `With 1 try each time, it was right ${timesText(firstRight)} out of ${DRAWS}.`
      : `With ${triesText(setting)} each time, the first one was right ${timesText(firstRight)} out of ${DRAWS}, and at least one was right ${timesText(anyRight)}.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now give it a lot more tries.' : 'Now give it only one try.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It never knew the day.', 'It only got more guesses.'],
  verdictLine: 'There are seven days. With 30 guesses, one of them is nearly always right.',
};

const LEAK_TOY: Toy = {
  order: {
    headline: 'Find where ten is right.',
    text: 'Pick the size of a model. It has seen 20 tests, and you see how many points the leak added on each.',
  },
  sentence: 'Points the leak added:',
  words: ['0', '2', '5', '10', '15', '20', '25'],
  topWord: '10',
  hasOwnLines: true,
  chancesAt: stop => sharesOf(SIZE_STOPS[stop]!.percents),
  barsLabel: () => 'The chance of each number of points',
  dial: {
    label: 'Size of the model',
    min: 0,
    max: SIZE_STOPS.length - 1,
    step: 1,
    // Where ten fits best.
    start: 2,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => SIZE_STOPS[stop]!.size,
  button: 'Leak it 20 tests',
  wordsLabel: 'The 20 leaks',
  columns: { setting: 'Size', top: 'Ten was right', other: { start: 'Likeliest' } },
  otherResult: stop => SIZE_STOPS[stop]!.likeliest,
  longest: 25,
  resultText: (setting, tenRight, likeliest) =>
    `With a ${setting.toLowerCase()} model, ten points was right ${timesText(tenRight)} out of ${DRAWS}. The likeliest number was ${likeliest}.`,
  hint: () => 'Now try a far smaller model, or a far bigger one.',
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['Ten is only a guess.', 'Here, the big models gained more.'],
  verdictLine: 'It depends on the test, too. One can jump, and another hardly moves.',
};

const OWN_TEST_TOY: Toy = {
  order: {
    headline: 'Have a model write it.',
    text: 'Seven models take a test. Pick how much of it Model B writes, and run 20 such tests.',
  },
  sentence: 'The test was won by',
  words: ['Model A', 'Model B', 'Model C', 'Model D', 'Model E', 'Model F', 'Model G'],
  topWord: 'Model B',
  hasOwnLines: true,
  chancesAt: stop => sharesOf(WRITTEN_STOPS[stop]!.percents),
  barsLabel: () => 'The chance that each model wins',
  dial: {
    label: 'Questions that Model B wrote',
    min: 0,
    max: WRITTEN_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => WRITTEN_STOPS[stop]!.part,
  button: 'Run 20 tests',
  wordsLabel: 'The 20 winners',
  columns: { setting: 'B wrote', top: 'B won', other: { start: "People's test" }, isTight: true },
  // Model B has no part in the test that people wrote, so its result there doesn't change.
  otherResult: () => 3,
  resultText: (setting, won, wonPeoplesTest) =>
    `When Model B wrote ${setting.toLowerCase()} of the questions, it won ${timesText(won)} out of ${DRAWS}. On a test that people wrote, it won ${timesText(wonPeoplesTest)}.`,
  hint: (_part, runs) => (hasFirstStop(runs) ? 'Now let Model B write a lot more.' : 'Now try it with none from Model B.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['Model B wrote the tests.', 'Model B won most of them.'],
  verdictLine: 'It was the same model at each stop. Only the questions changed.',
};

const toolsText = (setting: string): string => `${setting} tools`;

const TOOLS_TOY: Toy = {
  order: {
    headline: 'Get her money back.',
    text: 'A customer wants a refund. The right tool is always on the list. Pick how many tools the bot sees, and ask it 20 times.',
  },
  sentence: 'It picks the tool',
  words: ['return', 'cancel', 'refund', 'credit', 'swap', 'void', 'invoice'],
  topWord: 'refund',
  hasOwnLines: true,
  chancesAt: stop => chancesAt(TOOL_STOPS[stop]!.temperature),
  barsLabel: () => 'The chance of seven of the tools',
  dial: {
    label: 'Tools it sees',
    min: 0,
    max: TOOL_STOPS.length - 1,
    step: 1,
    start: 4,
    temperatureAt: position => position,
    spoken: toolsText,
  },
  settingOf: stop => TOOL_STOPS[stop]!.tools,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 picks',
  columns: { setting: 'Tools', top: 'Right tool', other: { start: 'Words', wide: ' it read', end: ' first' } },
  otherResult: stop => TOOL_STOPS[stop]!.wordsRead,
  longest: 10_000,
  resultText: (setting, right, wordsRead) =>
    `With ${toolsText(setting)} it picked the right one ${timesText(right)} out of ${DRAWS}. It had ${numberText(wordsRead)} words about tools to read first.`,
  hint: (_setting, runs) => (hasShortList(runs) ? 'Now try it with 100 or 200 tools.' : 'Now try it with 10 or 25 tools.'),
  answer: [0, 2, 4],
  isBroken: hasShortAndLongLists,
  verdict: ['The right tool was always there.', 'A short list got it picked.'],
  verdictLine: 'A short list only helps if the right tool is on it.',
};

/**
QUIZ-1590. How strict the format is, how often an open model still gets the total, and how many words about the format it reads.
*/
const FORMAT_STOPS = [
  { setting: 'Text', percents: [1, 4, 90, 2, 1, 1, 1], other: 0 },
  { setting: 'A list', percents: [3, 6, 80, 5, 2, 2, 2], other: 10 },
  { setting: 'JSON', percents: [5, 10, 65, 8, 5, 4, 3], other: 40 },
  { setting: 'Fixed JSON', percents: [6, 13, 50, 12, 8, 6, 5], other: 90 },
  { setting: 'Strict JSON', percents: [8, 15, 40, 14, 9, 8, 6], other: 150 },
];

const FORMAT_TOY: Toy = {
  order: {
    headline: 'Six tickets, please.',
    text: 'An open model adds up the price of six tickets. Pick how strict its format is, and ask it 20 times.',
  },
  sentence: 'The total is',
  words: ['$44', '$46', '$48', '$50', '$52', '$54', '$58'],
  topWord: '$48',
  hasOwnLines: true,
  chancesAt: stop => sharesOf(FORMAT_STOPS[stop]!.percents),
  barsLabel: () => 'The chance of each total',
  dial: {
    label: 'Format',
    min: 0,
    max: FORMAT_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => FORMAT_STOPS[stop]!.setting,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 totals',
  columns: { setting: 'Format', top: 'Right total', other: { start: 'Words', wide: ' about the format' } },
  otherResult: stop => FORMAT_STOPS[stop]!.other,
  longest: 150,
  resultText: (setting, right, wordsAboutFormat) =>
    `The format was: ${setting}. It got the total right ${timesText(right)} out of ${DRAWS}, and read ${wordsAboutFormat} words about the format.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now make the format a lot stricter.' : 'Now ask for plain text.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It was the same question.', 'The format cost it right answers.'],
  verdictLine: 'Not every model loses this much. Test the one that you use.',
};

/**
QUIZ-1596. What the reply has to look like, how often it does, and how many parts it has.
*/
const SHAPE_STOPS = [
  { setting: 'One word', percents: [1, 1, 95, 1, 1, 1, 0], other: 1 },
  { setting: 'A number', percents: [3, 2, 90, 2, 1, 1, 1], other: 1 },
  { setting: 'A list', percents: [8, 6, 70, 5, 5, 3, 3], other: 5 },
  { setting: 'An object', percents: [11, 9, 55, 5, 9, 6, 5], other: 6 },
  { setting: 'Many objects', percents: [14, 13, 35, 9, 12, 9, 8], other: 30 },
];

const SHAPE_TOY: Toy = {
  order: {
    headline: 'Ask for more than a word.',
    text: 'The bot knows a lot about films. Pick the shape of its reply, and ask it 20 times.',
  },
  sentence: 'The reply',
  words: ['chats', 'stops', 'fits', 'repeats', 'skips', 'mixes', 'renames'],
  topWord: 'fits',
  hasOwnLines: true,
  chancesAt: stop => sharesOf(SHAPE_STOPS[stop]!.percents),
  barsLabel: () => 'The chance that the reply fits, and of six ways to get it wrong',
  dial: {
    label: 'Shape',
    min: 0,
    max: SHAPE_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => SHAPE_STOPS[stop]!.setting,
  button: 'Ask it 20 times',
  wordsLabel: 'What the 20 replies did',
  columns: { setting: 'Shape', top: 'Fits', other: { start: 'Parts' } },
  otherResult: stop => SHAPE_STOPS[stop]!.other,
  longest: 30,
  resultText: (setting, fits, parts) =>
    `The shape was: ${setting}. Parts to get right: ${parts}. The reply fit ${timesText(fits)} out of ${DRAWS}.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now ask for something with more parts.' : 'Now ask for one word.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['One word was easy.', 'Many objects weren\'t.'],
  verdictLine: 'Test the shape that you need. An easier one says little about it.',
};

/**
QUIZ-1601. The kind of question, how often the saved answer is right, and how many of 20 calls are left to pay for.
*/
const REPEATS_STOPS = [
  { setting: 'Code', percents: [30, 50, 5, 5, 4, 4, 2], other: 10 },
  { setting: 'Cooking', percents: [38, 40, 8, 5, 4, 3, 2], other: 12 },
  { setting: 'Travel', percents: [48, 25, 14, 5, 3, 3, 2], other: 15 },
  { setting: 'News', percents: [40, 10, 36, 5, 4, 3, 2], other: 18 },
  { setting: 'Traffic', percents: [40, 5, 42, 5, 3, 3, 2], other: 19 },
];

const REPEATS_TOY: Toy = {
  order: {
    headline: 'Halve the calls.',
    text: 'This cache halved the calls of a bot that helps with code. Pick what people ask, and send it 20 questions.',
  },
  sentence: 'The saved answer is',
  words: ['missing', 'right', 'old', 'vague', 'partial', 'wrong', 'private'],
  topWord: 'right',
  hasOwnLines: true,
  chancesAt: stop => sharesOf(REPEATS_STOPS[stop]!.percents),
  barsLabel: () => 'The chance that the saved answer is right, and of six other ends',
  dial: {
    label: 'Questions',
    min: 0,
    max: REPEATS_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => REPEATS_STOPS[stop]!.setting,
  button: 'Send 20 questions',
  wordsLabel: 'The 20 saved answers',
  columns: { setting: 'Questions', top: 'Right one saved', other: { start: 'Calls', wide: ' left', end: ' to pay' } },
  otherResult: stop => REPEATS_STOPS[stop]!.other,
  resultText: (setting, right) =>
    `The questions were about: ${setting}. The right answer was saved ${timesText(right)} out of ${DRAWS}.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now try something that changes all day.' : 'Now try questions about code.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It was the same cache.', 'The questions were different.'],
  verdictLine: 'Count how often your own questions come back before you plan with their savings.',
};

/**
QUIZ-1610. How much a model thinks about an easy question, how often it gets it right, and how many words it thinks.
*/
const EFFORT_STOPS = [
  { setting: 'Lowest', percents: [1, 95, 1, 1, 1, 1, 0], other: 5 },
  { setting: 'Low', percents: [1, 95, 1, 1, 1, 1, 0], other: 15 },
  { setting: 'Medium', percents: [1, 95, 1, 0, 2, 1, 0], other: 30 },
  { setting: 'High', percents: [1, 95, 1, 1, 1, 1, 0], other: 60 },
  { setting: 'Highest', percents: [1, 95, 1, 0, 2, 1, 0], other: 90 },
];

const EFFORT_TOY: Toy = {
  order: {
    headline: 'Let it think.',
    text: 'Ask an easy question: “What is ice made of?” Pick how much the model thinks first, and ask it 20 times.',
  },
  sentence: 'Ice is made of',
  words: ['salt', 'water', 'milk', 'oil', 'sand', 'air', 'tea'],
  topWord: 'water',
  hasOwnLines: true,
  chancesAt: stop => sharesOf(EFFORT_STOPS[stop]!.percents),
  barsLabel: () => 'The chance of each answer',
  dial: {
    label: 'Thinking',
    min: 0,
    max: EFFORT_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => setting,
  },
  settingOf: stop => EFFORT_STOPS[stop]!.setting,
  button: 'Ask it 20 times',
  wordsLabel: 'The 20 answers',
  columns: { setting: 'Thinking', top: 'Right', other: { start: 'Words', wide: ' of thinking' } },
  otherResult: stop => EFFORT_STOPS[stop]!.other,
  longest: 90,
  resultText: (setting, right, wordsOfThinking) =>
    `The thinking was: ${setting}. It got the answer right ${timesText(right)} out of ${DRAWS}, and thought for ${wordsOfThinking} words each time.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now let it think a lot more.' : 'Now let it think as little as it can.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It thought 18 times as much.', 'It knew no more about ice.'],
  verdictLine: 'This was an easy question. On a hard one, the thinking can still help.',
};

/**
QUIZ-1612. How long people wait for an answer, how often they call it useful, and how long the answer is.
*/
const WAIT_STOPS = [
  { setting: '2 s', percents: [25, 45, 8, 9, 6, 3, 4], other: 120 },
  { setting: '5 s', percents: [18, 55, 7, 7, 6, 4, 3], other: 120 },
  { setting: '9 s', percents: [10, 70, 5, 5, 5, 3, 2], other: 120 },
  { setting: '14 s', percents: [10, 70, 5, 4, 5, 4, 2], other: 120 },
  { setting: '20 s', percents: [10, 70, 4, 4, 4, 5, 3], other: 120 },
];

const WAIT_TOY: Toy = {
  order: {
    headline: 'Let them wait.',
    text: 'Twenty people get the same saved answer. Pick how long each of them waits for it, and ask what they think of it.',
  },
  sentence: 'I find it',
  words: ['shallow', 'useful', 'dull', 'vague', 'fine', 'long', 'odd'],
  topWord: 'useful',
  hasOwnLines: true,
  chancesAt: stop => sharesOf(WAIT_STOPS[stop]!.percents),
  barsLabel: () => 'The chance of each opinion',
  dial: {
    label: 'Wait',
    min: 0,
    max: WAIT_STOPS.length - 1,
    step: 1,
    start: 0,
    temperatureAt: position => position,
    spoken: setting => `${setting.slice(0, -2)} seconds`,
  },
  settingOf: stop => WAIT_STOPS[stop]!.setting,
  button: 'Ask 20 people',
  wordsLabel: 'The 20 opinions',
  columns: { setting: 'Wait', top: 'Useful', other: { start: 'Words', wide: ' in the answer' } },
  otherResult: stop => WAIT_STOPS[stop]!.other,
  longest: 120,
  resultText: (setting, useful) =>
    `The wait was: ${setting.slice(0, -2)} seconds. People called the answer useful ${timesText(useful)} out of ${DRAWS}.`,
  hint: (_setting, runs) => (hasFirstStop(runs) ? 'Now let them wait much longer.' : 'Now give it to them after 2 seconds.'),
  answer: [0, 2, 4],
  isBroken: hasFirstAndLastStops,
  verdict: ['It was the same answer.', 'Only the wait was different.'],
  verdictLine: 'Don\'t add a wait to everything. A long one can also annoy people.',
};

/**
The toy of each lesson, by the id of the lesson.
*/
export const TEMPERATURE_TOYS: Record<string, Toy> = {
  'what-temperature-changes': SKY_TOY,
  'how-often-a-fact-was-seen': LIBRARY_TOY,
  'what-an-expert-persona-does': ROLE_TOY,
  'what-the-reader-believes': REASONS_TOY,
  'where-agreement-comes-from': APPROVAL_TOY,
  'what-sensitivity-does-to-a-score': WINNER_TOY,
  'what-examples-teach': LABELS_TOY,
  'asking-a-modern-model-to-reason': EXTRA_LINE_TOY,
  'prompting-or-fine-tuning': SMALL_MODEL_TOY,
  'when-retrieval-makes-it-worse': WRONG_PAGES_TOY,
  'the-limit-of-one-vector': TENT_TOY,
  'no-best-chunk-size': PIECES_TOY,
  'more-passages-then-worse-answers': SENT_PAGES_TOY,
  'lost-in-the-middle': RULE_PAGE_TOY,
  'cutting-and-ordering-code-context': CODE_PIECES_TOY,
  'fixes-for-judge-bias': PANEL_TOY,
  'a-judge-against-human-labels': ALL_FINE_TOY,
  'what-a-pass-rate-counts': TRIES_TOY,
  'what-contamination-does-to-a-score': LEAK_TOY,
  'where-the-items-come-from': OWN_TEST_TOY,
  'fewer-tools-in-front-of-the-model': TOOLS_TOY,
  'the-format-tax': FORMAT_TOY,
  'picking-an-output-format': SHAPE_TOY,
  'how-much-traffic-repeats': REPEATS_TOY,
  'how-much-reasoning-to-pay-for': EFFORT_TOY,
  'how-the-wait-feels': WAIT_TOY,
};

export const temperatureToyFor = (lessonId: string): Toy => TEMPERATURE_TOYS[lessonId] ?? SKY_TOY;
