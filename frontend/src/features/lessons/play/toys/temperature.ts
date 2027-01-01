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
  const topShare = Math.max(...chances);
  const typicalCount = Math.round(topShare * DRAWS);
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

const hasFirstStop = (runs: Run[]): boolean => runs.some(run => run.temperature === 0);

/**
One run at the first of five stops, and one at either of the last two: no role and a top role, no
reasons and a page of them, or no training and a lot of it.
*/
export function hasFirstAndLastStops(runs: Run[]): boolean {
  return hasFirstStop(runs) && runs.some(run => run.temperature >= 3);
}

const timesText = (count: number): string => `${count} ${count === 1 ? 'time' : 'times'}`;

/**
The words and numbers of the toy in one lesson.
*/
export type Toy = {
  order: { headline: string; text: string };
  sentence: string;
  words: string[];
  // The likeliest of the words, drawn in the highlight color.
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

/**
The toy of each lesson, by the id of the lesson.
*/
export const TEMPERATURE_TOYS: Record<string, Toy> = {
  'what-temperature-changes': SKY_TOY,
  'how-often-a-fact-was-seen': LIBRARY_TOY,
  'what-an-expert-persona-does': ROLE_TOY,
  'what-the-reader-believes': REASONS_TOY,
  'where-agreement-comes-from': APPROVAL_TOY,
};

export const temperatureToyFor = (lessonId: string): Toy => TEMPERATURE_TOYS[lessonId] ?? SKY_TOY;
