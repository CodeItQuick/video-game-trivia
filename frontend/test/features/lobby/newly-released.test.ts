import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mountLobby } from '../../support/lobby';
import { mockFetchJson } from '../../support/fetch-stubs';
import {
  isNewlyReleased,
  playableQuizzes,
  RECENTLY_RELEASED_DAYS,
} from '../../../src/quiz-registry/quiz-registry';
import { lastVisit, recordVisit } from '../../../src/player-identity';

/**
 * QUIZ-085. A bank nobody notices is not a reason to return.
 *
 * The window is counted from the release date, so the clock is frozen rather
 * than the dates edited: the real definitions carry the real release days.
 */
const NOW = new Date('2026-08-30T12:00:00Z');
const quizWith = (releasedOn: string) => ({ ...playableQuizzes[0]!, releasedOn });

beforeEach(() => {
  localStorage.clear();
  mockFetchJson({ gameInstanceMade: true, sessionId: 'session-1' });
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('a newly released bank', () => {
  it('is new on the day it shipped', () => {
    expect(isNewlyReleased(quizWith('2026-08-30'), NOW)).toBe(true);
  });

  it('stops being new once the window has passed', () => {
    expect(isNewlyReleased(quizWith('2026-01-01'), NOW)).toBe(false);
  });

  it('is new on the last day of the window and not the day after', () => {
    const inside = new Date(NOW.getTime() - (RECENTLY_RELEASED_DAYS - 1) * 86_400_000);
    const outside = new Date(NOW.getTime() - (RECENTLY_RELEASED_DAYS + 1) * 86_400_000);

    expect(isNewlyReleased(quizWith(inside.toISOString().slice(0, 10)), NOW)).toBe(true);
    expect(isNewlyReleased(quizWith(outside.toISOString().slice(0, 10)), NOW)).toBe(false);
  });

  it('is not new to a player who has already visited since it shipped', () => {
    const visited = new Date('2026-08-29T00:00:00Z');

    expect(isNewlyReleased(quizWith('2026-08-20'), NOW, visited)).toBe(false);
  });

  it('is still new to a player whose last visit came before it shipped', () => {
    const visited = new Date('2026-08-10T00:00:00Z');

    expect(isNewlyReleased(quizWith('2026-08-20'), NOW, visited)).toBe(true);
  });

  it('reads a release date the definition got wrong as not new, rather than crashing', () => {
    expect(isNewlyReleased(quizWith('not a date'), NOW)).toBe(false);
  });
});

describe('the lobby marking what is new', () => {
  it('badges a bank released inside the window', () => {
    vi.setSystemTime(new Date('2026-09-01T00:00:00Z'));
    const recent = playableQuizzes.find(quiz => quiz.releasedOn === '2026-08-30')!;

    const wrapper = mountLobby();

    expect(wrapper.find(`#new-badge-${recent.id}`).exists()).toBe(true);
    vi.useRealTimers();
  });

  it('leaves an older bank unbadged', () => {
    vi.setSystemTime(new Date('2026-09-01T00:00:00Z'));
    const old = playableQuizzes.find(quiz => quiz.releasedOn === '2026-02-22')!;

    const wrapper = mountLobby();

    expect(wrapper.find(`#new-badge-${old.id}`).exists()).toBe(false);
    vi.useRealTimers();
  });

  it('puts the new banks first', () => {
    vi.setSystemTime(new Date('2026-09-01T00:00:00Z'));

    const wrapper = mountLobby();
    const first = wrapper.findAll('.quiz-card')[0]!;

    expect(first.find('.chip--new').exists()).toBe(true);
    vi.useRealTimers();
  });

  it('records the visit, so the next one compares against today', () => {
    expect(lastVisit()).toBeNull();

    mountLobby();

    expect(lastVisit()).not.toBeNull();
  });

  it('stays a first visit when storage refuses to remember', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage disabled');
    });

    recordVisit();

    expect(lastVisit()).toBeNull();
    vi.restoreAllMocks();
  });
});
