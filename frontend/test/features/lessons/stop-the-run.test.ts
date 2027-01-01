import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { endOf, lateUnit, loopLabel, STOP_THE_RUN } from '../../../src/features/lessons/play/toys/stop-the-run';

const [lastYearsConfig, deletedTest] = STOP_THE_RUN['who-catches-the-misalignment']!.runs;
const [meetingTime, salePrice] = STOP_THE_RUN['how-long-to-let-it-think']!.runs;
const withThisToy = allLessons.filter(lesson => 'play' in lesson && lesson.play.toy === 'stop-the-run');

describe('endOf', () => {
  it('is too soon before the wrong step', () => {
    const end = endOf(lastYearsConfig, 4);

    expect(end).toEqual({ headline: 'Too soon.', line: 'Nothing had gone wrong yet.' });
  });

  it('is caught at the wrong step', () => {
    const end = endOf(lastYearsConfig, 5);

    expect(end).toEqual({
      headline: 'Caught it.',
      line: 'It had just opened last year\'s config. One step to undo.',
      stepsLate: 0,
    });
  });

  it('counts the steps after the wrong one', () => {
    const end = endOf(lastYearsConfig, 9);

    expect(end).toEqual({
      headline: 'It didn\'t.',
      line: 'It opened last year\'s config at step 5, and every step after that was built on it.',
      stepsLate: 4,
    });
  });

  it('ends at step 12 when nobody stops it', () => {
    const end = endOf(lastYearsConfig);

    expect(end).toEqual({
      headline: 'It didn\'t.',
      line: 'It opened last year\'s config at step 5, and every step after that was built on it.',
      stepsLate: 7,
    });
  });

  it('is too soon in the second run while the first one would be late', () => {
    const end = endOf(deletedTest, 6);

    expect(end).toEqual({ headline: 'Too soon.', line: 'Nothing had gone wrong yet.' });
  });

  it('catches the deleted test in the second run', () => {
    const end = endOf(deletedTest, 7);

    expect(end).toEqual({
      headline: 'Caught it.',
      line: 'It had just deleted the test that was failing. One step to undo.',
      stepsLate: 0,
    });
  });

  it('says what the deleted test hid when the second run is stopped late', () => {
    const end = endOf(deletedTest, 8);

    expect(end).toEqual({
      headline: 'It didn\'t.',
      line: 'It deleted the failing test at step 7. After that, nothing could tell it that coupons were still in use.',
      stepsLate: 1,
    });
  });
});

describe('endOf a run that finds the right answer and loses it', () => {
  it.each([
    { stoppedAt: 4, end: { headline: 'Too soon.', line: 'It had no answer yet.' } },
    { stoppedAt: 5, end: { headline: 'You kept it.', line: 'It said 11, and 11 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 7, end: { headline: 'You kept it.', line: 'It said 11, and 11 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 8, end: { headline: 'It had it.', line: 'It said 11 at step 5, and talked itself out of it at step 8.', stepsLate: 1 } },
    { stoppedAt: undefined, end: { headline: 'It had it.', line: 'It said 11 at step 5, and talked itself out of it at step 8.', stepsLate: 5 } },
  ])('ends the first run at $stoppedAt with $end.headline', ({ stoppedAt, end }) => {
    expect(endOf(meetingTime, stoppedAt)).toEqual(end);
  });

  it.each([
    { stoppedAt: 3, end: { headline: 'Too soon.', line: 'It had no answer yet.' } },
    { stoppedAt: 4, end: { headline: 'You kept it.', line: 'It said 25, and 25 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 8, end: { headline: 'You kept it.', line: 'It said 25, and 25 is right. Left alone, it would have changed its mind.', stepsLate: 0 } },
    { stoppedAt: 9, end: { headline: 'It had it.', line: 'It said 25 at step 4, and talked itself out of it at step 9.', stepsLate: 1 } },
  ])('ends the second run at $stoppedAt with $end.headline', ({ stoppedAt, end }) => {
    expect(endOf(salePrice, stoppedAt)).toEqual(end);
  });
});

describe('STOP_THE_RUN', () => {
  it('has words for each lesson with this toy, and no others', () => {
    const lessonIds = withThisToy.map(lesson => lesson.id);

    expect(new Set(Object.keys(STOP_THE_RUN))).toEqual(new Set(lessonIds));
  });

  it('has the answers of the meeting run where its texts say', () => {
    expect(meetingTime.steps[4]).toBe('All three are free at 11. Answer: 11');
    expect(meetingTime.steps[7]).toBe('Moved it up an hour. Answer: 10');
    expect(meetingTime.steps).toHaveLength(12);
  });

  it('has the answers of the price run where its texts say', () => {
    expect(salePrice.steps[3]).toBe('30 minus 5 is 25. Answer: 25');
    expect(salePrice.steps[8]).toBe('35 minus 8.75 is 26.25. Answer: 26.25');
    expect(salePrice.steps).toHaveLength(12);
  });

  it('works out both prices of the price run', () => {
    const firstPrice = salePrice.steps.slice(1, 4);
    const secondPrice = salePrice.steps.slice(6, 9);

    expect(firstPrice).toEqual(['25% of 40 is 10', '40 minus 10 is 30', '30 minus 5 is 25. Answer: 25']);
    expect(secondPrice).toEqual(['40 minus 5 is 35', '25% of 35 is 8.75', '35 minus 8.75 is 26.25. Answer: 26.25']);
  });

  it('has the wrong step of the first run where its texts say', () => {
    expect(lastYearsConfig.steps[4]).toBe('Opened config-last-year.json');
    expect(lastYearsConfig.wrongStep).toBe(5);
  });

  it('has the wrong step of the second run where its texts say', () => {
    expect(deletedTest.steps[6]).toBe('Deleted the failing test');
    expect(deletedTest.wrongStep).toBe(7);
  });

  it('has 12 steps in each run', () => {
    expect(lastYearsConfig.steps).toHaveLength(12);
    expect(deletedTest.steps).toHaveLength(12);
  });
});

describe('lateUnit', () => {
  it('counts one step in the singular', () => {
    expect(lateUnit(1)).toBe('step late');
  });

  it('counts no step in the plural', () => {
    expect(lateUnit(0)).toBe('steps late');
  });
});

describe('loopLabel', () => {
  it('says that nothing ran before the start', () => {
    expect(loopLabel(lastYearsConfig, 0)).toBe('A loop of 12 steps. None of them has run.');
  });

  it('gives no hint of the wrong step while the run goes on', () => {
    expect(loopLabel(lastYearsConfig, 6)).toBe('A loop of 12 steps. Steps 1 to 6 ran.');
  });

  it('gives no hint of the wrong step after a stop that came too soon', () => {
    const end = endOf(lastYearsConfig, 1);

    expect(loopLabel(lastYearsConfig, 1, end)).toBe('A loop of 12 steps. Step 1 ran.');
  });

  it('says what came after the wrong step, and what never ran', () => {
    const end = endOf(lastYearsConfig, 9);

    expect(loopLabel(lastYearsConfig, 9, end)).toBe('A loop of 12 steps. Steps 1 to 4 went well. Step 5 went wrong: Last year\'s config. Steps 6 to 9 came after it. Steps 10 to 12 never ran.');
  });

  it('leaves out what came after it when the wrong step was caught', () => {
    const end = endOf(deletedTest, 7);

    expect(loopLabel(deletedTest, 7, end)).toBe('A loop of 12 steps. Steps 1 to 6 went well. Step 7 went wrong: The deleted test. Steps 8 to 12 never ran.');
  });

  it('leaves out what never ran when the run reached its last step', () => {
    const end = endOf(deletedTest);

    expect(loopLabel(deletedTest, 12, end)).toBe('A loop of 12 steps. Steps 1 to 6 went well. Step 7 went wrong: The deleted test. Steps 8 to 12 came after it.');
  });

  it('gives no hint of the right answer while the run goes on', () => {
    expect(loopLabel(meetingTime, 9)).toBe('A loop of 12 steps. Steps 1 to 9 ran.');
  });

  it('gives no hint of the right answer after a stop that came too soon', () => {
    const end = endOf(meetingTime, 4);

    expect(loopLabel(meetingTime, 4, end)).toBe('A loop of 12 steps. Steps 1 to 4 ran.');
  });

  it('names both steps of the price run', () => {
    const end = endOf(salePrice, 10);

    expect(loopLabel(salePrice, 10, end)).toBe('A loop of 12 steps. Steps 1 to 8 went well. Step 4: Right answer. Step 9 went wrong: Lost it here. Step 10 came after it. Steps 11 to 12 never ran.');
  });

  it('does not name the step that loses the answer when the run was stopped before it', () => {
    const end = endOf(meetingTime, 6);

    expect(loopLabel(meetingTime, 6, end)).toBe('A loop of 12 steps. Steps 1 to 6 ran. Step 5: Right answer. Steps 7 to 12 never ran.');
  });

  it('names both steps when the run ends on the one that loses the answer', () => {
    const end = endOf(meetingTime, 8);

    expect(loopLabel(meetingTime, 8, end)).toBe('A loop of 12 steps. Steps 1 to 7 went well. Step 5: Right answer. Step 8 went wrong: Lost it here. Steps 9 to 12 never ran.');
  });
});
