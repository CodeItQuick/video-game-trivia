import { describe, it, expect, afterEach, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import GameOver from '../../src/quizzes/backend-developer/GameOver.vue';
import { setAuth0Hook, type Auth0Vue } from '../../src/auth';

/**
 * QUIZ-137. The end of the role test is the only moment the visitor has
 * something to lose, so it is where the account is asked for. The score comes
 * first and the prompt second, and declining costs one click.
 */
const mountGameOver = (finalMmr = 2600) => mount(GameOver, { props: { finalMmr } });

const fakeAuth = (overrides: Partial<Auth0Vue> = {}): Auth0Vue => ({
  isAuthenticated: { value: false },
  user: { value: undefined },
  loginWithRedirect: vi.fn(),
  logout: vi.fn(),
  getAccessTokenSilently: vi.fn().mockResolvedValue('a-token'),
  ...overrides,
});

afterEach(() => setAuth0Hook(null));

describe('the role test result', () => {
  it('names the rating for the whole role', () => {
    expect(mountGameOver(2600).text()).toContain('Backend Developer');
  });

  it('shows the score whether or not an account is possible', () => {
    expect(mountGameOver(2600).text()).toContain('2600');
  });
});

describe('offering the account at the end of the role test', () => {
  it('asks a logged-out visitor to keep the result', () => {
    setAuth0Hook(() => fakeAuth());

    expect(mountGameOver().find('#keep-result').exists()).toBe(true);
  });

  it('says what an account is for, not just that it exists', () => {
    setAuth0Hook(() => fakeAuth());

    expect(mountGameOver().text()).toContain('carries your rating to any browser');
  });

  it('sends the visitor to Auth0 when they accept', async () => {
    const auth = fakeAuth();
    setAuth0Hook(() => auth);

    await mountGameOver().find('#keep-result').trigger('click');

    expect(auth.loginWithRedirect).toHaveBeenCalledOnce();
  });

  it('takes no for an answer in one click', async () => {
    setAuth0Hook(() => fakeAuth());
    const wrapper = mountGameOver();

    await wrapper.find('#decline-account').trigger('click');

    expect(wrapper.find('#keep-result').exists()).toBe(false);
  });

  it('still shows the score after the prompt is declined', async () => {
    setAuth0Hook(() => fakeAuth());
    const wrapper = mountGameOver(2600);

    await wrapper.find('#decline-account').trigger('click');

    expect(wrapper.text()).toContain('2600');
  });

  it('never asks a player who is already logged in', () => {
    setAuth0Hook(() => fakeAuth({ isAuthenticated: { value: true } }));

    expect(mountGameOver().find('#keep-result').exists()).toBe(false);
  });

  it('never asks when there is no tenant to log in to', () => {
    expect(mountGameOver().find('#keep-result').exists()).toBe(false);
  });
});
