import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { useActiveTime } from '../src/active-time';

/**
QUIZ-1244. The time that a question is on the screen.
*/
beforeEach(() => vi.useFakeTimers({ toFake: ['performance'], now: 0 }));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});
enableAutoUnmount(afterEach);

const setHidden = (isHidden: boolean) => {
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(isHidden);
  document.dispatchEvent(new Event('visibilitychange'));
};

const mountTimer = () => {
  const wrapper = mount({ setup: () => useActiveTime(), template: '<div />' });
  return wrapper.vm as unknown as ReturnType<typeof useActiveTime>;
};

describe('useActiveTime', () => {
  it('leaves out the time in a hidden tab', () => {
    const timer = mountTimer();
    timer.restart();
    vi.advanceTimersByTime(2000);
    setHidden(true);
    vi.advanceTimersByTime(60_000);
    setHidden(false);
    vi.advanceTimersByTime(500);

    const time = timer.elapsed();
    expect(time).toBe(2500);
  });

  it('starts again for the next question', () => {
    const timer = mountTimer();
    timer.restart();
    vi.advanceTimersByTime(2000);
    timer.restart();
    vi.advanceTimersByTime(300);

    const time = timer.elapsed();
    expect(time).toBe(300);
  });

  it('counts nothing for a question that loads in a hidden tab', () => {
    const timer = mountTimer();
    setHidden(true);
    timer.restart();
    vi.advanceTimersByTime(5000);

    const time = timer.elapsed();
    expect(time).toBe(0);
  });
});
