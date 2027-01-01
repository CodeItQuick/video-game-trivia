import type { CoverTone } from '../../../subject-covers';

/**
QUIZ-1428. The shape of each boss, by the id of its lesson. It is a bar chart on a canvas of
560 by 440, like the cover of How LLMs Work. A bar stands on the ground, unless it has a
`lift`. The first bar in the list falls first. A lesson has two bars for each question of its fight.
*/
export type Bar = { x: number; width: number; height: number; tone: CoverTone };
/**
`lift` is how far a bar stands above the ground. The bosses of Prompting are lines of text, which
stand over each other. QUIZ-1444.
*/
export type BossBar = Bar & { lift?: number };
/**
`isWatching` gives each bar two small eyes. QUIZ-1432.
*/
export type BossShape = { face: Omit<Bar, 'tone'>; bars: BossBar[]; isWatching?: boolean };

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
      { x: 30, width: 54, height: 120, tone: 'light' },
      { x: 476, width: 54, height: 120, tone: 'light' },
      { x: 92, width: 54, height: 200, tone: 'mid' },
      { x: 414, width: 54, height: 200, tone: 'mid' },
      { x: 154, width: 54, height: 290, tone: 'light' },
      { x: 352, width: 54, height: 262, tone: 'light' },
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
      { x: 12, width: 54, height: 30, tone: 'mid' },
      { x: 494, width: 54, height: 44, tone: 'light' },
      { x: 74, width: 54, height: 58, tone: 'light' },
      { x: 432, width: 54, height: 26, tone: 'mid' },
      { x: 136, width: 54, height: 46, tone: 'mid' },
      { x: 370, width: 54, height: 72, tone: 'light' },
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
      { x: 16, width: 54, height: 196, tone: 'light' },
      { x: 490, width: 54, height: 204, tone: 'light' },
      { x: 84, width: 54, height: 222, tone: 'light' },
      { x: 422, width: 54, height: 190, tone: 'light' },
      { x: 152, width: 54, height: 234, tone: 'light' },
      { x: 354, width: 54, height: 212, tone: 'light' },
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
      { x: 492, width: 54, height: 26, tone: 'light' },
      { x: 422, width: 54, height: 56, tone: 'mid' },
      { x: 352, width: 54, height: 100, tone: 'light' },
      { x: 282, width: 54, height: 160, tone: 'mid' },
      { x: 212, width: 54, height: 230, tone: 'light' },
      { x: 142, width: 54, height: 312, tone: 'mid' },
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
  // Six equal lines, and one is pushed in a little.
  'how-much-format-moves-a-model': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 24, width: 170, height: 34, lift: 220, tone: 'light' },
      { x: 366, width: 170, height: 34, lift: 220, tone: 'light' },
      { x: 24, width: 170, height: 34, lift: 60, tone: 'mid' },
      { x: 366, width: 170, height: 34, lift: 60, tone: 'mid' },
      { x: 24, width: 170, height: 34, lift: 140, tone: 'light' },
      { x: 386, width: 170, height: 34, lift: 140, tone: 'light' },
    ],
  },
  // Six thick blocks that wall it in.
  'how-many-rules-a-prompt-holds': {
    face: { x: 218, width: 124, height: 330 },
    bars: [
      { x: 14, width: 194, height: 78, lift: 196, tone: 'mid' },
      { x: 352, width: 194, height: 78, lift: 196, tone: 'light' },
      { x: 14, width: 194, height: 78, lift: 106, tone: 'light' },
      { x: 352, width: 194, height: 78, lift: 106, tone: 'mid' },
      { x: 14, width: 194, height: 78, lift: 16, tone: 'mid' },
      { x: 352, width: 194, height: 78, lift: 16, tone: 'light' },
    ],
  },
  // A very tall face with very little under it.
  'what-an-expert-persona-does': {
    face: { x: 218, width: 124, height: 420 },
    bars: [
      { x: 148, width: 60, height: 26, lift: 110, tone: 'light' },
      { x: 352, width: 60, height: 26, lift: 110, tone: 'mid' },
      { x: 128, width: 80, height: 26, lift: 66, tone: 'mid' },
      { x: 352, width: 80, height: 26, lift: 66, tone: 'light' },
      { x: 108, width: 100, height: 26, lift: 22, tone: 'light' },
      { x: 352, width: 100, height: 26, lift: 22, tone: 'mid' },
    ],
  },
  // Five lines that it shows you, and one that it doesn't.
  'is-the-stated-reason-the-real-reason': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 24, width: 180, height: 30, lift: 300, tone: 'light' },
      { x: 24, width: 150, height: 30, lift: 244, tone: 'light' },
      { x: 24, width: 170, height: 30, lift: 188, tone: 'light' },
      { x: 24, width: 120, height: 30, lift: 132, tone: 'light' },
      { x: 24, width: 160, height: 30, lift: 76, tone: 'light' },
      { x: 376, width: 130, height: 30, lift: 20, tone: 'mid' },
    ],
  },
  // Six pieces that don't belong together.
  'lost-across-turns': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 20, width: 74, height: 34, lift: 320, tone: 'light' },
      { x: 474, width: 74, height: 34, lift: 280, tone: 'mid' },
      { x: 118, width: 74, height: 34, lift: 190, tone: 'mid' },
      { x: 366, width: 74, height: 34, lift: 170, tone: 'light' },
      { x: 34, width: 74, height: 34, lift: 60, tone: 'light' },
      { x: 452, width: 74, height: 34, lift: 40, tone: 'mid' },
    ],
  },
  // Long lines at the top, and nothing under them.
  'what-makes-someone-good-at-prompting': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 14, width: 190, height: 34, lift: 310, tone: 'light' },
      { x: 356, width: 190, height: 34, lift: 310, tone: 'light' },
      { x: 84, width: 120, height: 34, lift: 240, tone: 'mid' },
      { x: 356, width: 120, height: 34, lift: 240, tone: 'mid' },
      { x: 144, width: 60, height: 34, lift: 170, tone: 'light' },
      { x: 356, width: 60, height: 34, lift: 170, tone: 'light' },
    ],
  },
  // Short and long words, like the list of the toy.
  'how-text-becomes-tokens': {
    face: { x: 218, width: 124, height: 372 },
    bars: [
      { x: 30, width: 54, height: 110, tone: 'light' },
      { x: 476, width: 54, height: 150, tone: 'light' },
      { x: 92, width: 54, height: 250, tone: 'mid' },
      { x: 414, width: 54, height: 210, tone: 'mid' },
      { x: 154, width: 54, height: 90, tone: 'light' },
      { x: 352, width: 54, height: 130, tone: 'light' },
    ],
  },
  // Five bars that say what you expect, and one that is odd.
  'likely-text-over-right-text': {
    face: { x: 218, width: 124, height: 384 },
    bars: [
      { x: 30, width: 54, height: 240, tone: 'light' },
      { x: 476, width: 54, height: 240, tone: 'light' },
      { x: 92, width: 54, height: 240, tone: 'mid' },
      { x: 414, width: 54, height: 70, tone: 'mid' },
      { x: 154, width: 54, height: 240, tone: 'light' },
      { x: 352, width: 54, height: 240, tone: 'light' },
    ],
  },
  // Tall on one side and low on the other, like a fact that works one way.
  'a-is-b-but-not-b-is-a': {
    face: { x: 218, width: 124, height: 392 },
    bars: [
      { x: 30, width: 54, height: 300, tone: 'light' },
      { x: 476, width: 54, height: 80, tone: 'light' },
      { x: 92, width: 54, height: 260, tone: 'mid' },
      { x: 414, width: 54, height: 110, tone: 'mid' },
      { x: 154, width: 54, height: 330, tone: 'light' },
      { x: 352, width: 54, height: 130, tone: 'light' },
    ],
  },
  // Bars in pairs, like a text and its copy.
  'memorized-or-generalized': {
    face: { x: 218, width: 124, height: 376 },
    bars: [
      { x: 30, width: 54, height: 180, tone: 'light' },
      { x: 476, width: 54, height: 300, tone: 'light' },
      { x: 92, width: 54, height: 180, tone: 'mid' },
      { x: 414, width: 54, height: 300, tone: 'mid' },
      { x: 154, width: 54, height: 250, tone: 'light' },
      { x: 352, width: 54, height: 250, tone: 'light' },
    ],
  },
  // High on the old side and low on the new one.
  'code-for-an-old-api': {
    face: { x: 218, width: 124, height: 366 },
    bars: [
      { x: 30, width: 54, height: 290, tone: 'light' },
      { x: 476, width: 54, height: 120, tone: 'light' },
      { x: 92, width: 54, height: 240, tone: 'mid' },
      { x: 414, width: 54, height: 100, tone: 'mid' },
      { x: 154, width: 54, height: 190, tone: 'light' },
      { x: 352, width: 54, height: 80, tone: 'light' },
    ],
  },
  // Five tall bars and one short one, which is enough.
  'apis-your-project-does-not-have': {
    face: { x: 218, width: 124, height: 388 },
    bars: [
      { x: 30, width: 54, height: 270, tone: 'light' },
      { x: 476, width: 54, height: 270, tone: 'light' },
      { x: 92, width: 54, height: 270, tone: 'mid' },
      { x: 414, width: 54, height: 270, tone: 'mid' },
      { x: 154, width: 54, height: 270, tone: 'light' },
      { x: 352, width: 54, height: 50, tone: 'light' },
    ],
  },
  // A row of books that all look fine.
  'references-that-do-not-exist': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 30, width: 54, height: 220, tone: 'light' },
      { x: 476, width: 54, height: 240, tone: 'light' },
      { x: 92, width: 54, height: 230, tone: 'mid' },
      { x: 414, width: 54, height: 220, tone: 'mid' },
      { x: 154, width: 54, height: 240, tone: 'light' },
      { x: 352, width: 54, height: 230, tone: 'light' },
    ],
  },
  // Stairs that go up, like more and more reasons.
  'what-the-reader-believes': {
    face: { x: 218, width: 124, height: 400 },
    bars: [
      { x: 30, width: 54, height: 60, tone: 'light' },
      { x: 476, width: 54, height: 310, tone: 'light' },
      { x: 92, width: 54, height: 110, tone: 'mid' },
      { x: 414, width: 54, height: 260, tone: 'mid' },
      { x: 154, width: 54, height: 160, tone: 'light' },
      { x: 352, width: 54, height: 210, tone: 'light' },
    ],
  },
  // Six bars that are almost the same, like its numbers.
  'how-sure-a-model-says-it-is': {
    face: { x: 218, width: 124, height: 378 },
    bars: [
      { x: 30, width: 54, height: 296, tone: 'light' },
      { x: 476, width: 54, height: 302, tone: 'light' },
      { x: 92, width: 54, height: 300, tone: 'mid' },
      { x: 414, width: 54, height: 294, tone: 'mid' },
      { x: 154, width: 54, height: 298, tone: 'light' },
      { x: 352, width: 54, height: 304, tone: 'light' },
    ],
  },
  // Six bars that shout, each taller than the last one.
  'probabilities-or-words': {
    face: { x: 218, width: 124, height: 420 },
    bars: [
      { x: 30, width: 54, height: 330, tone: 'light' },
      { x: 476, width: 54, height: 350, tone: 'light' },
      { x: 92, width: 54, height: 290, tone: 'mid' },
      { x: 414, width: 54, height: 310, tone: 'mid' },
      { x: 154, width: 54, height: 250, tone: 'light' },
      { x: 352, width: 54, height: 270, tone: 'light' },
    ],
  },
  // Bars that point in all directions.
  'better-signals-of-confidence': {
    face: { x: 218, width: 124, height: 374 },
    bars: [
      { x: 30, width: 54, height: 90, tone: 'light' },
      { x: 476, width: 54, height: 280, tone: 'light' },
      { x: 92, width: 54, height: 320, tone: 'mid' },
      { x: 414, width: 54, height: 60, tone: 'mid' },
      { x: 154, width: 54, height: 140, tone: 'light' },
      { x: 352, width: 54, height: 230, tone: 'light' },
    ],
  },
  // The same on both sides, like somebody who looks in a mirror.
  'checking-its-own-work': {
    face: { x: 218, width: 124, height: 382 },
    bars: [
      { x: 30, width: 54, height: 130, tone: 'light' },
      { x: 476, width: 54, height: 130, tone: 'light' },
      { x: 92, width: 54, height: 270, tone: 'mid' },
      { x: 414, width: 54, height: 270, tone: 'mid' },
      { x: 154, width: 54, height: 190, tone: 'light' },
      { x: 352, width: 54, height: 190, tone: 'light' },
    ],
  },
  // A crowd of small bars that look up at the big one.
  'where-agreement-comes-from': {
    face: { x: 218, width: 124, height: 410 },
    isWatching: true,
    bars: [
      { x: 30, width: 54, height: 100, tone: 'light' },
      { x: 476, width: 54, height: 110, tone: 'light' },
      { x: 92, width: 54, height: 90, tone: 'mid' },
      { x: 414, width: 54, height: 100, tone: 'mid' },
      { x: 154, width: 54, height: 110, tone: 'light' },
      { x: 352, width: 54, height: 90, tone: 'light' },
    ],
  },
  // Bars that bow lower the closer they stand to the face.
  'pushback-across-turns': {
    face: { x: 218, width: 124, height: 396 },
    bars: [
      { x: 30, width: 54, height: 280, tone: 'light' },
      { x: 476, width: 54, height: 280, tone: 'light' },
      { x: 92, width: 54, height: 170, tone: 'mid' },
      { x: 414, width: 54, height: 170, tone: 'mid' },
      { x: 154, width: 54, height: 70, tone: 'light' },
      { x: 352, width: 54, height: 70, tone: 'light' },
    ],
  },
  // A crowd that all looks at the player.
  'debating-models': {
    face: { x: 226, width: 108, height: 320 },
    isWatching: true,
    bars: [
      { x: 30, width: 54, height: 250, tone: 'light' },
      { x: 476, width: 54, height: 244, tone: 'light' },
      { x: 92, width: 54, height: 256, tone: 'mid' },
      { x: 414, width: 54, height: 248, tone: 'mid' },
      { x: 154, width: 54, height: 252, tone: 'light' },
      { x: 352, width: 54, height: 246, tone: 'light' },
    ],
  },
  // Nothing, nothing, nothing, and then a wall.
  'abilities-that-seem-to-jump': {
    face: { x: 218, width: 124, height: 424 },
    bars: [
      { x: 30, width: 54, height: 24, tone: 'light' },
      { x: 476, width: 54, height: 24, tone: 'light' },
      { x: 92, width: 54, height: 24, tone: 'mid' },
      { x: 414, width: 54, height: 24, tone: 'mid' },
      { x: 154, width: 54, height: 24, tone: 'light' },
      { x: 352, width: 54, height: 24, tone: 'light' },
    ],
  },
  // Small, bigger, biggest.
  'bigger-is-not-better-at-everything': {
    face: { x: 218, width: 124, height: 430 },
    bars: [
      { x: 30, width: 54, height: 60, tone: 'light' },
      { x: 476, width: 54, height: 60, tone: 'light' },
      { x: 92, width: 54, height: 150, tone: 'mid' },
      { x: 414, width: 54, height: 150, tone: 'mid' },
      { x: 154, width: 54, height: 240, tone: 'light' },
      { x: 352, width: 54, height: 240, tone: 'light' },
    ],
  },
  // A wall that gets more and more crowded.
  'where-reasoning-models-break': {
    face: { x: 218, width: 124, height: 386 },
    bars: [
      { x: 30, width: 54, height: 140, tone: 'light' },
      { x: 476, width: 54, height: 200, tone: 'light' },
      { x: 92, width: 54, height: 330, tone: 'mid' },
      { x: 414, width: 54, height: 110, tone: 'mid' },
      { x: 154, width: 54, height: 220, tone: 'light' },
      { x: 352, width: 54, height: 290, tone: 'light' },
    ],
  },
};

/**
For a lesson with a boss and no shape of its own.
*/
const PLAIN_BOSS = BOSSES['what-temperature-changes']!;

export const faceMiddleOf = ({ face }: BossShape) => face.x + face.width / 2;

export const bossShapeFor = (lessonId: string): BossShape => BOSSES[lessonId] ?? PLAIN_BOSS;
