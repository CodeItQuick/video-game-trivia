import { describe, it, expect } from 'vitest';
import { endOf, lateUnit, loopLabel, RUNS } from '../../../src/features/lessons/play/toys/stop-the-run';

const [lastYearsConfig, deletedTest] = RUNS;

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

describe('RUNS', () => {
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
});
