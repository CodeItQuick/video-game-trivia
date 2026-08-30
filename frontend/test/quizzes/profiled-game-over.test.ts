import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { profiledGameOvers } from '../support/quiz-game-over';

// The three profiling game-over wrappers — MBTI, work style and leadership —
// take no MMR. Each fetches the finished sitting's statistics on mount and
// renders a result from the payload, so the spec is parameterised over what
// each one asks for and what it must show.

const HOST = 'http://localhost:3000';
const SESSION = 'session-42';

const mockFetchSuccess = (payload: Record<string, unknown>) => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(payload) }),
  );
};

const mockFetchFailure = () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')));
};

const mockFetchServerError = () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
};

const mountAndFlush = async (component: (typeof profiledGameOvers)[number]['component']) => {
  const wrapper = mount(component, { props: { sessionId: SESSION, hostAddress: HOST } });
  await flushPromises();
  return wrapper;
};

afterEach(() => {
  vi.unstubAllGlobals();
});

for (const quiz of profiledGameOvers) {
  describe(`${quiz.id} game over`, () => {
    it('names the quiz that was completed', async () => {
      mockFetchSuccess(quiz.profile);
      expect((await mountAndFlush(quiz.component)).text()).toContain(quiz.intro);
    });

    it('asks the server for this sitting by id', async () => {
      mockFetchSuccess(quiz.profile);
      await mountAndFlush(quiz.component);
      expect(vi.mocked(fetch)).toHaveBeenCalledWith(
        `${HOST}/api/statistics?session_id=${SESSION}`,
      );
    });

    it('fetches once on mount', async () => {
      mockFetchSuccess(quiz.profile);
      await mountAndFlush(quiz.component);
      expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
    });

    for (const shown of quiz.showsOnSuccess) {
      it(`shows "${shown}" once the profile arrives`, async () => {
        mockFetchSuccess(quiz.profile);
        expect((await mountAndFlush(quiz.component)).text()).toContain(shown);
      });
    }

    it('shows a placeholder rather than a result for an empty profile', async () => {
      mockFetchSuccess({});
      expect((await mountAndFlush(quiz.component)).text()).toContain(quiz.placeholder);
    });

    it('explains a failed request instead of showing an empty result', async () => {
      mockFetchFailure();
      expect((await mountAndFlush(quiz.component)).text()).toContain(quiz.errorMessage);
    });

    it('treats a server error as a failed request', async () => {
      mockFetchServerError();
      expect((await mountAndFlush(quiz.component)).text()).toContain(quiz.errorMessage);
    });

    it('hides the result panel while the error is showing', async () => {
      mockFetchFailure();
      const wrapper = await mountAndFlush(quiz.component);
      expect(wrapper.text()).not.toContain(quiz.showsOnSuccess[0]);
    });

    it('retries the request when the retry button is pressed', async () => {
      mockFetchFailure();
      const wrapper = await mountAndFlush(quiz.component);
      mockFetchSuccess(quiz.profile);
      await wrapper.find('button').trigger('click');
      await flushPromises();
      expect(wrapper.text()).toContain(quiz.showsOnSuccess[0]);
    });

    it('clears the error message on a successful retry', async () => {
      mockFetchFailure();
      const wrapper = await mountAndFlush(quiz.component);
      mockFetchSuccess(quiz.profile);
      await wrapper.find('button').trigger('click');
      await flushPromises();
      expect(wrapper.text()).not.toContain(quiz.errorMessage);
    });
  });
}

describe('the profiling game-over catalog', () => {
  it('covers the three quizzes that fetch a profile', () => {
    expect(profiledGameOvers.map(quiz => quiz.id)).toEqual(['mbti', 'work-style', 'leadership']);
  });
});
