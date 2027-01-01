import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { celebrityLineFor, DRAWINGS, filesLineFor, gapLineFor, labelFor, lineFor, noTwoAlikeLineFor, primesLineFor, tricksLineFor } from '../../../src/features/lessons/play/toys/draw-your-guess';

// QUIZ-1418.
describe('the line under the verdict', () => {
  it.each([
    [40, "You drew 40% faster. The developers got it wrong too, even after they'd finished."],
    [15, "You drew 15% faster. The developers got it wrong too, even after they'd finished."],
    [5, "You drew 5% faster. The developers got it wrong too, even after they'd finished."],
    [0, "You drew no change. The developers were further off than you, even after they'd finished."],
    [-5, "You drew 5% slower. That's closer than the developers got, even after they'd finished."],
    [-10, "You drew 10% slower. That's closer than the developers got, even after they'd finished."],
    [-40, "You drew 40% slower. That's closer than the developers got, even after they'd finished."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = lineFor(guess);

    expect(line).toBe(expected);
  });
});

describe('the label of a bar', () => {
  it.each([
    [15, '15% faster'],
    [0, 'No change'],
    [-10, '10% slower'],
  ])('names %i in words', (percent, expected) => {
    const label = labelFor(percent);

    expect(label).toBe(expected);
  });
});

// QUIZ-1440.
describe('the line under the verdict of June', () => {
  it.each([
    [84, "You drew 84%. The name hadn't changed, but the answers had."],
    [76, "You drew 76%. The name hadn't changed, but the answers had."],
    [74, 'You drew 74%. You saw it fall, and it fell further still.'],
    [64, 'You drew 64%. You saw it fall, and it fell further still.'],
    [62, "You drew 62%. That's close, and you knew more than the name told you."],
    [42, "You drew 42%. That's close, and you knew more than the name told you."],
    [40, 'You drew 40%. It fell, but not that far.'],
    [0, 'You drew 0%. It fell, but not that far.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = primesLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1452.
describe('the line under the verdict of the coding tasks', () => {
  it.each([
    [0, 'You drew 0%. One good try says less than it seems to.'],
    [18, 'You drew 18%. One good try says less than it seems to.'],
    [20, 'You drew 20%. You had your doubts, and it was more than that.'],
    [46, 'You drew 46%. You had your doubts, and it was more than that.'],
    [48, "You drew 48%. That's right in the range."],
    [76, "You drew 76%. That's right in the range."],
    [78, "You drew 78%. It wasn't quite that many."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = noTwoAlikeLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1450.
describe('the line under the verdict of the tricks', () => {
  it.each([
    [40, 'You drew 40%. The training sounded better than it was.'],
    [20, 'You drew 20%. The training sounded better than it was.'],
    [19, 'You drew 19%. You had your doubts, and it was less than that.'],
    [10, 'You drew 10%. You had your doubts, and it was less than that.'],
    [9, "You drew 9%. That's close, and it was even less."],
    [4, "You drew 4%. That's close, and it was even less."],
    [3, "You drew 3%. You didn't fall for it."],
    [0, "You drew 0%. You didn't fall for it."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = tricksLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1461.
describe('the line under the verdict of the celebrities', () => {
  it.each([
    [70, "You drew 70%. It's the same fact, and it was much harder to reach from the other side."],
    [69, 'You drew 69%. You expected it to fall, and it fell further still.'],
    [45, 'You drew 45%. You expected it to fall, and it fell further still.'],
    [44, "You drew 44%. That's close. Knowing one side often didn\'t give it the other."],
    [23, "You drew 23%. That's close. Knowing one side often didn\'t give it the other."],
    [22, 'You drew 22%. It fell, but not that far.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = celebrityLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1464.
describe('the line under the verdict of the files', () => {
  it.each([
    [96, "You drew 96%. It wasn't quite that many."],
    [94, "You drew 94%. That's close. Most files had something wrong."],
    [74, "You drew 74%. That's close. Most files had something wrong."],
    [72, 'You drew 72%. You had your doubts, and it was more than that.'],
    [40, 'You drew 40%. You had your doubts, and it was more than that.'],
    [38, 'You drew 38%. It was most of the files, not a few.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = filesLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1467.
describe('the line under the verdict of the gap', () => {
  it.each([
    [20, 'You drew 20 points. It sounded almost as sure when it was wrong.'],
    [19, 'You drew 19 points. You had your doubts, and the gap was smaller still.'],
    [6, 'You drew 6 points. You had your doubts, and the gap was smaller still.'],
    [5, "You drew 5 points. That's right in the range."],
    [1, "You drew 1 point. That's right in the range."],
    [0, 'You drew 0 points. There was a gap, but only a small one.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = gapLineFor(guess);

    expect(line).toBe(expected);
  });
});

describe('DRAWINGS', () => {
  it('has a drawing for each lesson that names this toy, and no others', () => {
    const played = allLessons.filter(lesson => 'play' in lesson);
    const withToy = played.filter(lesson => lesson.play.toy === 'draw-your-guess');
    const lessonIds = withToy.map(lesson => lesson.id);
    const drawingIds = Object.keys(DRAWINGS);

    expect(new Set(drawingIds)).toEqual(new Set(lessonIds));
  });
});
