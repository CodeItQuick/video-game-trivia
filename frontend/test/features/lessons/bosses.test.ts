import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { BOSSES, bossShapeFor } from '../../../src/features/lessons/boss/bosses';

const withBoss = allLessons.filter(lesson => lesson.boss);
const excuseCounts = withBoss.map(lesson => [lesson.id, lesson.boss!.excuses.length] as const);

const CANVAS = { width: 560, height: 440 };
const cableBosses = withBoss.filter(lesson => lesson.area === 'llm_apis').map(lesson => [lesson.id, BOSSES[lesson.id]!] as const);

type Shape = (typeof BOSSES)[string];
type Bar = Shape['bars'][number];

const isPluggedIn = (bar: Bar, face: Shape['face']): boolean => bar.x + bar.width === face.x || bar.x === face.x + face.width;
const isOnCanvas = ({ x, width, height, lift = 0 }: Bar): boolean => x >= 0 && x + width <= CANVAS.width && lift >= 0 && lift + height <= CANVAS.height;
const isOverlapping = (bar: Bar, other: Bar): boolean => bar.x < other.x + other.width && other.x < bar.x + bar.width
  && bar.lift! < other.lift! + other.height && other.lift! < bar.lift! + bar.height;

describe('BOSSES', () => {
  it('has a shape for each lesson with a boss, and no others', () => {
    const lessonIds = withBoss.map(lesson => lesson.id);
    const shapeIds = Object.keys(BOSSES);
    expect(new Set(shapeIds)).toEqual(new Set(lessonIds));
  });

  // The belief starts with two points for each question, and loses a bar for each point.
  // boss-fight.test.ts of the domain checks that a boss has one excuse for each question.
  it.each(excuseCounts)('has two bars for each question of %s', (id, questionCount) => {
    expect(BOSSES[id]!.bars).toHaveLength(2 * questionCount);
  });

  // QUIZ-1583.
  it.each(cableBosses)('plugs each cable of %s into the box', (_id, boss) => {
    const loose = boss.bars.filter(bar => !isPluggedIn(bar, boss.face));

    expect(loose).toEqual([]);
  });

  it.each(cableBosses)('keeps each cable of %s on the canvas', (_id, { bars }) => {
    const outside = bars.filter(bar => !isOnCanvas(bar));

    expect(outside).toEqual([]);
  });

  it.each(cableBosses)('keeps the cables of %s apart', (_id, { bars }) => {
    const overlapping = bars.filter((bar, index) => bars.slice(index + 1).some(other => isOverlapping(bar, other)));

    expect(overlapping).toEqual([]);
  });

  it('gives a lesson with no shape the one of the first lesson', () => {
    const shape = bossShapeFor('no-such-lesson');
    expect(shape.face).toEqual({ x: 218, width: 124, height: 380 });
  });
});
