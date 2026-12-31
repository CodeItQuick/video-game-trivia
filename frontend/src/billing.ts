import absentValues from './absent.json';

const { absent } = absentValues;

/**
Stripe Checkout and the Customer Portal. QUIZ-952 to QUIZ-954.

Stripe hosts both pages, so the browser only asks the server for a session
and goes to its URL. The server answers 401 without an account, so a caller
asks the player to log in first.
*/

/**
What a sitting or a lesson says when the server answers 402.
*/
export const SUBSCRIPTION_REQUIRED =
  'This subject needs a subscription. The first subject of each track is free.';

/**
What the track page says the subscription costs. QUIZ-951 set 9 CAD a month.
The Stripe price decides the charge, so a new price in the dashboard needs
this line changed too.
*/
export const SUBSCRIPTION_OFFER = 'The first subject is free. Every other subject is 9 CAD a month.';

/**
What the track page says when Stripe sends the player back after a payment.
The webhook can arrive a moment after the player, so the branches can still
show as locked.
*/
export const CHECKOUT_RETURNED =
  'Payment received. If a subject still shows as locked, reload the page in a moment.';

/**
QUIZ-970. What the track page says to a player whose last payment failed.
Stripe retries the card, and the paid branches open again when one pays.
*/
export const PAYMENT_DUE = 'Your last payment failed. Update your card to open the paid subjects again.';

/**
QUIZ-963. Auth0 refused to start a login, for example with a configuration error.
*/
export const LOGIN_NOT_STARTED = 'The login page did not open. Try again.';

/**
What the track page says when the page shows a login but Auth0 gives no
token for it. The page then starts a new login.
*/
export const LOGIN_EXPIRED = 'Your login expired. Log in again to continue.';

/**
QUIZ-1004. What a Stripe session answers when the account already has a
subscription, and what the track page then says. A retry cannot fix it.
*/
export const ALREADY_SUBSCRIBED = 'already-subscribed';
export const ALREADY_SUBSCRIBED_MESSAGE = 'You already have a subscription. Reload the page to manage it.';

/**
True when the address is the one Stripe sends the player back to after a payment.
*/
export const isCheckoutReturn = (search: string): boolean => new URLSearchParams(search).get('checkout') === 'success';

/**
QUIZ-964. The address without its `checkout` parameter, so a reload or the
next sitting does not show the payment notice again.
*/
export const withoutCheckout = (href: string): string => {
  const address = new URL(href);
  address.searchParams.delete('checkout');
  return address.href;
};

/**
Whether billing is on, whether this account is subscribed, and whether its
last payment failed (QUIZ-970).
*/
export type BillingStatus = { enabled: boolean; subscribed: boolean; paymentDue?: boolean };

/**
The URL of a Stripe session from `path`, ALREADY_SUBSCRIBED on a 409, or null
when the server refused.
*/
async function stripeSessionUrl(hostAddress: string, path: string, token: string | null): Promise<string | null> {
  if (!token) {return absent;}
  try {
    const sessionUrl = `${hostAddress}${path}`;
    const sessionRequest = { method: 'POST', headers: { Authorization: `Bearer ${token}` } };
    const response = await fetch(sessionUrl, sessionRequest);
    if (response.status === 409) {return ALREADY_SUBSCRIBED;}
    if (!response.ok) {return absent;}
    const { url } = await response.json();
    return url ?? absent;
  } catch {
    return absent;
  }
}

/**
A Checkout URL for the monthly subscription, or null. Stripe sends the player
back to `trackId` (QUIZ-964).
*/
export const checkoutUrl = (hostAddress: string, token: string | null, trackId: string): Promise<string | null> =>
  stripeSessionUrl(hostAddress, `/api/checkout?track=${encodeURIComponent(trackId)}`, token);

/**
A Customer Portal URL, where a player cancels or changes the card, or null.
*/
export const portalUrl = (hostAddress: string, token: string | null, trackId: string): Promise<string | null> =>
  stripeSessionUrl(hostAddress, `/api/billing-portal?track=${encodeURIComponent(trackId)}`, token);
