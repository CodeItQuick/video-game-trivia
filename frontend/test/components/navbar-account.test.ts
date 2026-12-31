import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import Navbar from '../../src/components/TheNavbar.vue';
import { setAuth0Hook } from '../../src/auth';
import { fakeAuth, LOGGED_OUT, loggedOutAuth } from '../support/auth';
import { noAuth0Hook } from '../fixtures/auth.json';

/**
QUIZ-134. The one control that is on every screen.
*/
const ITEMS = [{ id: 'developer-quiz', label: 'Developer Quizzes' }];

const mountNavbar = () => mount(Navbar, { props: { items: ITEMS, activeItem: 'developer-quiz' } });


afterEach(() => {
  setAuth0Hook(noAuth0Hook);
});

describe('Navbar – with no tenant configured', () => {
  it('offers no log in control, because there is nothing to log in to', () => {
    const wrapper = mountNavbar();
    const logIn = wrapper.find('#log-in');
    const logInShown = logIn.exists();

    expect(logInShown).toBe(false);
  });

  it('still renders the navigation it always did', () => {
    const wrapper = mountNavbar();
    const text = wrapper.text();

    expect(text).toContain('Developer Quizzes');
  });
});

// QUIZ-1393. The track button of ITEMS has the same name, so these find the link by its address.
describe('Navbar – the site name', () => {
  it('links the site name to the start, once', () => {
    const wrapper = mountNavbar();

    const siteLinks = wrapper.findAll('a[href="/"]');
    const [siteLink] = siteLinks;
    const siteName = siteLink.text();

    expect(siteLinks).toHaveLength(1);
    expect(siteName).toBe('Developer Quizzes');
  });

  it('never marks the site name as the open page', () => {
    const wrapper = mountNavbar();

    const siteLink = wrapper.get('a[href="/"]');
    const current = siteLink.attributes('aria-current');

    expect(current).toBeUndefined();
  });
});

describe('Navbar – logged out', () => {
  it('offers a log in control', () => {
    setAuth0Hook(loggedOutAuth);

    const wrapper = mountNavbar();
    const logIn = wrapper.find('#log-in');
    const logInLabel = logIn.text();

    expect(logInLabel).toBe('Log in');
  });

  it('sends the player to Auth0 when it is clicked', async () => {
    const auth = fakeAuth(LOGGED_OUT);
    setAuth0Hook(() => auth);

    const wrapper = mountNavbar();
    const logIn = wrapper.find('#log-in');
    await logIn.trigger('click');

    expect(auth.loginWithRedirect).toHaveBeenCalledOnce();
  });

  it('shows no account name', () => {
    setAuth0Hook(loggedOutAuth);

    const wrapper = mountNavbar();
    const accountName = wrapper.find('[data-testid="account-name"]');
    const accountNameShown = accountName.exists();

    expect(accountNameShown).toBe(false);
  });
});

describe('Navbar – logged in', () => {
  it('shows the account name', () => {
    setAuth0Hook(() => fakeAuth());

    const wrapper = mountNavbar();
    const accountName = wrapper.find('[data-testid="account-name"]');
    const accountNameText = accountName.text();

    expect(accountNameText).toBe('Alice');
  });

  it('offers a log out control instead of a log in one', () => {
    setAuth0Hook(() => fakeAuth());
    const wrapper = mountNavbar();
    const logOut = wrapper.find('#log-out');
    const logIn = wrapper.find('#log-in');

    const logOutShown = logOut.exists();
    const logInShown = logIn.exists();

    expect(logOutShown).toBe(true);
    expect(logInShown).toBe(false);
  });

  it('returns the player to the site when they log out', async () => {
    const auth = fakeAuth();
    setAuth0Hook(() => auth);

    const wrapper = mountNavbar();
    const logOut = wrapper.find('#log-out');
    await logOut.trigger('click');

    expect(auth.logout).toHaveBeenCalledWith({
      logoutParams: { returnTo: globalThis.location.origin },
    });
  });
});
