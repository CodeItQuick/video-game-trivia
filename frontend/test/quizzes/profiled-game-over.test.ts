import { describe, it, expect, vi, afterEach } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { profiledGameOvers } from '../support/quiz-game-over';
import { HOST, SESSION } from '../support/api';
import { mockFetchJson, mockFetchRejected, mockFetchStatus } from '../support/fetch-stubs';
import { mountAndFlush } from '../support/mounting';

// The three profiling game-over wrappers — MBTI, work style and leadership —
// take no MMR. Each fetches the finished sitting's statistics on mount and
// renders a result from the payload, so the spec is parameterised over what
// each one asks for and what it must show.

const mountAndFetchProfile = (component: (typeof profiledGameOvers)[number]['component']) =>
  mountAndFlush(component, { sessionId: SESSION, hostAddress: HOST });

afterEach(() => {
  vi.unstubAllGlobals();
});

for (const quiz of profiledGameOvers) {
  describe(`${quiz.id} game over`, () => {
    it('names the quiz that was completed', async () => {
      mockFetchJson(quiz.profile);
      const wrapper = await mountAndFetchProfile(quiz.component);
      expect(wrapper.text()).toContain(quiz.intro);
    });

    it('asks the server for this sitting by id', async () => {
      mockFetchJson(quiz.profile);
      await mountAndFetchProfile(quiz.component);
      expect(vi.mocked(fetch)).toHaveBeenCalledWith(
        `${HOST}/api/statistics?session_id=${SESSION}`,
      );
    });

    it('fetches once on mount', async () => {
      mockFetchJson(quiz.profile);
      await mountAndFetchProfile(quiz.component);
      expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
    });

    for (const shown of quiz.showsOnSuccess) {
      it(`shows "${shown}" once the profile arrives`, async () => {
        mockFetchJson(quiz.profile);
        const wrapper = await mountAndFetchProfile(quiz.component);
        expect(wrapper.text()).toContain(shown);
      });
    }

    it('shows a placeholder rather than a result for an empty profile', async () => {
      mockFetchJson({});
      const wrapper = await mountAndFetchProfile(quiz.component);
      expect(wrapper.text()).toContain(quiz.placeholder);
    });

    it('explains a failed request instead of showing an empty result', async () => {
      mockFetchRejected();
      const wrapper = await mountAndFetchProfile(quiz.component);
      expect(wrapper.text()).toContain(quiz.errorMessage);
    });

    it('treats a server error as a failed request', async () => {
      mockFetchStatus(500);
      const wrapper = await mountAndFetchProfile(quiz.component);
      expect(wrapper.text()).toContain(quiz.errorMessage);
    });

    it('hides the result panel while the error is showing', async () => {
      mockFetchRejected();
      const wrapper = await mountAndFetchProfile(quiz.component);
      expect(wrapper.text()).not.toContain(quiz.showsOnSuccess[0]);
    });

    it('retries the request when the retry button is pressed', async () => {
      mockFetchRejected();
      const wrapper = await mountAndFetchProfile(quiz.component);
      mockFetchJson(quiz.profile);
      await wrapper.find('button').trigger('click');
      await flushPromises();
      expect(wrapper.text()).toContain(quiz.showsOnSuccess[0]);
    });

    it('clears the error message on a successful retry', async () => {
      mockFetchRejected();
      const wrapper = await mountAndFetchProfile(quiz.component);
      mockFetchJson(quiz.profile);
      await wrapper.find('button').trigger('click');
      await flushPromises();
      expect(wrapper.text()).not.toContain(quiz.errorMessage);
    });
  });
}

describe('the profiling game-over catalog', () => {
  it('covers the three quizzes that fetch a profile', () => {
    const ids = profiledGameOvers.map(quiz => quiz.id);
    expect(ids).toEqual(['mbti', 'work-style', 'leadership']);
  });
});
