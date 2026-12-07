import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import Navbar from '../../src/components/Navbar.vue';
import { setAuth0Hook } from '../../src/auth';
import { fakeAuth, LOGGED_OUT } from '../support/auth';
import { noAuth0Hook } from '../fixtures/auth.json';

/**
QUIZ-134. The one control that is on every screen.
*/
const ITEMS = [{ id: 'developer-quiz', label: 'Developer Quizzes' }];

const mountNavbar = () => mount(Navbar, { props: { items: ITEMS, activeItem: 'developer-quiz' } });


afterEach(() => setAuth0Hook(noAuth0Hook));

describe('Navbar – with no tenant configured', () => {
  it('offers no log in control, because there is nothing to log in to', () => {
    const logIn = mountNavbar().find('#log-in');

    expect(logIn.exists()).toBe(false);
  });

  it('still renders the navigation it always did', () => {
    const text = mountNavbar().text();

    expect(text).toContain('Developer Quizzes');
  });
});

describe('Navbar – logged out', () => {
  it('offers a log in control', () => {
    setAuth0Hook(() => fakeAuth(LOGGED_OUT));

    const logIn = mountNavbar().find('#log-in');

    expect(logIn.text()).toBe('Log in');
  });

  it('sends the player to Auth0 when it is clicked', async () => {
    const auth = fakeAuth(LOGGED_OUT);
    setAuth0Hook(() => auth);

    await mountNavbar().find('#log-in').trigger('click');

    expect(auth.loginWithRedirect).toHaveBeenCalledOnce();
  });

  it('shows no account name', () => {
    setAuth0Hook(() => fakeAuth(LOGGED_OUT));

    const accountName = mountNavbar().find('[data-testid="account-name"]');

    expect(accountName.exists()).toBe(false);
  });
});

describe('Navbar – logged in', () => {
  it('shows the account name', () => {
    setAuth0Hook(() => fakeAuth());

    const accountName = mountNavbar().find('[data-testid="account-name"]');

    expect(accountName.text()).toBe('Alice');
  });

  it('offers a log out control instead of a log in one', () => {
    setAuth0Hook(() => fakeAuth());
    const wrapper = mountNavbar();
    const logOut = wrapper.find('#log-out');
    const logIn = wrapper.find('#log-in');

    expect(logOut.exists()).toBe(true);
    expect(logIn.exists()).toBe(false);
  });

  it('returns the player to the site when they log out', async () => {
    const auth = fakeAuth();
    setAuth0Hook(() => auth);

    await mountNavbar().find('#log-out').trigger('click');

    expect(auth.logout).toHaveBeenCalledWith({
      logoutParams: { returnTo: globalThis.location.origin },
    });
  });
});
