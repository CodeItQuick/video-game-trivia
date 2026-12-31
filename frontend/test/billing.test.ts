import { describe, it, expect, afterEach, vi } from 'vitest';
import { checkoutUrl, isCheckoutReturn, portalUrl, withoutCheckout } from '../src/billing';
import { startQuiz } from '../src/start-quiz';
import { HOST } from './support/api';
import { mockFetchJson, mockFetchStatus } from './support/fetch-stubs';
import { signedOutToken } from './fixtures/auth.json';

/**
QUIZ-952 to QUIZ-954. The browser asks the server for a Stripe session and
goes to its URL. A locked branch says why it did not start.
*/
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('checkoutUrl', () => {
  it('asks the server for a Checkout with the token', async () => {
    mockFetchJson({ url: 'https://checkout.stripe.test/session' });

    await checkoutUrl(HOST, 'a-token', 'ai-assisted-developer');

    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).toHaveBeenCalledWith('http://localhost:3000/api/checkout?track=ai-assisted-developer', {
      method: 'POST',
      headers: { Authorization: 'Bearer a-token' },
    });
  });

  it('answers the URL of the Checkout', async () => {
    mockFetchJson({ url: 'https://checkout.stripe.test/session' });

    const url = await checkoutUrl(HOST, 'a-token', 'ai-assisted-developer');

    expect(url).toBe('https://checkout.stripe.test/session');
  });

  it('asks nothing without a session, because only an account can pay', async () => {
    mockFetchJson({ url: 'https://checkout.stripe.test/session' });

    await checkoutUrl(HOST, signedOutToken, 'ai-assisted-developer');

    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).not.toHaveBeenCalled();
  });
});

// QUIZ-1004. A retry cannot fix a 409, so the page must tell it apart.
describe('checkoutUrl for an account that already pays', () => {
  it('answers that the account already has a subscription', async () => {
    mockFetchStatus(409);

    const url = await checkoutUrl(HOST, 'a-token', 'ai-assisted-developer');

    expect(url).toBe('already-subscribed');
  });
});

describe('portalUrl', () => {
  it('answers null when the server has no subscription to manage', async () => {
    mockFetchStatus(404);

    const url = await portalUrl(HOST, 'a-token', 'ai-assisted-developer');

    expect(url).toBeNull();
  });
});

describe('startQuiz on a locked branch', () => {
  it('says that the branch needs a subscription', async () => {
    mockFetchStatus(402);

    const started = await startQuiz(HOST, 'prompting');

    expect(started.error).toBe('This subject needs a subscription. The first subject of each track is free.');
  });
});

describe('isCheckoutReturn', () => {
  it('is true on the address Stripe sends a payer back to', () => {
    const isReturn = isCheckoutReturn('?track=ai-assisted-developer&checkout=success');

    expect(isReturn).toBe(true);
  });

  it('is false after a cancelled Checkout', () => {
    const isReturn = isCheckoutReturn('?checkout=cancelled');

    expect(isReturn).toBe(false);
  });
});

describe('withoutCheckout', () => {
  it('removes the checkout parameter and keeps the track', () => {
    const address = withoutCheckout('http://localhost:3000/?track=ai-assisted-developer&checkout=success');

    expect(address).toBe('http://localhost:3000/?track=ai-assisted-developer');
  });
});
