/**
The four bipolar dimensions, in the order both views display them.

`positive` is the pole a positive score leans toward, matching
`LeadershipQuestioner`'s sign convention; `negative` is the other end. The
letter pair is the key used in `leadershipScores`.
*/
export interface LeadershipDimension {
  key: 'DF' | 'AU' | 'TP' | 'SC';
  positive: { letter: string; label: string };
  negative: { letter: string; label: string };
}

export const leadershipDimensions: LeadershipDimension[] = [
  {
    key: 'DF',
    positive: { letter: 'D', label: 'Directive' },
    negative: { letter: 'F', label: 'Facilitative' },
  },
  {
    key: 'AU',
    positive: { letter: 'A', label: 'Analytical' },
    negative: { letter: 'U', label: 'Intuitive' },
  },
  {
    key: 'TP',
    positive: { letter: 'T', label: 'Task-Focused' },
    negative: { letter: 'P', label: 'People-Focused' },
  },
  {
    key: 'SC',
    positive: { letter: 'S', label: 'Assertive' },
    negative: { letter: 'C', label: 'Collaborative' },
  },
];

/**
The label for a single style letter, e.g. 'D' to 'Directive'.
*/
export const letterLabel = (letter: string): string => {
  for (const dimension of leadershipDimensions) {
    if (dimension.positive.letter === letter) {return dimension.positive.label;}
    if (dimension.negative.letter === letter) {return dimension.negative.label;}
  }
  return letter;
};

/**
A readable name for a four-letter style code, built from the two dimensions
candidates recognise themselves by: how they decide, and what they optimise
for. Sixteen codes would need sixteen invented names; two adjectives and a
noun stay honest about what was measured.
*/
export const styleName = (style: string): string => {
  if (style.length !== 4) {return '';}

  const [decide, think, focus] = [style[0], style[1], style[2]];

  const noun = think === 'A' ? 'Analyst' : 'Navigator';
  const stance = decide === 'D' ? 'Directive' : 'Facilitative';
  const emphasis = focus === 'T' ? 'Delivery' : 'People';

  return `The ${stance} ${emphasis} ${noun}`;
};

/**
How far from neutral a score can sit, given 6 questions per dimension.
*/
export const MAX_DIMENSION_SCORE = 18;

/**
Position on a 0-100 axis, where 50 is neutral and 100 is the positive pole.
*/
export const axisPosition = (score: number): number => {
  const cappedAbove = Math.min(MAX_DIMENSION_SCORE, score);
  const clamped = Math.max(-MAX_DIMENSION_SCORE, cappedAbove);
  return ((clamped + MAX_DIMENSION_SCORE) / (2 * MAX_DIMENSION_SCORE)) * 100;
};

/**
A one-word read on how strongly a dimension leaned.
*/
export const leanStrength = (score: number): string => {
  const magnitude = Math.abs(score);
  if (magnitude === 0) {return 'Balanced';}
  if (magnitude <= 4) {return 'Slight';}
  if (magnitude <= 10) {return 'Clear';}
  return 'Strong';
};
