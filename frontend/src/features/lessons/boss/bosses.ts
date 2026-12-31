import type { CoverTone } from '../../../subject-covers';

/**
QUIZ-1428. The shape of each boss, by the id of its lesson. It is a bar chart on a canvas of
560 by 440, like the cover of How LLMs Work. Every bar stands on the ground, and the first
bar in the list falls first. A lesson has two bars for each question of its fight.
*/
export type Bar = { x: number; width: number; height: number; tone: CoverTone };
export type BossShape = { face: Omit<Bar, 'tone'>; bars: Bar[] };

export const CANVAS = { width: 560, height: 440 };

export const BOSSES: Record<string, BossShape> = {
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
};

/**
For a lesson with a boss and no shape of its own.
*/
const PLAIN_BOSS = BOSSES['what-temperature-changes']!;

export const bossShapeFor = (lessonId: string): BossShape => BOSSES[lessonId] ?? PLAIN_BOSS;
