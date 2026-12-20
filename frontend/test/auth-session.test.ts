import { describe, it, expect, afterEach, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';
import { useAuthSession, type AuthSession } from '../src/auth-session';
import { setAuth0Hook } from '../src/auth';
import { fakeAuth } from './support/auth';
import { mockFetchJson } from './support/fetch-stubs';
import { noAuth0Hook } from './fixtures/auth.json';
import { noHistoryState } from './fixtures/browser.json';

/**
QUIZ-134. A checkout with no tenant must run the site, so every function here
is safe to call with nothing configured and answers "no account" rather than
throwing.
*/

const renderNothing = () => h('div');

/**
The composable reads the plugin off the active instance, so it needs one.
*/
const sessionFrom = (): AuthSession => {
  let captured!: AuthSession;
  const probe = defineComponent({
    setup() {
      captured = useAuthSession();
      return renderNothing;
    },
  });
  mount(probe);
  return captured;
};

const emailOnlyAuth = () => fakeAuth({ user: { value: { email: 'alice@example.com' } } });

afterEach(() => {
  setAuth0Hook(noAuth0Hook);
  vi.unstubAllGlobals();
  globalThis.history.replaceState(noHistoryState, '', '/');
});

describe('useAuthSession — with no tenant configured', () => {
  it('reports that no account is available', () => {
    const session = sessionFrom();
    expect(session.available).toBe(false);
  });

  it('reports nobody logged in', () => {
    const session = sessionFrom();
    expect(session.isAuthenticated.value).toBe(false);
  });

  it('has no name to show', () => {
    const session = sessionFrom();
    expect(session.name.value).toBeNull();
  });

  it('answers no token, so a request falls back to the anonymous path', async () => {
    const session = sessionFrom();
    const token = await session.token();
    expect(token).toBeNull();
  });

  // QUIZ-974. The caller catches the rejection and says the login did not open.
  it('rejects a login, because none can start', async () => {
    const session = sessionFrom();

    const loggingIn = session.logIn();

    await expect(loggingIn).rejects.toThrow('No Auth0 tenant is configured');
  });
});

describe('useAuthSession — with a tenant and a session', () => {
  // QUIZ-1005. Auth0 comes back to the bare origin, so the address rides along.
  it('logs in with the current address as the place to come back to', async () => {
    const auth = fakeAuth();
    setAuth0Hook(() => auth);
    globalThis.history.replaceState(noHistoryState, '', '/?lesson=tool-selection&step=3');
    const session = sessionFrom();

    await session.logIn();

    expect(auth.loginWithRedirect).toHaveBeenCalledWith({ appState: { target: '/?lesson=tool-selection&step=3' } });
  });

  it('reports that an account is available', () => {
    setAuth0Hook(() => fakeAuth());
    const session = sessionFrom();
    expect(session.available).toBe(true);
  });

  it('reports the logged-in player', () => {
    setAuth0Hook(() => fakeAuth());
    const session = sessionFrom();
    expect(session.isAuthenticated.value).toBe(true);
  });

  it('prefers the name Auth0 holds', () => {
    setAuth0Hook(() => fakeAuth());
    const session = sessionFrom();
    expect(session.name.value).toBe('Alice');
  });

  it('falls back to the email when there is no name', () => {
    setAuth0Hook(emailOnlyAuth);
    const session = sessionFrom();
    expect(session.name.value).toBe('alice@example.com');
  });

  it('answers the access token', async () => {
    setAuth0Hook(() => fakeAuth());
    const session = sessionFrom();
    const token = await session.token();
    expect(token).toBe('a-token');
  });

  it('answers no token when the session cannot be refreshed', async () => {
    const refreshError = new Error('login required');
    const refreshMock = vi.fn();
    const refreshThatFails = refreshMock.mockRejectedValue(refreshError);
    const expiredAuth = () => fakeAuth({ getAccessTokenSilently: refreshThatFails });
    setAuth0Hook(expiredAuth);
    const session = sessionFrom();
    const token = await session.token();
    expect(token).toBeNull();
  });

  it('reports nobody logged in when the plugin throws', () => {
    setAuth0Hook(() => {
      throw new Error('plugin not installed');
    });
    const session = sessionFrom();
    expect(session.available).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Sending the token with a request — QUIZ-135
// ---------------------------------------------------------------------------

describe('startQuiz — carrying the account to the server', () => {
  it('sends no Authorization header when nobody is logged in', async () => {
    const { startQuiz } = await import('../src/start-quiz');
    mockFetchJson({ gameInstanceMade: true, sessionId: 's-1' });

    await startQuiz('https://host', 'security');

    const fetchMock = vi.mocked(fetch);
    const anApiUrl = expect.stringContaining('/api/');
    expect(fetchMock).toHaveBeenCalledWith(anApiUrl);
  });

  it('sends the bearer token when there is a session', async () => {
    const { startQuiz } = await import('../src/start-quiz');
    mockFetchJson({ gameInstanceMade: true, sessionId: 's-1' });

    await startQuiz('https://host', 'security', [], 'a-token');

    const fetchMock = vi.mocked(fetch);
    const anApiUrl = expect.stringContaining('/api/');
    expect(fetchMock).toHaveBeenCalledWith(
      anApiUrl,
      { headers: { Authorization: 'Bearer a-token' } },
    );
  });
});
