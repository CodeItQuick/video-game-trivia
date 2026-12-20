import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import GameOver from '../../src/components/RoleTestGameOver.vue';
import { forwardDeploymentEngineerQuizDefinition } from '../../src/quizzes/forward-deployment-engineer/forward-deployment-engineer-quiz.definition';
import { setAuth0Hook } from '../../src/auth';
import { fakeAuth, LOGGED_OUT, loggedOutAuth } from '../support/auth';
import { noAuth0Hook } from '../fixtures/auth.json';

/**
QUIZ-137. The end of the role test is the only moment the visitor has
something to lose, so it is where the account is asked for. The score comes
first and the prompt second, and declining costs one click.
*/
const mountGameOver = () => mount(GameOver, { props: { finalMmr: 2600, roleName: 'Backend Developer' } });


afterEach(() => {
  setAuth0Hook(noAuth0Hook);
});

describe('the role test result', () => {
  // QUIZ-1009. Each role test binds its own role name to the shared screen.
  it('ranks a Forward Deployment Engineer sitting in its own role', () => {
    const wrapper = mount(forwardDeploymentEngineerQuizDefinition.gameOverComponent, { props: { finalMmr: 3200 } });
    const rank = wrapper.find('.text-2xl').text();
    expect(rank).toBe('Senior Forward Deployment Engineer');
  });

  it('names the rating for the whole role', () => {
    const wrapper = mountGameOver();
    const text = wrapper.text();
    expect(text).toContain('Backend Developer');
  });

  it('shows the score whether or not an account is possible', () => {
    const wrapper = mountGameOver();
    const text = wrapper.text();
    expect(text).toContain('2600');
  });
});

describe('offering the account at the end of the role test', () => {
  it('asks a logged-out visitor to keep the result', () => {
    setAuth0Hook(loggedOutAuth);

    const wrapper = mountGameOver();
    const keepResult = wrapper.find('#keep-result');
    const offered = keepResult.exists();
    expect(offered).toBe(true);
  });

  it('says what an account is for, not just that it exists', () => {
    setAuth0Hook(loggedOutAuth);

    const wrapper = mountGameOver();
    const text = wrapper.text();
    expect(text).toContain('carries your rating to any browser');
  });

  it('sends the visitor to Auth0 when they accept', async () => {
    const auth = fakeAuth(LOGGED_OUT);
    setAuth0Hook(() => auth);

    const wrapper = mountGameOver();
    const keepResult = wrapper.find('#keep-result');
    await keepResult.trigger('click');

    expect(auth.loginWithRedirect).toHaveBeenCalledOnce();
  });

  it('takes no for an answer in one click', async () => {
    setAuth0Hook(loggedOutAuth);
    const wrapper = mountGameOver();

    const decline = wrapper.find('#decline-account');
    await decline.trigger('click');

    const keepResult = wrapper.find('#keep-result');
    const offered = keepResult.exists();
    expect(offered).toBe(false);
  });

  it('still shows the score after the prompt is declined', async () => {
    setAuth0Hook(loggedOutAuth);
    const wrapper = mountGameOver();

    const decline = wrapper.find('#decline-account');
    await decline.trigger('click');

    const text = wrapper.text();
    expect(text).toContain('2600');
  });

  it('never asks a player who is already logged in', () => {
    setAuth0Hook(() => fakeAuth());

    const wrapper = mountGameOver();
    const keepResult = wrapper.find('#keep-result');
    const offered = keepResult.exists();
    expect(offered).toBe(false);
  });

  it('never asks when there is no tenant to log in to', () => {
    const wrapper = mountGameOver();
    const keepResult = wrapper.find('#keep-result');
    const offered = keepResult.exists();
    expect(offered).toBe(false);
  });
});
