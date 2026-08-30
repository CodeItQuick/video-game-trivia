import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { playerId } from '../../../src/player-identity';
import { mockFetchJson } from '../../support/fetch-stubs';
import { mountLobby } from '../../support/lobby';

/**
 * QUIZ-074. The lobby is where a returning player is recognised: it sends the
 * id this browser keeps, and shows what the server says when a bank has nothing
 * new left in it.
 */
// By id rather than by position: QUIZ-078 put a topic picker on each card, so
// the first button on the page is no longer a start button.
const startFirstQuiz = async (wrapper: ReturnType<typeof mountLobby>) => {
  await wrapper.find('.quiz-card__cta').trigger('click');
  await flushPromises();
};

beforeEach(() => {
  localStorage.clear();
  mockFetchJson({ gameInstanceMade: true, sessionId: 'session-1' });
});

afterEach(() => {
  vi.unstubAllGlobals();
  // The storage-refuses case spies on the prototype, and a spy left in place
  // makes every later playerId() a different one.
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('the id this browser is known by', () => {
  it('is the same on a second visit', () => {
    expect(playerId()).toBe(playerId());
  });

  it('is a new one once the browser forgets it', () => {
    const first = playerId();
    localStorage.clear();

    expect(playerId()).not.toBe(first);
  });

  it('is still issued when storage refuses to remember', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage disabled');
    });

    expect(playerId()).toHaveLength(36);
  });
});

describe('starting a quiz as a returning player', () => {
  it('sends the id with the request', async () => {
    const wrapper = mountLobby();

    await startFirstQuiz(wrapper);

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining(`player_id=${playerId()}`),
    );
  });

  it('starts the quiz as normal when the bank still has questions', async () => {
    const wrapper = mountLobby();

    await startFirstQuiz(wrapper);

    expect(wrapper.emitted('gameCreated')).toBeTruthy();
  });
});

describe('a bank this player has finished', () => {
  beforeEach(() => {
    mockFetchJson({ gameInstanceMade: false, bankExhausted: true, questionsRemaining: 4 });
  });

  it('says so rather than failing silently', async () => {
    const wrapper = mountLobby();

    await startFirstQuiz(wrapper);

    expect(wrapper.text()).toContain('You have answered every question in this quiz');
  });

  it('starts no game', async () => {
    const wrapper = mountLobby();

    await startFirstQuiz(wrapper);

    expect(wrapper.emitted('gameCreated')).toBeFalsy();
  });

  it('does not report it as a failed request', async () => {
    const wrapper = mountLobby();

    await startFirstQuiz(wrapper);

    expect(wrapper.text()).not.toContain('Failed to start game');
  });
});
