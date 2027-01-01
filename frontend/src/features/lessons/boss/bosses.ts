import type { CoverTone } from '../../../subject-covers';

/**
QUIZ-1428. The shape of each boss, by the id of its lesson. It is a bar chart on a canvas of
560 by 440, like the cover of How LLMs Work. Every bar stands on the ground, and the first
bar in the list falls first. A lesson has two bars for each question of its fight.
*/
export type Bar = { x: number; width: number; height: number; tone: CoverTone };
/**
`isWatching` gives each bar two small eyes. QUIZ-1432.
*/
export type BossShape = { face: Omit<Bar, 'tone'>; bars: Bar[]; isWatching?: boolean };

export const CANVAS = { width: 560, height: 440 };

export const BOSSES: Record<string, BossShape> = {
  // Six equal bars, like names that all look fine.
  'packages-that-do-not-exist': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 30, width: 54, height: 200, tone: 'light' },
      { x: 476, width: 54, height: 200, tone: 'light' },
      { x: 92, width: 54, height: 200, tone: 'mid' },
      { x: 414, width: 54, height: 200, tone: 'mid' },
      { x: 154, width: 54, height: 200, tone: 'light' },
      { x: 352, width: 54, height: 200, tone: 'light' },
    ],
  },
  // One clear winner, as on the cover.
  'what-temperature-changes': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 476, width: 54, height: 74, tone: 'mid' },
      { x: 30, width: 54, height: 96, tone: 'light' },
      { x: 414, width: 54, height: 134, tone: 'light' },
      { x: 92, width: 54, height: 178, tone: 'mid' },
      { x: 352, width: 54, height: 214, tone: 'mid' },
      { x: 154, width: 54, height: 250, tone: 'light' },
    ],
  },
  // Tall bars with one gap, like an answer that isn't there.
  'saying-i-do-not-know': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 414, width: 54, height: 24, tone: 'light' },
      { x: 30, width: 54, height: 230, tone: 'mid' },
      { x: 476, width: 54, height: 230, tone: 'mid' },
      { x: 92, width: 54, height: 260, tone: 'light' },
      { x: 352, width: 54, height: 290, tone: 'mid' },
      { x: 154, width: 54, height: 290, tone: 'light' },
    ],
  },
  // The same on both sides, but for one bar.
  'temperature-zero-still-varies': {
    face: { x: 222, width: 116, height: 390 },
    bars: [
      { x: 4, width: 36, height: 90, tone: 'light' },
      { x: 520, width: 36, height: 90, tone: 'light' },
      { x: 48, width: 36, height: 160, tone: 'mid' },
      { x: 476, width: 36, height: 160, tone: 'mid' },
      { x: 92, width: 36, height: 120, tone: 'light' },
      { x: 432, width: 36, height: 120, tone: 'light' },
      { x: 136, width: 36, height: 220, tone: 'mid' },
      { x: 388, width: 36, height: 220, tone: 'mid' },
      { x: 180, width: 36, height: 290, tone: 'light' },
      { x: 344, width: 36, height: 262, tone: 'light' },
    ],
  },
  // One side is tall and the other nearly empty, like a famous topic and a rare one.
  'how-often-a-fact-was-seen': {
    face: { x: 218, width: 124, height: 400 },
    bars: [
      { x: 476, width: 54, height: 22, tone: 'light' },
      { x: 414, width: 54, height: 34, tone: 'mid' },
      { x: 352, width: 54, height: 52, tone: 'light' },
      { x: 30, width: 54, height: 190, tone: 'mid' },
      { x: 92, width: 54, height: 250, tone: 'light' },
      { x: 154, width: 54, height: 310, tone: 'mid' },
    ],
  },
  // One giant, and stumps around it.
  'one-run-is-one-draw': {
    face: { x: 200, width: 160, height: 424 },
    bars: [
      { x: 2, width: 34, height: 30, tone: 'mid' },
      { x: 524, width: 34, height: 44, tone: 'light' },
      { x: 42, width: 34, height: 52, tone: 'light' },
      { x: 484, width: 34, height: 26, tone: 'mid' },
      { x: 82, width: 34, height: 38, tone: 'mid' },
      { x: 444, width: 34, height: 58, tone: 'light' },
      { x: 122, width: 34, height: 66, tone: 'light' },
      { x: 404, width: 34, height: 40, tone: 'mid' },
      { x: 162, width: 34, height: 46, tone: 'mid' },
      { x: 364, width: 34, height: 72, tone: 'light' },
    ],
  },
  // A tall face that leans on low bars.
  'what-makes-a-model-give-way': {
    face: { x: 218, width: 124, height: 410 },
    bars: [
      { x: 30, width: 54, height: 60, tone: 'light' },
      { x: 476, width: 54, height: 60, tone: 'mid' },
      { x: 92, width: 54, height: 90, tone: 'mid' },
      { x: 414, width: 54, height: 90, tone: 'light' },
      { x: 154, width: 54, height: 130, tone: 'light' },
      { x: 352, width: 54, height: 130, tone: 'mid' },
    ],
  },
  // A crowd, and every one of them is watching the player.
  'many-attempts-and-a-way-to-pick': {
    face: { x: 226, width: 108, height: 300 },
    isWatching: true,
    bars: [
      { x: 6, width: 36, height: 196, tone: 'light' },
      { x: 518, width: 36, height: 204, tone: 'light' },
      { x: 50, width: 36, height: 222, tone: 'light' },
      { x: 474, width: 36, height: 190, tone: 'light' },
      { x: 94, width: 36, height: 208, tone: 'light' },
      { x: 430, width: 36, height: 226, tone: 'light' },
      { x: 138, width: 36, height: 234, tone: 'light' },
      { x: 386, width: 36, height: 212, tone: 'light' },
      { x: 182, width: 36, height: 218, tone: 'light' },
      { x: 342, width: 36, height: 238, tone: 'light' },
    ],
  },
  // The same skyline twice, but lower the second time.
  'the-same-name-a-different-model': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 476, width: 54, height: 70, tone: 'mid' },
      { x: 414, width: 54, height: 150, tone: 'light' },
      { x: 352, width: 54, height: 110, tone: 'mid' },
      { x: 154, width: 54, height: 200, tone: 'light' },
      { x: 92, width: 54, height: 280, tone: 'mid' },
      { x: 30, width: 54, height: 160, tone: 'light' },
    ],
  },
  // The likeliest word first, and the others in their order. The least likely one falls first.
  'choosing-each-token': {
    face: { x: 6, width: 116, height: 400 },
    bars: [
      { x: 518, width: 36, height: 26, tone: 'light' },
      { x: 475, width: 36, height: 40, tone: 'mid' },
      { x: 432, width: 36, height: 56, tone: 'light' },
      { x: 389, width: 36, height: 76, tone: 'mid' },
      { x: 346, width: 36, height: 100, tone: 'light' },
      { x: 303, width: 36, height: 130, tone: 'mid' },
      { x: 260, width: 36, height: 166, tone: 'light' },
      { x: 217, width: 36, height: 208, tone: 'mid' },
      { x: 174, width: 36, height: 256, tone: 'light' },
      { x: 131, width: 36, height: 312, tone: 'mid' },
    ],
  },
  // It climbs to the face, and falls off behind it.
  'how-long-to-let-it-think': {
    face: { x: 218, width: 124, height: 400 },
    bars: [
      { x: 476, width: 54, height: 50, tone: 'light' },
      { x: 30, width: 54, height: 110, tone: 'mid' },
      { x: 414, width: 54, height: 100, tone: 'mid' },
      { x: 92, width: 54, height: 210, tone: 'light' },
      { x: 352, width: 54, height: 170, tone: 'light' },
      { x: 154, width: 54, height: 310, tone: 'mid' },
    ],
  },
};

/**
For a lesson with a boss and no shape of its own.
*/
const PLAIN_BOSS = BOSSES['what-temperature-changes']!;

export const faceMiddleOf = ({ face }: BossShape) => face.x + face.width / 2;

export const bossShapeFor = (lessonId: string): BossShape => BOSSES[lessonId] ?? PLAIN_BOSS;
