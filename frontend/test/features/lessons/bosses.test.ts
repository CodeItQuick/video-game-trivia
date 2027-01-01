import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { BOSSES, bossShapeFor } from '../../../src/features/lessons/boss/bosses';

const withBoss = allLessons.filter(lesson => lesson.boss);
const excuseCounts = withBoss.map(lesson => [lesson.id, lesson.boss!.excuses.length] as const);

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

  it('gives a lesson with no shape the one of the first lesson', () => {
    const shape = bossShapeFor('no-such-lesson');
    expect(shape.face).toEqual({ x: 218, width: 124, height: 380 });
  });
});
