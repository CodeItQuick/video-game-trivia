import type { CoverTone } from '../../../subject-covers';

/**
QUIZ-1428. The shape of each boss, by the id of its lesson. It is a bar chart on a canvas of
560 by 440, like the cover of How LLMs Work. A bar stands on the ground, unless it has a
`lift`. The first bar in the list falls first. A lesson has two bars for each question of its fight.
*/
export type Bar = { x: number; width: number; height: number; tone: CoverTone };
/**
`lift` is how far a bar stands above the ground. The bosses of Prompting are lines of text, which
stand over each other. QUIZ-1444. `isRound` makes a dot of a bar that is as wide as it is high, for
the bosses of Evaluating LLM Output. QUIZ-1518. The bosses of Building on LLM APIs are cables: flat
bars with a `lift` that touch the face. QUIZ-1583.
*/
export type BossBar = Bar & { lift?: number; isRound?: boolean };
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
  // Two long lines at the top, and a steep fall.
  'same-request-different-words': {
    face: { x: 218, width: 124, height: 384 },
    bars: [
      { x: 14, width: 194, height: 34, lift: 330, tone: 'light' },
      { x: 352, width: 194, height: 34, lift: 330, tone: 'light' },
      { x: 14, width: 120, height: 34, lift: 180, tone: 'mid' },
      { x: 426, width: 120, height: 34, lift: 180, tone: 'mid' },
      { x: 14, width: 46, height: 34, lift: 30, tone: 'light' },
      { x: 500, width: 46, height: 34, lift: 30, tone: 'light' },
    ],
  },
  // Seven places on a ranking, and nobody knows who stands where.
  'what-sensitivity-does-to-a-score': {
    face: { x: 218, width: 124, height: 352 },
    bars: [
      { x: 94, width: 114, height: 34, lift: 270, tone: 'light' },
      { x: 352, width: 60, height: 34, lift: 270, tone: 'light' },
      { x: 44, width: 164, height: 34, lift: 160, tone: 'mid' },
      { x: 352, width: 154, height: 34, lift: 160, tone: 'mid' },
      { x: 134, width: 74, height: 34, lift: 50, tone: 'light' },
      { x: 352, width: 104, height: 34, lift: 50, tone: 'light' },
    ],
  },
  // Everything leans to the first side.
  'making-a-prompt-less-fragile': {
    face: { x: 218, width: 124, height: 366 },
    bars: [
      { x: 14, width: 194, height: 40, lift: 300, tone: 'light' },
      { x: 500, width: 46, height: 40, lift: 300, tone: 'light' },
      { x: 14, width: 194, height: 40, lift: 180, tone: 'mid' },
      { x: 500, width: 46, height: 40, lift: 180, tone: 'mid' },
      { x: 14, width: 194, height: 40, lift: 60, tone: 'light' },
      { x: 500, width: 46, height: 40, lift: 60, tone: 'light' },
    ],
  },
  // Neat, even lines, and one short gap where a word was.
  'wording-and-structure-that-help': {
    face: { x: 218, width: 124, height: 372 },
    bars: [
      { x: 14, width: 194, height: 26, lift: 300, tone: 'light' },
      { x: 352, width: 194, height: 26, lift: 300, tone: 'light' },
      { x: 14, width: 194, height: 26, lift: 180, tone: 'mid' },
      { x: 352, width: 194, height: 26, lift: 180, tone: 'mid' },
      { x: 14, width: 194, height: 26, lift: 60, tone: 'light' },
      { x: 352, width: 90, height: 26, lift: 60, tone: 'light' },
    ],
  },
  // Six lines of six lengths, as if somebody had shuffled them.
  'choosing-few-shot-examples': {
    face: { x: 218, width: 124, height: 376 },
    bars: [
      { x: 158, width: 50, height: 34, lift: 310, tone: 'light' },
      { x: 352, width: 170, height: 34, lift: 310, tone: 'light' },
      { x: 34, width: 174, height: 34, lift: 190, tone: 'mid' },
      { x: 352, width: 70, height: 34, lift: 190, tone: 'mid' },
      { x: 104, width: 104, height: 34, lift: 70, tone: 'light' },
      { x: 352, width: 130, height: 34, lift: 70, tone: 'light' },
    ],
  },
  // Small labels beside long lines, and the labels are what you look at.
  'what-examples-teach': {
    face: { x: 218, width: 124, height: 358 },
    bars: [
      { x: 20, width: 40, height: 40, lift: 290, tone: 'light' },
      { x: 500, width: 40, height: 40, lift: 290, tone: 'light' },
      { x: 80, width: 128, height: 40, lift: 170, tone: 'mid' },
      { x: 352, width: 128, height: 40, lift: 170, tone: 'mid' },
      { x: 20, width: 40, height: 40, lift: 50, tone: 'light' },
      { x: 500, width: 40, height: 40, lift: 50, tone: 'light' },
    ],
  },
  // Lines that pile up until they wobble.
  'how-many-examples': {
    face: { x: 218, width: 124, height: 394 },
    bars: [
      { x: 114, width: 94, height: 30, lift: 20, tone: 'light' },
      { x: 352, width: 94, height: 30, lift: 20, tone: 'light' },
      { x: 94, width: 114, height: 30, lift: 70, tone: 'mid' },
      { x: 352, width: 114, height: 30, lift: 70, tone: 'mid' },
      { x: 24, width: 184, height: 30, lift: 120, tone: 'light' },
      { x: 352, width: 184, height: 30, lift: 120, tone: 'light' },
    ],
  },
  // Thick blocks that fill every bit of room.
  'specific-is-not-the-same-as-long': {
    face: { x: 218, width: 124, height: 340 },
    bars: [
      { x: 14, width: 194, height: 110, lift: 300, tone: 'light' },
      { x: 352, width: 194, height: 110, lift: 300, tone: 'light' },
      { x: 14, width: 194, height: 110, lift: 160, tone: 'mid' },
      { x: 352, width: 194, height: 110, lift: 160, tone: 'mid' },
      { x: 14, width: 194, height: 110, lift: 20, tone: 'light' },
      { x: 352, width: 194, height: 110, lift: 20, tone: 'light' },
    ],
  },
  // Code, with its lines moved in.
  'prompts-for-code': {
    face: { x: 218, width: 124, height: 362 },
    bars: [
      { x: 14, width: 110, height: 28, lift: 300, tone: 'light' },
      { x: 352, width: 110, height: 28, lift: 300, tone: 'light' },
      { x: 54, width: 120, height: 28, lift: 210, tone: 'mid' },
      { x: 392, width: 120, height: 28, lift: 210, tone: 'mid' },
      { x: 94, width: 100, height: 28, lift: 120, tone: 'light' },
      { x: 432, width: 100, height: 28, lift: 120, tone: 'light' },
    ],
  },
  // A party hat of short lines.
  'when-a-persona-hurts': {
    face: { x: 218, width: 124, height: 350 },
    bars: [
      { x: 168, width: 40, height: 24, lift: 400, tone: 'light' },
      { x: 352, width: 40, height: 24, lift: 400, tone: 'light' },
      { x: 138, width: 70, height: 24, lift: 350, tone: 'mid' },
      { x: 352, width: 70, height: 24, lift: 350, tone: 'mid' },
      { x: 108, width: 100, height: 24, lift: 300, tone: 'light' },
      { x: 352, width: 100, height: 24, lift: 300, tone: 'light' },
    ],
  },
  // Six short name tags, and no person behind them.
  'persona-wording-and-simulated-people': {
    face: { x: 218, width: 124, height: 346 },
    bars: [
      { x: 120, width: 80, height: 44, lift: 290, tone: 'light' },
      { x: 360, width: 80, height: 44, lift: 290, tone: 'light' },
      { x: 120, width: 80, height: 44, lift: 180, tone: 'mid' },
      { x: 360, width: 80, height: 44, lift: 180, tone: 'mid' },
      { x: 120, width: 80, height: 44, lift: 70, tone: 'light' },
      { x: 360, width: 80, height: 44, lift: 70, tone: 'light' },
    ],
  },
  // Lines that bow, the lower the nicer.
  'politeness-and-tone': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 24, width: 90, height: 30, lift: 330, tone: 'light' },
      { x: 446, width: 90, height: 30, lift: 330, tone: 'light' },
      { x: 74, width: 90, height: 30, lift: 250, tone: 'mid' },
      { x: 396, width: 90, height: 30, lift: 250, tone: 'mid' },
      { x: 114, width: 90, height: 30, lift: 170, tone: 'light' },
      { x: 356, width: 90, height: 30, lift: 170, tone: 'light' },
    ],
  },
  // Six equal coins that change nothing.
  'emotion-tips-and-threats': {
    face: { x: 218, width: 124, height: 364 },
    bars: [
      { x: 40, width: 60, height: 60, lift: 310, tone: 'light' },
      { x: 460, width: 60, height: 60, lift: 310, tone: 'light' },
      { x: 120, width: 60, height: 60, lift: 190, tone: 'mid' },
      { x: 380, width: 60, height: 60, lift: 190, tone: 'mid' },
      { x: 40, width: 60, height: 60, lift: 70, tone: 'light' },
      { x: 460, width: 60, height: 60, lift: 70, tone: 'light' },
    ],
  },
  // Lines that race to the right.
  'pressure-and-authority': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 14, width: 130, height: 24, lift: 310, tone: 'light' },
      { x: 352, width: 60, height: 24, lift: 310, tone: 'light' },
      { x: 54, width: 130, height: 24, lift: 200, tone: 'mid' },
      { x: 352, width: 120, height: 24, lift: 200, tone: 'mid' },
      { x: 94, width: 114, height: 24, lift: 90, tone: 'light' },
      { x: 352, width: 190, height: 24, lift: 90, tone: 'light' },
    ],
  },
  // A staircase that goes nowhere.
  'when-chain-of-thought-helps': {
    face: { x: 218, width: 124, height: 400 },
    bars: [
      { x: 14, width: 60, height: 28, lift: 60, tone: 'light' },
      { x: 486, width: 60, height: 28, lift: 60, tone: 'light' },
      { x: 74, width: 60, height: 28, lift: 120, tone: 'mid' },
      { x: 426, width: 60, height: 28, lift: 120, tone: 'mid' },
      { x: 134, width: 60, height: 28, lift: 180, tone: 'light' },
      { x: 366, width: 60, height: 28, lift: 180, tone: 'light' },
    ],
  },
  // The same line again and again, a little longer each time.
  'asking-a-modern-model-to-reason': {
    face: { x: 218, width: 124, height: 388 },
    bars: [
      { x: 148, width: 60, height: 26, lift: 320, tone: 'light' },
      { x: 352, width: 60, height: 26, lift: 320, tone: 'light' },
      { x: 98, width: 110, height: 26, lift: 210, tone: 'mid' },
      { x: 352, width: 110, height: 26, lift: 210, tone: 'mid' },
      { x: 38, width: 170, height: 26, lift: 100, tone: 'light' },
      { x: 352, width: 170, height: 26, lift: 100, tone: 'light' },
    ],
  },
  // Small, twice as large, and twice as large again.
  'what-inside-a-chain-matters': {
    face: { x: 218, width: 124, height: 392 },
    bars: [
      { x: 188, width: 20, height: 40, lift: 350, tone: 'light' },
      { x: 352, width: 20, height: 40, lift: 350, tone: 'light' },
      { x: 158, width: 50, height: 70, lift: 230, tone: 'mid' },
      { x: 352, width: 50, height: 70, lift: 230, tone: 'mid' },
      { x: 88, width: 120, height: 130, lift: 50, tone: 'light' },
      { x: 352, width: 120, height: 130, lift: 50, tone: 'light' },
    ],
  },
  // Six times the same line.
  'sampling-many-chains': {
    face: { x: 218, width: 124, height: 368 },
    bars: [
      { x: 74, width: 134, height: 30, lift: 320, tone: 'light' },
      { x: 352, width: 134, height: 30, lift: 320, tone: 'light' },
      { x: 74, width: 134, height: 30, lift: 210, tone: 'mid' },
      { x: 352, width: 134, height: 30, lift: 210, tone: 'mid' },
      { x: 74, width: 134, height: 30, lift: 100, tone: 'light' },
      { x: 352, width: 134, height: 30, lift: 100, tone: 'light' },
    ],
  },
  // Lines blacked out, all but one short one.
  'can-training-make-reasoning-faithful': {
    face: { x: 218, width: 124, height: 374 },
    bars: [
      { x: 14, width: 194, height: 44, lift: 300, tone: 'light' },
      { x: 352, width: 194, height: 44, lift: 300, tone: 'light' },
      { x: 14, width: 194, height: 44, lift: 190, tone: 'mid' },
      { x: 352, width: 194, height: 44, lift: 190, tone: 'mid' },
      { x: 14, width: 194, height: 44, lift: 80, tone: 'light' },
      { x: 352, width: 24, height: 44, lift: 80, tone: 'light' },
    ],
  },
  // Thoughts that drift off in all directions.
  'reading-a-models-reasoning': {
    face: { x: 218, width: 124, height: 356 },
    bars: [
      { x: 30, width: 90, height: 26, lift: 360, tone: 'light' },
      { x: 420, width: 120, height: 26, lift: 360, tone: 'light' },
      { x: 110, width: 98, height: 26, lift: 240, tone: 'mid' },
      { x: 362, width: 70, height: 26, lift: 240, tone: 'mid' },
      { x: 14, width: 70, height: 26, lift: 90, tone: 'light' },
      { x: 470, width: 76, height: 26, lift: 90, tone: 'light' },
    ],
  },
  // Each line down is a little shorter.
  'instructions-fade-over-turns': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 24, width: 184, height: 32, lift: 330, tone: 'light' },
      { x: 352, width: 184, height: 32, lift: 330, tone: 'light' },
      { x: 94, width: 114, height: 32, lift: 220, tone: 'mid' },
      { x: 352, width: 114, height: 32, lift: 220, tone: 'mid' },
      { x: 164, width: 44, height: 32, lift: 110, tone: 'light' },
      { x: 352, width: 44, height: 32, lift: 110, tone: 'light' },
    ],
  },
  // A line that is pushed down and comes up again.
  'feedback-topics-and-stale-requirements': {
    face: { x: 218, width: 124, height: 382 },
    bars: [
      { x: 14, width: 90, height: 30, lift: 300, tone: 'light' },
      { x: 456, width: 90, height: 30, lift: 300, tone: 'light' },
      { x: 114, width: 90, height: 30, lift: 60, tone: 'mid' },
      { x: 356, width: 90, height: 30, lift: 60, tone: 'mid' },
      { x: 14, width: 90, height: 30, lift: 180, tone: 'light' },
      { x: 456, width: 90, height: 30, lift: 180, tone: 'light' },
    ],
  },
  // A tower of small lines that leans more with each one.
  'agent-drift-over-long-runs': {
    face: { x: 218, width: 124, height: 404 },
    bars: [
      { x: 128, width: 80, height: 26, lift: 20, tone: 'light' },
      { x: 352, width: 80, height: 26, lift: 20, tone: 'light' },
      { x: 98, width: 80, height: 26, lift: 120, tone: 'mid' },
      { x: 382, width: 80, height: 26, lift: 120, tone: 'mid' },
      { x: 58, width: 80, height: 26, lift: 220, tone: 'light' },
      { x: 422, width: 80, height: 26, lift: 220, tone: 'light' },
    ],
  },
  // A long chat, and branches that stick out of it.
  'retrieval-handoffs-and-branches': {
    face: { x: 218, width: 124, height: 428 },
    bars: [
      { x: 138, width: 70, height: 22, lift: 350, tone: 'light' },
      { x: 352, width: 70, height: 22, lift: 350, tone: 'light' },
      { x: 38, width: 170, height: 22, lift: 250, tone: 'mid' },
      { x: 352, width: 70, height: 22, lift: 250, tone: 'mid' },
      { x: 138, width: 70, height: 22, lift: 150, tone: 'light' },
      { x: 352, width: 170, height: 22, lift: 150, tone: 'light' },
    ],
  },
  // Old medals in a row, and all of them on top.
  'prompting-techniques-age': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 20, width: 50, height: 50, lift: 350, tone: 'light' },
      { x: 490, width: 50, height: 50, lift: 350, tone: 'light' },
      { x: 84, width: 50, height: 50, lift: 350, tone: 'mid' },
      { x: 426, width: 50, height: 50, lift: 350, tone: 'mid' },
      { x: 148, width: 50, height: 50, lift: 350, tone: 'light' },
      { x: 362, width: 50, height: 50, lift: 350, tone: 'light' },
    ],
  },
  // A key with teeth that fit one lock.
  'prompts-do-not-travel-between-models': {
    face: { x: 218, width: 124, height: 378 },
    bars: [
      { x: 134, width: 74, height: 60, lift: 320, tone: 'light' },
      { x: 352, width: 74, height: 60, lift: 320, tone: 'light' },
      { x: 174, width: 34, height: 60, lift: 200, tone: 'mid' },
      { x: 352, width: 34, height: 60, lift: 200, tone: 'mid' },
      { x: 104, width: 104, height: 60, lift: 80, tone: 'light' },
      { x: 352, width: 104, height: 60, lift: 80, tone: 'light' },
    ],
  },
  // A rising row with one line that fell.
  'a-model-upgrade-breaks-prompts': {
    face: { x: 218, width: 124, height: 410 },
    bars: [
      { x: 14, width: 56, height: 30, lift: 120, tone: 'light' },
      { x: 352, width: 56, height: 30, lift: 120, tone: 'light' },
      { x: 82, width: 56, height: 30, lift: 220, tone: 'mid' },
      { x: 420, width: 56, height: 30, lift: 220, tone: 'mid' },
      { x: 150, width: 56, height: 30, lift: 320, tone: 'light' },
      { x: 490, width: 56, height: 30, lift: 320, tone: 'light' },
    ],
  },
  // Two big blocks, and the small lines that keep up with them.
  'prompting-or-fine-tuning': {
    face: { x: 218, width: 124, height: 396 },
    bars: [
      { x: 14, width: 110, height: 120, lift: 280, tone: 'light' },
      { x: 436, width: 110, height: 120, lift: 280, tone: 'light' },
      { x: 144, width: 64, height: 36, lift: 300, tone: 'mid' },
      { x: 352, width: 64, height: 36, lift: 300, tone: 'mid' },
      { x: 144, width: 64, height: 36, lift: 180, tone: 'light' },
      { x: 352, width: 64, height: 36, lift: 180, tone: 'light' },
    ],
  },
  // Pieces of lines that make no sentence.
  'machine-written-prompts': {
    face: { x: 218, width: 124, height: 386 },
    bars: [
      { x: 14, width: 40, height: 30, lift: 340, tone: 'light' },
      { x: 500, width: 46, height: 30, lift: 340, tone: 'light' },
      { x: 84, width: 124, height: 30, lift: 230, tone: 'mid' },
      { x: 352, width: 30, height: 30, lift: 230, tone: 'mid' },
      { x: 50, width: 30, height: 30, lift: 110, tone: 'light' },
      { x: 402, width: 90, height: 30, lift: 110, tone: 'light' },
    ],
  },
  // Six books that could pass for the right one.
  'near-misses-hurt-most': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 42, width: 52, height: 300, tone: 'light' },
      { x: 466, width: 52, height: 300, tone: 'light' },
      { x: 98, width: 52, height: 318, tone: 'mid' },
      { x: 410, width: 52, height: 318, tone: 'mid' },
      { x: 154, width: 52, height: 334, tone: 'light' },
      { x: 354, width: 52, height: 334, tone: 'light' },
    ],
  },
  // Six hits in one tight group beside the middle.
  'when-judges-agree-with-each-other': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 358, width: 58, height: 58, lift: 200, tone: 'light', isRound: true },
      { x: 420, width: 58, height: 58, lift: 200, tone: 'mid', isRound: true },
      { x: 358, width: 58, height: 58, lift: 262, tone: 'mid', isRound: true },
      { x: 420, width: 58, height: 58, lift: 262, tone: 'light', isRound: true },
      { x: 358, width: 58, height: 58, lift: 324, tone: 'light', isRound: true },
      { x: 420, width: 58, height: 58, lift: 324, tone: 'mid', isRound: true },
    ],
  },
  // Six thick books that get only a little taller, like the score.
  'what-retrieval-buys': {
    face: { x: 218, width: 124, height: 372 },
    bars: [
      { x: 14, width: 60, height: 250, tone: 'light' },
      { x: 486, width: 60, height: 250, tone: 'light' },
      { x: 80, width: 60, height: 257, tone: 'mid' },
      { x: 420, width: 60, height: 257, tone: 'mid' },
      { x: 146, width: 60, height: 264, tone: 'light' },
      { x: 354, width: 60, height: 264, tone: 'light' },
    ],
  },
  // Real books on each side, and one laid on top that doesn't belong there.
  'fewer-made-up-answers-not-none': {
    face: { x: 218, width: 124, height: 388 },
    bars: [
      { x: 46, width: 158, height: 36, lift: 244, tone: 'light' },
      { x: 356, width: 158, height: 36, lift: 244, tone: 'light' },
      { x: 62, width: 60, height: 240, tone: 'mid' },
      { x: 438, width: 60, height: 240, tone: 'mid' },
      { x: 128, width: 60, height: 240, tone: 'light' },
      { x: 372, width: 60, height: 240, tone: 'light' },
    ],
  },
  // Two messy piles of books that nobody asked for.
  'when-retrieval-makes-it-worse': {
    face: { x: 218, width: 124, height: 352 },
    bars: [
      { x: 64, width: 140, height: 44, lift: 96, tone: 'light' },
      { x: 360, width: 132, height: 44, lift: 96, tone: 'light' },
      { x: 20, width: 168, height: 44, lift: 48, tone: 'mid' },
      { x: 382, width: 164, height: 44, lift: 48, tone: 'mid' },
      { x: 36, width: 176, height: 44, tone: 'light' },
      { x: 350, width: 180, height: 44, tone: 'light' },
    ],
  },
  // Uneven books, and an empty place on the right where one was taken out.
  'when-the-sources-cannot-answer': {
    face: { x: 218, width: 124, height: 364 },
    bars: [
      { x: 38, width: 44, height: 300, tone: 'light' },
      { x: 500, width: 46, height: 320, tone: 'light' },
      { x: 86, width: 58, height: 220, tone: 'mid' },
      { x: 452, width: 44, height: 180, tone: 'mid' },
      { x: 148, width: 56, height: 270, tone: 'light' },
      { x: 352, width: 42, height: 290, tone: 'light' },
    ],
  },
  // Six slim books that all look the same, like links in a row.
  'citations-that-do-not-back-the-answer': {
    face: { x: 218, width: 124, height: 396 },
    bars: [
      { x: 86, width: 36, height: 310, tone: 'light' },
      { x: 438, width: 36, height: 310, tone: 'light' },
      { x: 128, width: 36, height: 310, tone: 'mid' },
      { x: 396, width: 36, height: 310, tone: 'mid' },
      { x: 170, width: 36, height: 310, tone: 'light' },
      { x: 354, width: 36, height: 310, tone: 'light' },
    ],
  },
  // Whole books and half ones, side by side.
  'checking-the-citations': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 30, width: 54, height: 320, tone: 'light' },
      { x: 476, width: 54, height: 160, tone: 'light' },
      { x: 90, width: 54, height: 160, tone: 'mid' },
      { x: 416, width: 54, height: 320, tone: 'mid' },
      { x: 150, width: 54, height: 320, tone: 'light' },
      { x: 356, width: 54, height: 160, tone: 'light' },
    ],
  },
  // A tidy row on the left, and what real users bring on the right.
  'how-to-judge-a-retrieval-system': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 40, width: 50, height: 200, tone: 'light' },
      { x: 484, width: 62, height: 260, tone: 'light' },
      { x: 96, width: 50, height: 200, tone: 'mid' },
      { x: 416, width: 62, height: 150, tone: 'mid' },
      { x: 152, width: 50, height: 200, tone: 'light' },
      { x: 360, width: 50, height: 330, tone: 'light' },
    ],
  },
  // Thin new books, and next to them an old thick one that towers over them.
  'keyword-search-as-the-baseline': {
    face: { x: 218, width: 124, height: 372 },
    bars: [
      { x: 24, width: 38, height: 170, tone: 'light' },
      { x: 464, width: 38, height: 170, tone: 'light' },
      { x: 66, width: 38, height: 186, tone: 'mid' },
      { x: 420, width: 38, height: 186, tone: 'mid' },
      { x: 110, width: 62, height: 330, tone: 'light' },
      { x: 352, width: 62, height: 330, tone: 'light' },
    ],
  },
  // Books that go up and down, and where one side is high the other is low.
  'keyword-and-dense-together': {
    face: { x: 218, width: 124, height: 384 },
    bars: [
      { x: 60, width: 46, height: 300, tone: 'light' },
      { x: 456, width: 46, height: 180, tone: 'light' },
      { x: 112, width: 46, height: 180, tone: 'mid' },
      { x: 404, width: 46, height: 300, tone: 'mid' },
      { x: 164, width: 46, height: 300, tone: 'light' },
      { x: 352, width: 46, height: 180, tone: 'light' },
    ],
  },
  // A shelf with a gap where one book is missing.
  'where-retrieval-effort-pays': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 12, width: 50, height: 270, tone: 'light' },
      { x: 454, width: 52, height: 258, tone: 'light' },
      { x: 66, width: 44, height: 292, tone: 'mid' },
      { x: 408, width: 42, height: 300, tone: 'mid' },
      { x: 166, width: 44, height: 280, tone: 'light' },
      { x: 352, width: 52, height: 272, tone: 'light' },
    ],
  },
  // Six books that look exactly the same from outside.
  'what-an-embedding-misses': {
    face: { x: 218, width: 124, height: 348 },
    bars: [
      { x: 36, width: 54, height: 250, tone: 'light' },
      { x: 468, width: 54, height: 250, tone: 'light' },
      { x: 94, width: 54, height: 250, tone: 'mid' },
      { x: 410, width: 54, height: 250, tone: 'mid' },
      { x: 152, width: 54, height: 250, tone: 'light' },
      { x: 352, width: 54, height: 250, tone: 'light' },
    ],
  },
  // Books that lie in two heavy piles, one on top of the other.
  'the-limit-of-one-vector': {
    face: { x: 218, width: 124, height: 396 },
    bars: [
      { x: 54, width: 140, height: 40, lift: 84, tone: 'light' },
      { x: 366, width: 140, height: 40, lift: 84, tone: 'light' },
      { x: 34, width: 168, height: 38, lift: 44, tone: 'mid' },
      { x: 358, width: 168, height: 38, lift: 44, tone: 'mid' },
      { x: 14, width: 194, height: 42, lift: 0, tone: 'light' },
      { x: 352, width: 194, height: 42, lift: 0, tone: 'light' },
    ],
  },
  // Books in perfect order, from the smallest to the tallest.
  'the-index-sets-speed-not-quality': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 44, width: 50, height: 170, tone: 'light' },
      { x: 460, width: 50, height: 170, tone: 'light' },
      { x: 98, width: 50, height: 230, tone: 'mid' },
      { x: 406, width: 50, height: 230, tone: 'mid' },
      { x: 152, width: 50, height: 290, tone: 'light' },
      { x: 352, width: 50, height: 290, tone: 'light' },
    ],
  },
  // Thin books that huddle close to the face, and one that stands far off.
  'reading-a-vector-search-benchmark': {
    face: { x: 218, width: 124, height: 354 },
    bars: [
      { x: 98, width: 34, height: 236, tone: 'light' },
      { x: 510, width: 42, height: 310, tone: 'light' },
      { x: 136, width: 34, height: 262, tone: 'mid' },
      { x: 390, width: 34, height: 224, tone: 'mid' },
      { x: 174, width: 34, height: 248, tone: 'light' },
      { x: 352, width: 34, height: 256, tone: 'light' },
    ],
  },
  // Five good thick books, and one so thin that pages must be missing.
  'preparation-before-the-chunker': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 18, width: 60, height: 290, tone: 'light' },
      { x: 346, width: 60, height: 290, tone: 'light' },
      { x: 84, width: 60, height: 290, tone: 'mid' },
      { x: 412, width: 60, height: 290, tone: 'mid' },
      { x: 150, width: 60, height: 290, tone: 'light' },
      { x: 478, width: 34, height: 290, tone: 'light' },
    ],
  },
  // Six books in six sizes, in order, and no size is the right one.
  'no-best-chunk-size': {
    face: { x: 218, width: 124, height: 400 },
    bars: [
      { x: 30, width: 48, height: 150, tone: 'light' },
      { x: 346, width: 50, height: 258, tone: 'light' },
      { x: 84, width: 52, height: 186, tone: 'mid' },
      { x: 402, width: 54, height: 294, tone: 'mid' },
      { x: 142, width: 56, height: 222, tone: 'light' },
      { x: 462, width: 58, height: 330, tone: 'light' },
    ],
  },
  // Three short books on one side, three tall ones on the other, and nothing in between.
  'chunking-moves-the-score': {
    face: { x: 218, width: 124, height: 384 },
    bars: [
      { x: 28, width: 56, height: 165, tone: 'light' },
      { x: 350, width: 56, height: 288, tone: 'light' },
      { x: 90, width: 56, height: 165, tone: 'mid' },
      { x: 412, width: 56, height: 288, tone: 'mid' },
      { x: 152, width: 56, height: 165, tone: 'light' },
      { x: 474, width: 56, height: 288, tone: 'light' },
    ],
  },
  // Six books cut to one size, whatever is in them.
  'splits-that-follow-structure': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 16, width: 60, height: 230, tone: 'light' },
      { x: 348, width: 60, height: 230, tone: 'light' },
      { x: 81, width: 60, height: 230, tone: 'mid' },
      { x: 413, width: 60, height: 230, tone: 'mid' },
      { x: 146, width: 60, height: 230, tone: 'light' },
      { x: 478, width: 60, height: 230, tone: 'light' },
    ],
  },
  // The same three books on both sides, and one side cost more.
  'is-semantic-chunking-worth-it': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 22, width: 62, height: 300, tone: 'light' },
      { x: 476, width: 62, height: 300, tone: 'light' },
      { x: 88, width: 54, height: 210, tone: 'mid' },
      { x: 418, width: 54, height: 210, tone: 'mid' },
      { x: 146, width: 62, height: 255, tone: 'light' },
      { x: 352, width: 62, height: 255, tone: 'light' },
    ],
  },
  // Two piles of books that lie on their sides, so nobody can read which one is which.
  'what-each-chunk-carries': {
    face: { x: 218, width: 124, height: 376 },
    bars: [
      { x: 30, width: 150, height: 36, lift: 76, tone: 'light' },
      { x: 380, width: 150, height: 36, lift: 76, tone: 'light' },
      { x: 22, width: 176, height: 36, lift: 38, tone: 'mid' },
      { x: 362, width: 176, height: 36, lift: 38, tone: 'mid' },
      { x: 14, width: 192, height: 36, lift: 0, tone: 'light' },
      { x: 350, width: 192, height: 36, lift: 0, tone: 'light' },
    ],
  },
  // A row of books that rises to the middle and falls again behind it.
  'more-passages-then-worse-answers': {
    face: { x: 218, width: 124, height: 400 },
    bars: [
      { x: 38, width: 50, height: 160, tone: 'light' },
      { x: 472, width: 50, height: 150, tone: 'light' },
      { x: 94, width: 50, height: 240, tone: 'mid' },
      { x: 416, width: 50, height: 225, tone: 'mid' },
      { x: 150, width: 54, height: 320, tone: 'light' },
      { x: 354, width: 56, height: 300, tone: 'light' },
    ],
  },
  // A shelf with only six thin books on it, and lots of room.
  'fewer-tokens-better-answers': {
    face: { x: 218, width: 124, height: 364 },
    bars: [
      { x: 20, width: 34, height: 270, tone: 'light' },
      { x: 506, width: 34, height: 300, tone: 'light' },
      { x: 92, width: 34, height: 310, tone: 'mid' },
      { x: 434, width: 34, height: 250, tone: 'mid' },
      { x: 164, width: 34, height: 240, tone: 'light' },
      { x: 362, width: 34, height: 280, tone: 'light' },
    ],
  },
  // A full shelf with a gap, where one book was taken out.
  'compressing-what-you-retrieved': {
    face: { x: 218, width: 124, height: 372 },
    bars: [
      { x: 12, width: 50, height: 280, tone: 'light' },
      { x: 346, width: 50, height: 280, tone: 'light' },
      { x: 66, width: 50, height: 280, tone: 'mid' },
      { x: 400, width: 50, height: 280, tone: 'mid' },
      { x: 168, width: 46, height: 280, tone: 'light' },
      { x: 454, width: 50, height: 280, tone: 'light' },
    ],
  },
  // Five copies of one book, and a single book of another kind.
  'duplicates-and-diversity': {
    face: { x: 218, width: 124, height: 388 },
    bars: [
      { x: 30, width: 42, height: 285, tone: 'light' },
      { x: 346, width: 42, height: 285, tone: 'light' },
      { x: 76, width: 42, height: 285, tone: 'mid' },
      { x: 392, width: 42, height: 285, tone: 'mid' },
      { x: 122, width: 42, height: 285, tone: 'light' },
      { x: 462, width: 62, height: 185, tone: 'light' },
    ],
  },
  // A high pile of books that nobody asked for, and the one that was needed.
  'retrieve-less-attach-less': {
    face: { x: 218, width: 124, height: 368 },
    bars: [
      { x: 40, width: 140, height: 38, lift: 168, tone: 'light' },
      { x: 24, width: 172, height: 38, lift: 126, tone: 'light' },
      { x: 32, width: 158, height: 38, lift: 84, tone: 'mid' },
      { x: 16, width: 186, height: 38, lift: 42, tone: 'mid' },
      { x: 10, width: 200, height: 38, lift: 0, tone: 'light' },
      { x: 420, width: 58, height: 250, tone: 'light' },
    ],
  },
  // Books that get shorter toward the middle.
  'lost-in-the-middle': {
    face: { x: 218, width: 124, height: 384 },
    bars: [
      { x: 20, width: 60, height: 330, tone: 'light' },
      { x: 480, width: 60, height: 330, tone: 'light' },
      { x: 84, width: 60, height: 240, tone: 'mid' },
      { x: 416, width: 60, height: 240, tone: 'mid' },
      { x: 148, width: 60, height: 150, tone: 'light' },
      { x: 352, width: 60, height: 150, tone: 'light' },
    ],
  },
  // Each tall promise has a short book beside it.
  'the-advertised-window-and-the-real-one': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 42, width: 44, height: 320, tone: 'light' },
      { x: 474, width: 44, height: 320, tone: 'light' },
      { x: 92, width: 56, height: 150, tone: 'mid' },
      { x: 412, width: 56, height: 150, tone: 'mid' },
      { x: 154, width: 54, height: 310, tone: 'light' },
      { x: 352, width: 54, height: 310, tone: 'light' },
    ],
  },
  // Books in no order, each of another height.
  'placement-in-a-real-pipeline': {
    face: { x: 218, width: 124, height: 396 },
    bars: [
      { x: 30, width: 48, height: 210, tone: 'light' },
      { x: 358, width: 62, height: 320, tone: 'mid' },
      { x: 84, width: 62, height: 300, tone: 'mid' },
      { x: 426, width: 40, height: 180, tone: 'light' },
      { x: 152, width: 50, height: 250, tone: 'light' },
      { x: 472, width: 56, height: 270, tone: 'mid' },
    ],
  },
  // A row of thick books, and one thin one on each side that sticks out.
  'what-a-needle-test-misses': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 40, width: 62, height: 220, tone: 'light' },
      { x: 458, width: 62, height: 220, tone: 'light' },
      { x: 146, width: 62, height: 220, tone: 'light' },
      { x: 352, width: 62, height: 220, tone: 'light' },
      { x: 107, width: 34, height: 330, tone: 'mid' },
      { x: 419, width: 34, height: 330, tone: 'mid' },
    ],
  },
  // A huge pile on one side, and a few books that somebody picked on the other.
  'long-context-or-retrieval': {
    face: { x: 218, width: 124, height: 376 },
    bars: [
      { x: 12, width: 196, height: 44, lift: 96, tone: 'light' },
      { x: 482, width: 38, height: 230, tone: 'light' },
      { x: 12, width: 196, height: 44, lift: 48, tone: 'mid' },
      { x: 438, width: 38, height: 210, tone: 'mid' },
      { x: 12, width: 196, height: 44, lift: 0, tone: 'light' },
      { x: 394, width: 38, height: 250, tone: 'light' },
    ],
  },
  // Books that get taller from one end of the shelf to the other.
  'what-long-context-costs': {
    face: { x: 218, width: 124, height: 400 },
    bars: [
      { x: 32, width: 54, height: 150, tone: 'light' },
      { x: 92, width: 54, height: 185, tone: 'mid' },
      { x: 152, width: 54, height: 220, tone: 'light' },
      { x: 354, width: 54, height: 255, tone: 'mid' },
      { x: 414, width: 54, height: 290, tone: 'light' },
      { x: 474, width: 54, height: 325, tone: 'mid' },
    ],
  },
  // One book stands close, and the others are out of reach.
  'context-from-the-rest-of-the-repository': {
    face: { x: 218, width: 124, height: 392 },
    bars: [
      { x: 8, width: 44, height: 280, tone: 'light' },
      { x: 508, width: 44, height: 280, tone: 'light' },
      { x: 56, width: 40, height: 240, tone: 'mid' },
      { x: 464, width: 40, height: 240, tone: 'mid' },
      { x: 172, width: 38, height: 310, tone: 'light' },
      { x: 350, width: 38, height: 310, tone: 'light' },
    ],
  },
  // Everything piled up on both sides, as high as it goes.
  'the-whole-repository-is-too-much': {
    face: { x: 218, width: 124, height: 344 },
    bars: [
      { x: 26, width: 176, height: 98, lift: 206, tone: 'light' },
      { x: 358, width: 176, height: 98, lift: 206, tone: 'light' },
      { x: 8, width: 200, height: 98, lift: 103, tone: 'mid' },
      { x: 352, width: 200, height: 98, lift: 103, tone: 'mid' },
      { x: 20, width: 188, height: 98, lift: 0, tone: 'light' },
      { x: 352, width: 188, height: 98, lift: 0, tone: 'light' },
    ],
  },
  // Six books that look exactly alike.
  'structure-over-similar-code': {
    face: { x: 218, width: 124, height: 388 },
    bars: [
      { x: 24, width: 58, height: 290, tone: 'light' },
      { x: 478, width: 58, height: 290, tone: 'light' },
      { x: 86, width: 58, height: 290, tone: 'light' },
      { x: 416, width: 58, height: 290, tone: 'light' },
      { x: 148, width: 58, height: 290, tone: 'light' },
      { x: 354, width: 58, height: 290, tone: 'light' },
    ],
  },
  // Six small books, all cut to one size, with the same gap between them.
  'cutting-and-ordering-code-context': {
    face: { x: 218, width: 124, height: 352 },
    bars: [
      { x: 86, width: 36, height: 160, tone: 'light' },
      { x: 438, width: 36, height: 160, tone: 'light' },
      { x: 130, width: 36, height: 160, tone: 'mid' },
      { x: 394, width: 36, height: 160, tone: 'mid' },
      { x: 174, width: 36, height: 160, tone: 'light' },
      { x: 350, width: 36, height: 160, tone: 'light' },
    ],
  },
  // Two books on each side, and a third one that lies on top of them the wrong way.
  'documentation-for-an-unfamiliar-library': {
    face: { x: 218, width: 124, height: 364 },
    bars: [
      { x: 70, width: 138, height: 38, lift: 224, tone: 'mid' },
      { x: 352, width: 138, height: 38, lift: 224, tone: 'mid' },
      { x: 78, width: 60, height: 220, tone: 'light' },
      { x: 422, width: 60, height: 220, tone: 'light' },
      { x: 144, width: 60, height: 220, tone: 'light' },
      { x: 356, width: 60, height: 220, tone: 'light' },
    ],
  },
  // In each row the first dot is big and the second one small.
  'order-template-and-baseline': {
    face: { x: 218, width: 124, height: 366 },
    bars: [
      { x: 60, width: 100, height: 100, lift: 320, tone: 'light', isRound: true },
      { x: 400, width: 40, height: 40, lift: 350, tone: 'light', isRound: true },
      { x: 60, width: 100, height: 100, lift: 190, tone: 'mid', isRound: true },
      { x: 400, width: 40, height: 40, lift: 220, tone: 'mid', isRound: true },
      { x: 60, width: 100, height: 100, lift: 60, tone: 'light', isRound: true },
      { x: 400, width: 40, height: 40, lift: 90, tone: 'light', isRound: true },
    ],
  },
  // One dot is puffed up, and it's no better than the other five.
  'surface-over-substance': {
    face: { x: 218, width: 124, height: 352 },
    bars: [
      { x: 30, width: 36, height: 36, lift: 40, tone: 'light', isRound: true },
      { x: 500, width: 36, height: 36, lift: 60, tone: 'light', isRound: true },
      { x: 150, width: 36, height: 36, lift: 110, tone: 'mid', isRound: true },
      { x: 370, width: 36, height: 36, lift: 150, tone: 'mid', isRound: true },
      { x: 30, width: 36, height: 36, lift: 210, tone: 'light', isRound: true },
      { x: 400, width: 110, height: 110, lift: 290, tone: 'light', isRound: true },
    ],
  },
  // Six dots that stay as close to the face as they can.
  'what-a-judge-knows-about-the-author': {
    face: { x: 218, width: 124, height: 378 },
    bars: [
      { x: 164, width: 44, height: 44, lift: 330, tone: 'light', isRound: true },
      { x: 352, width: 44, height: 44, lift: 330, tone: 'light', isRound: true },
      { x: 150, width: 58, height: 58, lift: 190, tone: 'mid', isRound: true },
      { x: 352, width: 58, height: 58, lift: 190, tone: 'mid', isRound: true },
      { x: 164, width: 44, height: 44, lift: 60, tone: 'light', isRound: true },
      { x: 352, width: 44, height: 44, lift: 60, tone: 'light', isRound: true },
    ],
  },
  // Two panels of three that stick together.
  'fixes-for-judge-bias': {
    face: { x: 218, width: 124, height: 344 },
    bars: [
      { x: 30, width: 76, height: 76, lift: 210, tone: 'light', isRound: true },
      { x: 370, width: 76, height: 76, lift: 210, tone: 'light', isRound: true },
      { x: 116, width: 76, height: 76, lift: 210, tone: 'mid', isRound: true },
      { x: 456, width: 76, height: 76, lift: 210, tone: 'mid', isRound: true },
      { x: 73, width: 76, height: 76, lift: 120, tone: 'light', isRound: true },
      { x: 413, width: 76, height: 76, lift: 120, tone: 'light', isRound: true },
    ],
  },
  // Six dots that look alike, and one is a little smaller.
  'a-judge-or-an-overlap-metric': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 20, width: 64, height: 64, lift: 300, tone: 'light', isRound: true },
      { x: 476, width: 64, height: 64, lift: 300, tone: 'light', isRound: true },
      { x: 20, width: 64, height: 64, lift: 180, tone: 'mid', isRound: true },
      { x: 476, width: 64, height: 64, lift: 180, tone: 'mid', isRound: true },
      { x: 20, width: 64, height: 64, lift: 60, tone: 'light', isRound: true },
      { x: 481, width: 54, height: 54, lift: 65, tone: 'light', isRound: true },
    ],
  },
  // Five dots close together, and one far away that nobody counted.
  'a-judge-against-human-labels': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 500, width: 40, height: 40, lift: 20, tone: 'light', isRound: true },
      { x: 60, width: 48, height: 48, lift: 380, tone: 'light', isRound: true },
      { x: 112, width: 48, height: 48, lift: 360, tone: 'mid', isRound: true },
      { x: 28, width: 48, height: 48, lift: 328, tone: 'mid', isRound: true },
      { x: 80, width: 48, height: 48, lift: 310, tone: 'light', isRound: true },
      { x: 132, width: 48, height: 48, lift: 308, tone: 'light', isRound: true },
    ],
  },
  // A rain of dots of every size, and all of them get through.
  'can-a-judge-grade-correctness': {
    face: { x: 218, width: 124, height: 386 },
    bars: [
      { x: 16, width: 84, height: 84, lift: 350, tone: 'light', isRound: true },
      { x: 440, width: 98, height: 98, lift: 310, tone: 'light', isRound: true },
      { x: 130, width: 52, height: 52, lift: 270, tone: 'mid', isRound: true },
      { x: 360, width: 40, height: 40, lift: 200, tone: 'mid', isRound: true },
      { x: 24, width: 70, height: 70, lift: 110, tone: 'light', isRound: true },
      { x: 420, width: 60, height: 60, lift: 40, tone: 'light', isRound: true },
    ],
  },
  // It goes to one side, then to the other, and never in step.
  'same-input-different-result': {
    face: { x: 218, width: 124, height: 374 },
    bars: [
      { x: 120, width: 80, height: 80, lift: 350, tone: 'light', isRound: true },
      { x: 360, width: 46, height: 46, lift: 300, tone: 'light', isRound: true },
      { x: 40, width: 46, height: 46, lift: 240, tone: 'mid', isRound: true },
      { x: 440, width: 80, height: 80, lift: 180, tone: 'mid', isRound: true },
      { x: 120, width: 80, height: 80, lift: 110, tone: 'light', isRound: true },
      { x: 360, width: 46, height: 46, lift: 50, tone: 'light', isRound: true },
    ],
  },
  // Small dots all over the field, and one happens to land close to the face.
  'what-a-pass-rate-counts': {
    face: { x: 218, width: 124, height: 356 },
    bars: [
      { x: 12, width: 34, height: 34, lift: 20, tone: 'light', isRound: true },
      { x: 510, width: 34, height: 34, lift: 390, tone: 'light', isRound: true },
      { x: 60, width: 34, height: 34, lift: 370, tone: 'mid', isRound: true },
      { x: 470, width: 34, height: 34, lift: 60, tone: 'mid', isRound: true },
      { x: 20, width: 34, height: 34, lift: 200, tone: 'light', isRound: true },
      { x: 348, width: 34, height: 34, lift: 220, tone: 'light', isRound: true },
    ],
  },
  // Two towers of three dots, and one is a hair higher.
  'how-to-rank-close-models': {
    face: { x: 218, width: 124, height: 392 },
    bars: [
      { x: 126, width: 70, height: 70, lift: 246, tone: 'light', isRound: true },
      { x: 364, width: 70, height: 70, lift: 260, tone: 'light', isRound: true },
      { x: 126, width: 70, height: 70, lift: 168, tone: 'mid', isRound: true },
      { x: 364, width: 70, height: 70, lift: 182, tone: 'mid', isRound: true },
      { x: 126, width: 70, height: 70, lift: 90, tone: 'light', isRound: true },
      { x: 364, width: 70, height: 70, lift: 104, tone: 'light', isRound: true },
    ],
  },
  // One dot after another, and each has wandered a bit further up.
  'the-model-changes-under-its-name': {
    face: { x: 218, width: 124, height: 382 },
    bars: [
      { x: 14, width: 42, height: 42, lift: 20, tone: 'light', isRound: true },
      { x: 78, width: 48, height: 48, lift: 90, tone: 'light', isRound: true },
      { x: 144, width: 54, height: 54, lift: 160, tone: 'mid', isRound: true },
      { x: 356, width: 60, height: 60, lift: 230, tone: 'mid', isRound: true },
      { x: 424, width: 66, height: 66, lift: 290, tone: 'light', isRound: true },
      { x: 484, width: 74, height: 74, lift: 360, tone: 'light', isRound: true },
    ],
  },
  // Three pairs, each the same hit in another size, like one question in other words.
  'how-test-items-leak-into-training': {
    face: { x: 218, width: 124, height: 372 },
    bars: [
      { x: 104, width: 100, height: 100, lift: 330, tone: 'light', isRound: true },
      { x: 372, width: 48, height: 48, lift: 350, tone: 'light', isRound: true },
      { x: 14, width: 48, height: 48, lift: 190, tone: 'mid', isRound: true },
      { x: 440, width: 100, height: 100, lift: 170, tone: 'mid', isRound: true },
      { x: 104, width: 100, height: 100, lift: 30, tone: 'light', isRound: true },
      { x: 372, width: 48, height: 48, lift: 50, tone: 'light', isRound: true },
    ],
  },
  // Six hits that grow, from a tiny one to a huge one, so no one size fits.
  'what-contamination-does-to-a-score': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 160, width: 30, height: 30, lift: 20, tone: 'light', isRound: true },
      { x: 360, width: 46, height: 46, lift: 30, tone: 'light', isRound: true },
      { x: 120, width: 62, height: 62, lift: 110, tone: 'mid', isRound: true },
      { x: 420, width: 78, height: 78, lift: 120, tone: 'mid', isRound: true },
      { x: 40, width: 94, height: 94, lift: 230, tone: 'light', isRound: true },
      { x: 430, width: 110, height: 110, lift: 300, tone: 'light', isRound: true },
    ],
  },
  // Two columns of three, all alike, like heads and tails.
  'how-to-detect-a-leak-in-a-trained-model': {
    face: { x: 218, width: 124, height: 350 },
    bars: [
      { x: 110, width: 76, height: 76, lift: 330, tone: 'light', isRound: true },
      { x: 374, width: 76, height: 76, lift: 330, tone: 'light', isRound: true },
      { x: 110, width: 76, height: 76, lift: 190, tone: 'mid', isRound: true },
      { x: 374, width: 76, height: 76, lift: 190, tone: 'mid', isRound: true },
      { x: 110, width: 76, height: 76, lift: 50, tone: 'light', isRound: true },
      { x: 374, width: 76, height: 76, lift: 50, tone: 'light', isRound: true },
    ],
  },
  // Four hits in a tight group, and two that went astray.
  'fresh-and-rewritten-test-items': {
    face: { x: 218, width: 124, height: 384 },
    bars: [
      { x: 30, width: 60, height: 60, lift: 300, tone: 'light', isRound: true },
      { x: 96, width: 60, height: 60, lift: 310, tone: 'light', isRound: true },
      { x: 40, width: 60, height: 60, lift: 234, tone: 'mid', isRound: true },
      { x: 106, width: 60, height: 60, lift: 244, tone: 'mid', isRound: true },
      { x: 480, width: 60, height: 60, lift: 20, tone: 'light', isRound: true },
      { x: 380, width: 60, height: 60, lift: 130, tone: 'light', isRound: true },
    ],
  },
  // One hit on top of everything, and the others far below it.
  'what-a-benchmark-measures': {
    face: { x: 218, width: 124, height: 340 },
    bars: [
      { x: 240, width: 80, height: 80, lift: 356, tone: 'light', isRound: true },
      { x: 40, width: 44, height: 44, lift: 180, tone: 'light', isRound: true },
      { x: 470, width: 44, height: 44, lift: 200, tone: 'mid', isRound: true },
      { x: 130, width: 44, height: 44, lift: 90, tone: 'mid', isRound: true },
      { x: 390, width: 44, height: 44, lift: 70, tone: 'light', isRound: true },
      { x: 30, width: 44, height: 44, lift: 20, tone: 'light', isRound: true },
    ],
  },
  // The same three sizes on both sides, in another order.
  'what-a-reported-gap-says': {
    face: { x: 218, width: 124, height: 376 },
    bars: [
      { x: 100, width: 100, height: 100, lift: 330, tone: 'light', isRound: true },
      { x: 372, width: 40, height: 40, lift: 370, tone: 'light', isRound: true },
      { x: 110, width: 70, height: 70, lift: 210, tone: 'mid', isRound: true },
      { x: 372, width: 100, height: 100, lift: 230, tone: 'mid', isRound: true },
      { x: 130, width: 40, height: 40, lift: 120, tone: 'light', isRound: true },
      { x: 372, width: 70, height: 70, lift: 110, tone: 'light', isRound: true },
    ],
  },
  // Five hits in line, like marks on a test, and one that is out of place.
  'errors-in-the-answer-key': {
    face: { x: 218, width: 124, height: 394 },
    bars: [
      { x: 150, width: 54, height: 54, lift: 340, tone: 'light', isRound: true },
      { x: 354, width: 54, height: 54, lift: 340, tone: 'light', isRound: true },
      { x: 150, width: 54, height: 54, lift: 200, tone: 'mid', isRound: true },
      { x: 354, width: 54, height: 54, lift: 200, tone: 'mid', isRound: true },
      { x: 150, width: 54, height: 54, lift: 60, tone: 'light', isRound: true },
      { x: 480, width: 54, height: 54, lift: 110, tone: 'light', isRound: true },
    ],
  },
  // A few tiny hits, and two huge ones that they bring down.
  'arena-leaderboards': {
    face: { x: 218, width: 124, height: 366 },
    bars: [
      { x: 170, width: 32, height: 32, lift: 390, tone: 'light', isRound: true },
      { x: 356, width: 32, height: 32, lift: 390, tone: 'light', isRound: true },
      { x: 120, width: 32, height: 32, lift: 330, tone: 'mid', isRound: true },
      { x: 410, width: 32, height: 32, lift: 330, tone: 'mid', isRound: true },
      { x: 80, width: 110, height: 110, lift: 180, tone: 'light', isRound: true },
      { x: 370, width: 110, height: 110, lift: 180, tone: 'light', isRound: true },
    ],
  },
  // Six equal lights in one straight row, all on.
  'how-teams-evaluate-today': {
    face: { x: 218, width: 124, height: 340 },
    bars: [
      { x: 10, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
      { x: 490, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
      { x: 80, width: 60, height: 60, lift: 346, tone: 'mid', isRound: true },
      { x: 420, width: 60, height: 60, lift: 346, tone: 'mid', isRound: true },
      { x: 150, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
      { x: 350, width: 60, height: 60, lift: 346, tone: 'light', isRound: true },
    ],
  },
  // Three neat hits in a column, and three that fit nowhere.
  'criteria-and-reference-labels': {
    face: { x: 218, width: 124, height: 388 },
    bars: [
      { x: 150, width: 50, height: 50, lift: 340, tone: 'light', isRound: true },
      { x: 400, width: 96, height: 96, lift: 320, tone: 'light', isRound: true },
      { x: 150, width: 50, height: 50, lift: 200, tone: 'mid', isRound: true },
      { x: 360, width: 36, height: 36, lift: 210, tone: 'mid', isRound: true },
      { x: 150, width: 50, height: 50, lift: 60, tone: 'light', isRound: true },
      { x: 450, width: 74, height: 74, lift: 70, tone: 'light', isRound: true },
    ],
  },
  // Five hits on one side and a lonely one on the other, like a judge with a favorite.
  'where-the-items-come-from': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 10, width: 70, height: 70, lift: 340, tone: 'light', isRound: true },
      { x: 110, width: 70, height: 70, lift: 350, tone: 'light', isRound: true },
      { x: 10, width: 70, height: 70, lift: 200, tone: 'mid', isRound: true },
      { x: 110, width: 70, height: 70, lift: 210, tone: 'mid', isRound: true },
      { x: 60, width: 70, height: 70, lift: 70, tone: 'light', isRound: true },
      { x: 430, width: 70, height: 70, lift: 180, tone: 'light', isRound: true },
    ],
  },
  // A small hit at the top, and bigger and bigger ones that it sets rolling.
  'how-many-items-and-how-sure': {
    face: { x: 218, width: 124, height: 392 },
    bars: [
      { x: 180, width: 32, height: 32, lift: 400, tone: 'light', isRound: true },
      { x: 348, width: 32, height: 32, lift: 400, tone: 'light', isRound: true },
      { x: 110, width: 64, height: 64, lift: 290, tone: 'mid', isRound: true },
      { x: 388, width: 64, height: 64, lift: 290, tone: 'mid', isRound: true },
      { x: 20, width: 100, height: 100, lift: 120, tone: 'light', isRound: true },
      { x: 440, width: 100, height: 100, lift: 120, tone: 'light', isRound: true },
    ],
  },
  // Six cables that all look alike, like tools on a list.
  'fewer-tools-in-front-of-the-model': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 26, lift: 300, tone: 'light' },
      { x: 342, width: 190, height: 26, lift: 300, tone: 'light' },
      { x: 28, width: 190, height: 26, lift: 200, tone: 'mid' },
      { x: 342, width: 190, height: 26, lift: 200, tone: 'mid' },
      { x: 28, width: 190, height: 26, lift: 100, tone: 'light' },
      { x: 342, width: 190, height: 26, lift: 100, tone: 'light' },
    ],
  },
  // Two fat cables among thin ones, like a record of 300 lines.
  'what-makes-one-call-harder': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 342, width: 170, height: 14, lift: 310, tone: 'light' },
      { x: 48, width: 170, height: 14, lift: 290, tone: 'light' },
      { x: 342, width: 190, height: 92, lift: 170, tone: 'mid' },
      { x: 28, width: 190, height: 92, lift: 150, tone: 'mid' },
      { x: 342, width: 170, height: 14, lift: 100, tone: 'light' },
      { x: 48, width: 170, height: 14, lift: 80, tone: 'light' },
    ],
  },
  // The cables go down step by step, on the left and then on the right.
  'calls-that-depend-on-calls': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 138, width: 80, height: 26, lift: 320, tone: 'light' },
      { x: 78, width: 140, height: 26, lift: 250, tone: 'mid' },
      { x: 18, width: 200, height: 26, lift: 180, tone: 'light' },
      { x: 342, width: 80, height: 26, lift: 180, tone: 'mid' },
      { x: 342, width: 140, height: 26, lift: 110, tone: 'light' },
      { x: 342, width: 200, height: 26, lift: 40, tone: 'mid' },
    ],
  },
  // One cable is far too short, like the detail that nobody gave.
  'getting-the-arguments-right': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 342, width: 36, height: 26, lift: 210, tone: 'mid' },
      { x: 28, width: 190, height: 26, lift: 290, tone: 'light' },
      { x: 342, width: 190, height: 26, lift: 290, tone: 'light' },
      { x: 28, width: 190, height: 26, lift: 210, tone: 'mid' },
      { x: 28, width: 190, height: 26, lift: 130, tone: 'light' },
      { x: 342, width: 190, height: 26, lift: 130, tone: 'light' },
    ],
  },
  // Cables that broke off at different places.
  'when-a-tool-call-goes-wrong': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 28, width: 190, height: 26, lift: 310, tone: 'light' },
      { x: 342, width: 70, height: 26, lift: 310, tone: 'mid' },
      { x: 108, width: 110, height: 26, lift: 220, tone: 'mid' },
      { x: 342, width: 190, height: 26, lift: 220, tone: 'light' },
      { x: 168, width: 50, height: 26, lift: 130, tone: 'light' },
      { x: 342, width: 140, height: 26, lift: 130, tone: 'mid' },
    ],
  },
  // Two fat cables that face each other, like two features at once.
  'how-the-call-is-made': {
    face: { x: 218, width: 124, height: 360 },
    bars: [
      { x: 68, width: 150, height: 16, lift: 300, tone: 'light' },
      { x: 342, width: 150, height: 16, lift: 300, tone: 'light' },
      { x: 28, width: 190, height: 70, lift: 190, tone: 'mid' },
      { x: 342, width: 190, height: 70, lift: 190, tone: 'mid' },
      { x: 68, width: 150, height: 16, lift: 120, tone: 'light' },
      { x: 342, width: 150, height: 16, lift: 120, tone: 'light' },
    ],
  },
  // Thick cables on one side and thin ones on the other: less comes out than went in.
  'the-format-tax': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 44, lift: 290, tone: 'light' },
      { x: 342, width: 190, height: 14, lift: 305, tone: 'mid' },
      { x: 28, width: 190, height: 44, lift: 190, tone: 'mid' },
      { x: 342, width: 190, height: 14, lift: 205, tone: 'light' },
      { x: 28, width: 190, height: 44, lift: 90, tone: 'light' },
      { x: 342, width: 190, height: 14, lift: 105, tone: 'mid' },
    ],
  },
  // Two kinds of cable that have changed places.
  'reason-first-format-second': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 28, width: 190, height: 44, lift: 280, tone: 'mid' },
      { x: 342, width: 190, height: 20, lift: 292, tone: 'light' },
      { x: 28, width: 190, height: 20, lift: 192, tone: 'light' },
      { x: 342, width: 190, height: 44, lift: 180, tone: 'mid' },
      { x: 28, width: 190, height: 44, lift: 80, tone: 'mid' },
      { x: 342, width: 190, height: 20, lift: 92, tone: 'light' },
    ],
  },
  // Long cables on one side, and short ones on the other: the same thing did two different jobs.
  'the-same-format-on-another-model': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 18, width: 200, height: 30, lift: 310, tone: 'light' },
      { x: 342, width: 60, height: 30, lift: 310, tone: 'mid' },
      { x: 18, width: 200, height: 30, lift: 210, tone: 'mid' },
      { x: 342, width: 60, height: 30, lift: 210, tone: 'light' },
      { x: 18, width: 200, height: 30, lift: 110, tone: 'light' },
      { x: 342, width: 60, height: 30, lift: 110, tone: 'mid' },
    ],
  },
  // Six cables of one size, all plugged in perfectly, and one of them in another color.
  'a-valid-output-can-be-wrong': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 30, lift: 300, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 300, tone: 'light' },
      { x: 28, width: 190, height: 30, lift: 200, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 200, tone: 'mid' },
      { x: 28, width: 190, height: 30, lift: 100, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 100, tone: 'light' },
    ],
  },
  // Cables in three sizes, squeezed in so that they fit.
  'what-constrained-decoding-fixes': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 48, width: 170, height: 60, lift: 270, tone: 'mid' },
      { x: 342, width: 170, height: 60, lift: 270, tone: 'mid' },
      { x: 28, width: 190, height: 30, lift: 190, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 190, tone: 'light' },
      { x: 68, width: 150, height: 16, lift: 120, tone: 'mid' },
      { x: 342, width: 150, height: 16, lift: 120, tone: 'mid' },
    ],
  },
  // One thin cable, easy to overlook, among five thick ones.
  'the-schema-is-a-prompt-too': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 342, width: 190, height: 10, lift: 210, tone: 'light' },
      { x: 28, width: 190, height: 40, lift: 290, tone: 'mid' },
      { x: 342, width: 190, height: 40, lift: 290, tone: 'light' },
      { x: 28, width: 190, height: 40, lift: 190, tone: 'light' },
      { x: 28, width: 190, height: 40, lift: 90, tone: 'mid' },
      { x: 342, width: 190, height: 40, lift: 90, tone: 'light' },
    ],
  },
  // The cables get longer and thicker from one to the next, like the shapes.
  'picking-an-output-format': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 168, width: 50, height: 12, lift: 340, tone: 'light' },
      { x: 342, width: 80, height: 20, lift: 290, tone: 'mid' },
      { x: 108, width: 110, height: 30, lift: 240, tone: 'mid' },
      { x: 342, width: 140, height: 40, lift: 180, tone: 'light' },
      { x: 48, width: 170, height: 50, lift: 120, tone: 'light' },
      { x: 342, width: 200, height: 60, lift: 50, tone: 'mid' },
    ],
  },
  // Each cable on the right is cut off a little, like a reply that lacks its end.
  'the-speed-and-repair-of-structured-output': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 28, width: 190, height: 26, lift: 290, tone: 'light' },
      { x: 342, width: 150, height: 26, lift: 290, tone: 'mid' },
      { x: 28, width: 190, height: 26, lift: 200, tone: 'mid' },
      { x: 342, width: 110, height: 26, lift: 200, tone: 'light' },
      { x: 28, width: 190, height: 26, lift: 110, tone: 'light' },
      { x: 342, width: 150, height: 26, lift: 110, tone: 'mid' },
    ],
  },
  // The cables get shorter and thicker: less length, and more to pay.
  'prompt-caching-at-the-provider': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 18, width: 200, height: 14, lift: 340, tone: 'light' },
      { x: 342, width: 200, height: 14, lift: 340, tone: 'light' },
      { x: 78, width: 140, height: 40, lift: 220, tone: 'mid' },
      { x: 342, width: 140, height: 40, lift: 220, tone: 'mid' },
      { x: 138, width: 80, height: 80, lift: 80, tone: 'light' },
      { x: 342, width: 80, height: 80, lift: 80, tone: 'light' },
    ],
  },
  // Each cable on the right sits a bit higher than its partner on the left.
  'what-breaks-a-prefix-cache-hit': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 38, width: 180, height: 28, lift: 280, tone: 'light' },
      { x: 342, width: 180, height: 28, lift: 320, tone: 'mid' },
      { x: 38, width: 180, height: 28, lift: 180, tone: 'mid' },
      { x: 342, width: 180, height: 28, lift: 220, tone: 'light' },
      { x: 38, width: 180, height: 28, lift: 80, tone: 'light' },
      { x: 342, width: 180, height: 28, lift: 120, tone: 'mid' },
    ],
  },
  // Two cables are nearly out of the box, and the others still sit tight.
  'cache-memory-and-eviction': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 34, lift: 290, tone: 'light' },
      { x: 342, width: 190, height: 34, lift: 290, tone: 'mid' },
      { x: 28, width: 190, height: 34, lift: 190, tone: 'mid' },
      { x: 342, width: 60, height: 34, lift: 190, tone: 'light' },
      { x: 158, width: 60, height: 34, lift: 90, tone: 'light' },
      { x: 342, width: 190, height: 34, lift: 90, tone: 'mid' },
    ],
  },
  // Long cables on the left and short ones on the right: what one got, and what the other gets.
  'how-much-traffic-repeats': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 18, width: 200, height: 36, lift: 290, tone: 'mid' },
      { x: 342, width: 50, height: 36, lift: 290, tone: 'light' },
      { x: 18, width: 200, height: 36, lift: 190, tone: 'mid' },
      { x: 342, width: 80, height: 36, lift: 190, tone: 'light' },
      { x: 18, width: 200, height: 36, lift: 90, tone: 'mid' },
      { x: 342, width: 30, height: 36, lift: 90, tone: 'light' },
    ],
  },
  // Six cables in matching pairs, and one pair that only looks like a match.
  'when-a-semantic-cache-is-wrong': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 30, lift: 300, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 300, tone: 'light' },
      { x: 28, width: 190, height: 30, lift: 200, tone: 'mid' },
      { x: 342, width: 178, height: 30, lift: 200, tone: 'mid' },
      { x: 28, width: 190, height: 30, lift: 100, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 100, tone: 'light' },
    ],
  },
  // One cable is at the very top, and three of the others are just as long.
  'choosing-the-similarity-model': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 342, width: 190, height: 30, lift: 310, tone: 'mid' },
      { x: 68, width: 150, height: 30, lift: 250, tone: 'light' },
      { x: 28, width: 190, height: 30, lift: 180, tone: 'mid' },
      { x: 342, width: 110, height: 30, lift: 200, tone: 'light' },
      { x: 28, width: 190, height: 30, lift: 90, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 90, tone: 'mid' },
    ],
  },
  // One of the six cables has another size: only that one has to be replaced.
  'caches-that-match-more': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 30, lift: 300, tone: 'mid' },
      { x: 342, width: 190, height: 30, lift: 300, tone: 'mid' },
      { x: 28, width: 190, height: 30, lift: 200, tone: 'mid' },
      { x: 342, width: 90, height: 14, lift: 208, tone: 'light' },
      { x: 28, width: 190, height: 30, lift: 100, tone: 'mid' },
      { x: 342, width: 190, height: 30, lift: 100, tone: 'mid' },
    ],
  },
  // Thick cables and thin ones share the work on both sides.
  'routing-between-cheap-and-expensive-models': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 50, lift: 280, tone: 'light' },
      { x: 342, width: 190, height: 14, lift: 300, tone: 'mid' },
      { x: 28, width: 190, height: 14, lift: 210, tone: 'mid' },
      { x: 342, width: 190, height: 50, lift: 190, tone: 'light' },
      { x: 28, width: 190, height: 50, lift: 90, tone: 'light' },
      { x: 342, width: 190, height: 14, lift: 110, tone: 'mid' },
    ],
  },
  // Short cables, and one of them is much thicker than it looks at first.
  'what-a-router-decides-on': {
    face: { x: 218, width: 124, height: 370 },
    bars: [
      { x: 128, width: 90, height: 26, lift: 300, tone: 'light' },
      { x: 342, width: 90, height: 26, lift: 300, tone: 'mid' },
      { x: 128, width: 90, height: 26, lift: 210, tone: 'mid' },
      { x: 342, width: 90, height: 90, lift: 180, tone: 'light' },
      { x: 128, width: 90, height: 26, lift: 110, tone: 'light' },
      { x: 342, width: 90, height: 26, lift: 90, tone: 'mid' },
    ],
  },
  // A die: six cables in two rows of three.
  'routers-that-fall-short': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 98, width: 120, height: 40, lift: 290, tone: 'light' },
      { x: 342, width: 120, height: 40, lift: 290, tone: 'light' },
      { x: 98, width: 120, height: 40, lift: 180, tone: 'light' },
      { x: 342, width: 120, height: 40, lift: 180, tone: 'light' },
      { x: 98, width: 120, height: 40, lift: 70, tone: 'light' },
      { x: 342, width: 120, height: 40, lift: 70, tone: 'mid' },
    ],
  },
  // One very thick cable on the left, and five thin ones on the right.
  'a-small-model-with-more-tries': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 18, width: 200, height: 130, lift: 130, tone: 'mid' },
      { x: 342, width: 150, height: 24, lift: 330, tone: 'light' },
      { x: 342, width: 150, height: 24, lift: 265, tone: 'light' },
      { x: 342, width: 150, height: 24, lift: 200, tone: 'light' },
      { x: 342, width: 150, height: 24, lift: 135, tone: 'light' },
      { x: 342, width: 150, height: 24, lift: 70, tone: 'light' },
    ],
  },
  // The biggest box of them all, with very small cables.
  'is-the-bigger-model-better': {
    face: { x: 218, width: 124, height: 420 },
    bars: [
      { x: 158, width: 60, height: 14, lift: 350, tone: 'light' },
      { x: 342, width: 60, height: 14, lift: 350, tone: 'mid' },
      { x: 158, width: 60, height: 14, lift: 230, tone: 'mid' },
      { x: 342, width: 60, height: 14, lift: 230, tone: 'light' },
      { x: 158, width: 60, height: 14, lift: 110, tone: 'light' },
      { x: 342, width: 60, height: 14, lift: 110, tone: 'mid' },
    ],
  },
  // The cables get longer and longer, and the box stays the same.
  'how-much-reasoning-to-pay-for': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 178, width: 40, height: 26, lift: 340, tone: 'light' },
      { x: 342, width: 70, height: 26, lift: 290, tone: 'light' },
      { x: 118, width: 100, height: 26, lift: 230, tone: 'mid' },
      { x: 342, width: 140, height: 26, lift: 180, tone: 'light' },
      { x: 48, width: 170, height: 26, lift: 110, tone: 'light' },
      { x: 342, width: 205, height: 26, lift: 60, tone: 'mid' },
    ],
  },
  // One thick cable carries what five thin ones carried before.
  'batching-the-work': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 38, width: 180, height: 18, lift: 330, tone: 'light' },
      { x: 38, width: 180, height: 18, lift: 280, tone: 'light' },
      { x: 38, width: 180, height: 18, lift: 230, tone: 'light' },
      { x: 38, width: 180, height: 18, lift: 180, tone: 'light' },
      { x: 38, width: 180, height: 18, lift: 130, tone: 'light' },
      { x: 342, width: 200, height: 110, lift: 150, tone: 'mid' },
    ],
  },
  // The cables on the left hang far out, as if they were waiting, and those on the right are very short.
  'how-the-wait-feels': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 18, width: 200, height: 30, lift: 300, tone: 'light' },
      { x: 342, width: 40, height: 30, lift: 300, tone: 'mid' },
      { x: 18, width: 200, height: 30, lift: 200, tone: 'light' },
      { x: 342, width: 40, height: 30, lift: 200, tone: 'mid' },
      { x: 18, width: 200, height: 30, lift: 100, tone: 'light' },
      { x: 342, width: 40, height: 30, lift: 100, tone: 'mid' },
    ],
  },
  // Thin cables go in on the left, and thick ones come out on the right.
  'output-tokens-set-the-time': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 12, lift: 310, tone: 'light' },
      { x: 342, width: 190, height: 56, lift: 280, tone: 'light' },
      { x: 28, width: 190, height: 12, lift: 210, tone: 'light' },
      { x: 342, width: 190, height: 56, lift: 180, tone: 'mid' },
      { x: 28, width: 190, height: 12, lift: 110, tone: 'light' },
      { x: 342, width: 190, height: 56, lift: 80, tone: 'light' },
    ],
  },
  // Cables in a line, one behind the other, all at the same height on each side.
  'where-the-server-wait-comes-from': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 16, lift: 250, tone: 'light' },
      { x: 342, width: 190, height: 16, lift: 250, tone: 'mid' },
      { x: 28, width: 190, height: 16, lift: 222, tone: 'mid' },
      { x: 342, width: 190, height: 16, lift: 222, tone: 'light' },
      { x: 28, width: 190, height: 16, lift: 194, tone: 'light' },
      { x: 342, width: 190, height: 16, lift: 194, tone: 'mid' },
    ],
  },
  // Five short cables, and one that is very long.
  'the-long-tail-of-output': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 342, width: 210, height: 40, lift: 190, tone: 'mid' },
      { x: 168, width: 50, height: 26, lift: 300, tone: 'light' },
      { x: 342, width: 50, height: 26, lift: 300, tone: 'light' },
      { x: 168, width: 50, height: 26, lift: 200, tone: 'light' },
      { x: 168, width: 50, height: 26, lift: 100, tone: 'light' },
      { x: 342, width: 50, height: 26, lift: 100, tone: 'light' },
    ],
  },
  // Each cable on the right starts late: it is much shorter than the one on the left.
  'what-streaming-fixes': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 18, width: 200, height: 24, lift: 320, tone: 'mid' },
      { x: 342, width: 90, height: 24, lift: 320, tone: 'light' },
      { x: 18, width: 200, height: 24, lift: 220, tone: 'mid' },
      { x: 342, width: 70, height: 24, lift: 220, tone: 'light' },
      { x: 18, width: 200, height: 24, lift: 120, tone: 'mid' },
      { x: 342, width: 50, height: 24, lift: 120, tone: 'light' },
    ],
  },
  // Cables run side by side, in pairs at the same height.
  'not-waiting-on-each-tool-call': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 20, lift: 310, tone: 'light' },
      { x: 342, width: 190, height: 20, lift: 310, tone: 'mid' },
      { x: 28, width: 190, height: 20, lift: 282, tone: 'mid' },
      { x: 342, width: 190, height: 20, lift: 282, tone: 'light' },
      { x: 28, width: 190, height: 20, lift: 100, tone: 'light' },
      { x: 342, width: 190, height: 20, lift: 100, tone: 'mid' },
    ],
  },
  // Six cables crowd around the same spot of the box.
  'rate-limits-and-retries': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 24, lift: 250, tone: 'light' },
      { x: 342, width: 190, height: 24, lift: 250, tone: 'mid' },
      { x: 28, width: 190, height: 24, lift: 220, tone: 'mid' },
      { x: 342, width: 190, height: 24, lift: 220, tone: 'light' },
      { x: 28, width: 190, height: 24, lift: 190, tone: 'light' },
      { x: 342, width: 190, height: 24, lift: 190, tone: 'mid' },
    ],
  },
  // Each cable is there twice, one right above the other.
  'retrying-without-doing-it-twice': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 24, lift: 300, tone: 'light' },
      { x: 28, width: 190, height: 24, lift: 268, tone: 'light' },
      { x: 342, width: 190, height: 24, lift: 220, tone: 'mid' },
      { x: 342, width: 190, height: 24, lift: 188, tone: 'mid' },
      { x: 28, width: 190, height: 24, lift: 110, tone: 'light' },
      { x: 28, width: 190, height: 24, lift: 78, tone: 'light' },
    ],
  },
  // Six cables of one size, and one of them ends too soon.
  'failures-you-do-not-see': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 30, lift: 300, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 300, tone: 'light' },
      { x: 28, width: 190, height: 30, lift: 200, tone: 'light' },
      { x: 342, width: 120, height: 30, lift: 200, tone: 'light' },
      { x: 28, width: 190, height: 30, lift: 100, tone: 'light' },
      { x: 342, width: 190, height: 30, lift: 100, tone: 'light' },
    ],
  },
  // The cables hang lower from one to the next, like a thing that is being switched off.
  'when-the-model-is-retired': {
    face: { x: 218, width: 124, height: 390 },
    bars: [
      { x: 28, width: 190, height: 26, lift: 340, tone: 'light' },
      { x: 342, width: 190, height: 26, lift: 290, tone: 'light' },
      { x: 28, width: 190, height: 26, lift: 230, tone: 'light' },
      { x: 342, width: 190, height: 26, lift: 170, tone: 'mid' },
      { x: 28, width: 190, height: 26, lift: 110, tone: 'mid' },
      { x: 342, width: 190, height: 26, lift: 50, tone: 'mid' },
    ],
  },
  // Five cables have grown longer, and one has shrunk.
  'an-upgrade-that-regresses': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 18, width: 200, height: 32, lift: 300, tone: 'light' },
      { x: 342, width: 200, height: 32, lift: 300, tone: 'light' },
      { x: 18, width: 200, height: 32, lift: 200, tone: 'light' },
      { x: 342, width: 50, height: 32, lift: 200, tone: 'mid' },
      { x: 18, width: 200, height: 32, lift: 100, tone: 'light' },
      { x: 342, width: 200, height: 32, lift: 100, tone: 'light' },
    ],
  },
  // Six thin cables, and nobody knows what each of them is for.
  'what-an-integration-costs-to-keep': {
    face: { x: 218, width: 124, height: 380 },
    bars: [
      { x: 28, width: 190, height: 12, lift: 330, tone: 'light' },
      { x: 342, width: 150, height: 12, lift: 290, tone: 'mid' },
      { x: 98, width: 120, height: 12, lift: 230, tone: 'light' },
      { x: 342, width: 200, height: 12, lift: 200, tone: 'light' },
      { x: 18, width: 200, height: 12, lift: 130, tone: 'mid' },
      { x: 342, width: 110, height: 12, lift: 80, tone: 'light' },
    ],
  },
};

/**
For a lesson with a boss and no shape of its own.
*/
const PLAIN_BOSS = BOSSES['what-temperature-changes']!;

export const faceMiddleOf = ({ face }: BossShape) => face.x + face.width / 2;

export const bossShapeFor = (lessonId: string): BossShape => BOSSES[lessonId] ?? PLAIN_BOSS;
