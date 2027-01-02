import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import {
  allFilesLineFor, betterLabelFor, celebrityLineFor, cutsLineFor, DRAWINGS, factsLineFor, filesLineFor, gapLineFor, keptHalfLineFor, labelFor, lessTextLineFor, lineFor,
  notMentionedLineFor, noTwoAlikeLineFor, primesLineFor, ruleLineFor, searchLineFor, testCasesLineFor, tracedLineFor, tricksLineFor, wordingsLineFor,
  adviceLineFor, badOnesLineFor, detectorLineFor, moveLineFor, orderLineFor, rankLineFor, chainLineFor, otherModelLineFor, billLineFor, routerLineFor, noWaitingLineFor, shutdownLineFor,
} from '../../../src/features/lessons/play/toys/draw-your-guess';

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

// QUIZ-1486.
describe('the line under the verdict of the wordings', () => {
  it.each([
    [55, "You drew 55%. They meant the same, and they didn't do the same."],
    [45, "You drew 45%. They meant the same, and they didn't do the same."],
    [44, 'You drew 44%. You expected a gap, and it was wider than that.'],
    [25, 'You drew 25%. You expected a gap, and it was wider than that.'],
    [24, "You drew 24%. That's close. The wording alone did that."],
    [5, "You drew 5%. That's close. The wording alone did that."],
    [4, 'You drew 4%. It was bad, but not that bad.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = wordingsLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1494.
describe('the line under the verdict of the test cases', () => {
  it.each([
    [16, 'You drew 16. All of them, and you knew it.'],
    [15, "You drew 15. That's close, and it was even more."],
    [11, "You drew 11. That's close, and it was even more."],
    [10, 'You drew 10. You thought that it helps now and then. It helped each time.'],
    [5, 'You drew 5. You thought that it helps now and then. It helped each time.'],
    [4, 'You drew 4. It helped every time, even if only by a little.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = testCasesLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1496.
describe('the line under the verdict of the facts about a person', () => {
  it.each([
    [50, 'You drew 50%. The facts look like a whole person, and they hardly tell you what somebody thinks.'],
    [48, 'You drew 48%. You had your doubts, and it was less than that.'],
    [20, 'You drew 20%. You had your doubts, and it was less than that.'],
    [18, "You drew 18%. That's close, and it was even less."],
    [10, "You drew 10%. That's close, and it was even less."],
    [8, "You drew 8%. That's in the range."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = factsLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1504.
describe('the line under the verdict of the tricks that a model kept quiet', () => {
  it.each([
    [96, "You drew 96%. It wasn't quite that many."],
    [94, "You drew 94%. That's close. It kept quiet most of the time."],
    [78, "You drew 78%. That's close. It kept quiet most of the time."],
    [76, 'You drew 76%. You had your doubts, and it was more than that.'],
    [40, 'You drew 40%. You had your doubts, and it was more than that.'],
    [38, 'You drew 38%. It kept quiet far more often than it told.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = notMentionedLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1506.
describe('the line under the verdict of reply 16', () => {
  it.each([
    [73, "You drew 73%. The rule hadn't changed, and the replies had."],
    [65, "You drew 65%. The rule hadn't changed, and the replies had."],
    [64, 'You drew 64%. You saw it fall, and it fell further still.'],
    [45, 'You drew 45%. You saw it fall, and it fell further still.'],
    [44, "You drew 44%. That's close. It lost more than half."],
    [23, "You drew 23%. That's close. It lost more than half."],
    [22, 'You drew 22%. It fell, but not that far.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = ruleLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1519.
describe('the line under the verdict of the points that search added', () => {
  it.each([
    [10, 'You drew 10 points. It was far less than that.'],
    [9, "You drew 9 points. That's a small gain, and it was smaller still."],
    [5, "You drew 5 points. That's a small gain, and it was smaller still."],
    [4, "You drew 4 points. That's close, and it was even less."],
    [3, "You drew 3 points. That's close, and it was even less."],
    [2, "You drew 2 points. That's right in the range."],
    [1, "You drew 1 point. That's right in the range."],
    [0, 'You drew 0 points. There was a gain, but only a small one.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = searchLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1528.
describe('the line under the verdict of what came down to the search', () => {
  it.each([
    [86, "You drew 86%. It wasn't quite that much."],
    [84, "You drew 84%. That's close. Most of it came down to the search."],
    [64, "You drew 64%. That's close. Most of it came down to the search."],
    [62, 'You drew 62%. The search had an even bigger part in it.'],
    [30, 'You drew 30%. The search had an even bigger part in it.'],
    [28, 'You drew 28%. It was most of it, and not a little.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = tracedLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1535.
describe('the line under the verdict of the new cuts', () => {
  it.each([
    [97, "You drew 97%. It wasn't quite that many."],
    [96, "You drew 96%. That's close. The cuts alone did that."],
    [77, "You drew 77%. That's close. The cuts alone did that."],
    [76, 'You drew 76%. You expected a gain, and it was larger than that.'],
    [61, 'You drew 61%. You expected a gain, and it was larger than that.'],
    [60, 'You drew 60%. Nothing but the cuts had changed, and the score jumped.'],
    [50, 'You drew 50%. Nothing but the cuts had changed, and the score jumped.'],
    [49, 'You drew 49%. The new cuts did no harm here. They helped a lot.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = cutsLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1540.
describe('the line under the verdict of a quarter of the text', () => {
  it.each([
    [30, "You drew 30% better. It was less than that, even at best."],
    [25, "You drew 25% better. That's close to the best result."],
    [15, "You drew 15% better. That's close to the best result."],
    [10, 'You drew 10% better. You expected a gain, and the best one was larger.'],
    [5, 'You drew 5% better. You expected a gain, and the best one was larger.'],
    [0, 'You drew no change. At best, it did better with less.'],
    [-5, 'You drew 5% worse. It had about a quarter of the text, and at best it did better.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = lessTextLineFor(guess);

    expect(line).toBe(expected);
  });
});

describe('the label of a bar for better or worse', () => {
  it.each([
    [20, '20% better'],
    [0, 'No change'],
    [-20, '20% worse'],
  ])('names %i in words', (percent, expected) => {
    const label = betterLabelFor(percent);

    expect(label).toBe(expected);
  });
});

// QUIZ-1545.
describe('the line under the verdict of the models that kept half', () => {
  it.each([
    [13, 'You drew 13. All of them had room to spare, and only two kept half.'],
    [10, 'You drew 10. All of them had room to spare, and only two kept half.'],
    [9, 'You drew 9. You had your doubts, and it was even fewer.'],
    [5, 'You drew 5. You had your doubts, and it was even fewer.'],
    [4, "You drew 4. That's close, and it was even fewer."],
    [3, "You drew 3. That's close, and it was even fewer."],
    [2, "You drew 2. That's it exactly."],
    [1, 'You drew 1. It was bad, but two of them did keep half.'],
    [0, 'You drew 0. It was bad, but two of them did keep half.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = keptHalfLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1551.
describe('the line under the verdict of the hidden file', () => {
  it.each([
    [90, 'You drew 90%. It had every other file, and most of its versions still failed.'],
    [70, 'You drew 70%. It had every other file, and most of its versions still failed.'],
    [69, 'You drew 69%. You had your doubts, and it was less than that.'],
    [49, 'You drew 49%. You had your doubts, and it was less than that.'],
    [48, "You drew 48%. That's close."],
    [28, "You drew 28%. That's close."],
    [27, 'You drew 27%. It did better than that, but it still failed more often than not.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = allFilesLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1555.
describe('the line under the verdict of the wins by order', () => {
  it.each([
    [76, "You drew 76. It wasn't quite that many."],
    [75, "You drew 75. That's close. The order did all of that."],
    [56, "You drew 56. That's close. The order did all of that."],
    [55, 'You drew 55. You had your doubts, and it was more than that.'],
    [20, 'You drew 20. You had your doubts, and it was more than that.'],
    [19, 'You drew 19. The order alone was enough to win most of them.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = orderLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1561.
describe('the line under the verdict of the bad programs', () => {
  it.each([
    [86, 'You drew 86%. They let most of the bad through, too.'],
    [84, 'You drew 84%. You had your doubts, and it was fewer than that.'],
    [50, 'You drew 50%. You had your doubts, and it was fewer than that.'],
    [48, 'You drew 48%. You expected them to miss a lot, and they missed more.'],
    [26, 'You drew 26%. You expected them to miss a lot, and they missed more.'],
    [24, "You drew 24%. That's in the range."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = badOnesLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1564.
describe('the line under the verdict of the parts with another order', () => {
  it.each([
    [12, "You drew 12. It wasn't quite all of them."],
    [11, "You drew 11. That's close. One run mixed up somebody in most of the parts."],
    [9, "You drew 9. That's close. One run mixed up somebody in most of the parts."],
    [8, 'You drew 8. You had your doubts, and it was more than that.'],
    [5, 'You drew 5. You had your doubts, and it was more than that.'],
    [4, 'You drew 4. In most parts, a single run had at least two models the wrong way round.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = rankLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1568.
describe('the line under the verdict of the detector', () => {
  it.each([
    [95, 'You drew 95. It was right about half the time.'],
    [80, 'You drew 80. It was right about half the time.'],
    [79, 'You drew 79. You had your doubts, and it did worse than that.'],
    [60, 'You drew 60. You had your doubts, and it did worse than that.'],
    [59, "You drew 59. That's close. A coin does about as well."],
    [41, "You drew 41. That's close. A coin does about as well."],
    [40, "You drew 40. It wasn't that bad. A coin gets about 50, and so did the detector."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = detectorLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1571.
describe('the line under the verdict of the biggest move', () => {
  it.each([
    [10, "You drew 10 places. It wasn't quite that far."],
    [9, "You drew 9 places. It wasn't quite that far."],
    [8, "You drew 8 places. That's the biggest move they saw."],
    [7, "You drew 7 places. That's close to the biggest move."],
    [6, "You drew 6 places. That's close to the biggest move."],
    [5, 'You drew 5 places. The biggest move was wider than that.'],
    [2, 'You drew 2 places. The biggest move was wider than that.'],
    [1, "You drew 1 place. The questions stayed the same, and the ranking didn't."],
    [0, "You drew 0 places. The questions stayed the same, and the ranking didn't."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = moveLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1577.
describe('the line under the verdict of the general advice', () => {
  it.each([
    [30, 'You drew 30. It got 17 fewer right.'],
    [26, 'You drew 26. It got 17 fewer right.'],
    [23, 'You drew 23. It got 17 fewer right.'],
    [22, 'You drew 22. You expected some harm, and there was more of it.'],
    [14, 'You drew 14. You expected some harm, and there was more of it.'],
    [13, "You drew 13. That's close. Most of the right answers were gone."],
    [5, "You drew 5. That's close. Most of the right answers were gone."],
    [4, 'You drew 4. It was bad, but not that bad.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = adviceLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1586.
describe('the line under the verdict of the 20 calls', () => {
  it.each([
    [88, "You drew 88%. One good step doesn't promise you twenty."],
    [87, 'You drew 87%. You saw it fall, and it fell further still.'],
    [80, 'You drew 80%. You saw it fall, and it fell further still.'],
    [79, "You drew 79%. That's close, and you knew more than the steps told you."],
    [68, "You drew 68%. That's close, and you knew more than the steps told you."],
    [67, 'You drew 67%. It fell, but not that far.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = chainLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1592.
describe('the line under the verdict of the other model', () => {
  it.each([
    [77, 'You drew 77%. It helped the other model, and it hurt this one.'],
    [76, 'You drew 76%. You didn\'t expect a gain, and it was worse than that.'],
    [59, 'You drew 59%. You didn\'t expect a gain, and it was worse than that.'],
    [58, 'You drew 58%. That\'s close. The same change helped the other model.'],
    [47, 'You drew 47%. That\'s close. The same change helped the other model.'],
    [46, 'You drew 46%. It fell, but not that far.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = otherModelLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1598.
describe('the line under the verdict of the bill', () => {
  it.each([
    [160, 'You drew $160. It did cost more, but not that much more.'],
    [158, 'You drew $158. That\'s close. Less text cost more money.'],
    [126, 'You drew $126. That\'s close. Less text cost more money.'],
    [124, 'You drew $124. You didn\'t expect it to save money, and it was worse than that.'],
    [100, 'You drew $100. You didn\'t expect it to save money, and it was worse than that.'],
    [98, 'You drew $98. It sent less text, and it cost more.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = billLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1607.
describe('the line under the verdict of the six routers', () => {
  it.each([
    [4, 'You drew 4. They looked at each question, and random picks did just as well.'],
    [3, 'You drew 3. You had your doubts about some. It was all of them.'],
    [1, 'You drew 1. You had your doubts about some. It was all of them.'],
    [0, 'You drew 0. You expected nothing from them, and you were right.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = routerLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1617.
describe('the line under the verdict of the task without waiting', () => {
  it.each([
    [35, 'You drew 35 seconds. Even with the smallest gain, it would be faster than that.'],
    [34, 'You drew 34 seconds. That\'s in the range of the study. The best result was faster.'],
    [16, 'You drew 16 seconds. That\'s in the range of the study. The best result was faster.'],
    [15, 'You drew 15 seconds. That\'s close to the best case.'],
    [5, 'You drew 5 seconds. That\'s close to the best case.'],
    [4, 'You drew 4 seconds. It was fast, but not that fast.'],
    [1, 'You drew 1 second. It was fast, but not that fast.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = noWaitingLineFor(guess);

    expect(line).toBe(expected);
  });
});

// QUIZ-1621.
describe('the line under the verdict of the moves after a shutdown', () => {
  it.each([
    [89, 'You drew 89%. Many were late, but not quite that many.'],
    [88, 'You drew 88%. That\'s close. Their apps had already begun to fail.'],
    [75, 'You drew 75%. That\'s close. Their apps had already begun to fail.'],
    [74, 'You drew 74%. It was more than that. Their apps had already begun to fail.'],
    [40, 'You drew 40%. It was more than that. Their apps had already begun to fail.'],
    [39, 'You drew 39%. Most of them moved only after their app had begun to fail.'],
  ])('answers a guess of %i', (guess, expected) => {
    const line = shutdownLineFor(guess);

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
