/**
QUIZ-1408. What the temperature toy works out. All its numbers are made up, and the note on
the screen says so.
*/
export const DRAWS = 20;

/**
The next word of "The sky is", with how much the model leans to it.
*/
export const WORDS = [
  { word: 'full', weight: 34 },
  { word: 'clear', weight: 66 },
  { word: 'blue', weight: 156 },
  { word: 'grey', weight: 58 },
  { word: 'dark', weight: 40 },
  { word: 'falling', weight: 27 },
  { word: 'soup', weight: 18 },
];

const TOP_WEIGHT = 156;

/**
20 words drawn at one temperature.
*/
export type Run = { temperature: number; words: string[] };

/**
The chance of each of the WORDS, in their order. A low temperature favors the top word, and
at 0 nothing else is left.
*/
export function chancesAt(temperature: number): number[] {
  if (temperature === 0) {return WORDS.map(({ weight }) => (weight === TOP_WEIGHT ? 1 : 0));}
  const shares = WORDS.map(({ weight }) => (weight / TOP_WEIGHT) ** (1 / temperature));
  let total = 0;
  for (const share of shares) {total += share;}
  return shares.map(share => share / total);
}

/**
`random` gives a number from 0 up to 1, as Math.random does.
*/
export function drawWords(temperature: number, random: () => number): string[] {
  const chances = chancesAt(temperature);
  const drawWord = () => {
    let left = random();
    const drawn = WORDS.find((_word, index) => {
      left -= chances[index]!;
      return left < 0;
    });
    // The chances can add up to a hair under 1, so the highest draws may find no word.
    return drawn?.word ?? 'soup';
  };
  return Array.from({ length: DRAWS }, drawWord);
}

export const blueCount = (run: Run): number => run.words.filter(word => word === 'blue').length;

const MOST_TRIES = 200;

/**
20 words with as many "blue" as the bars promise. Fully random runs at two temperatures can
say it equally often, and then the table argues with the verdict. If no try fits, the first counts.
*/
export function drawTypicalWords(temperature: number, random: () => number): string[] {
  const blueShare = Math.max(...chancesAt(temperature));
  const typicalCount = Math.round(blueShare * DRAWS);
  const firstWords = drawWords(temperature, random);
  let words = firstWords;
  for (let tries = 1; tries < MOST_TRIES; tries++) {
    if (blueCount({ temperature, words }) === typicalCount) {return words;}
    words = drawWords(temperature, random);
  }
  return firstWords;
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
