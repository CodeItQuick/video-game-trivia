/**
QUIZ-1407. The steps that fill a panel in place of the lesson page, in their order,
each with the name of its mark in the head.
*/
export type PlayStep = 'bet' | 'play' | 'decide';

export const PLAY_MARKS: { key: PlayStep; label: string }[] = [
  { key: 'bet', label: 'Bet' },
  { key: 'play', label: 'Play' },
  { key: 'decide', label: 'Decide' },
];

const PLAY_KEYS = PLAY_MARKS.map(mark => mark.key);

export const PLAY_STEPS: ReadonlySet<string> = new Set<string>(PLAY_KEYS);
