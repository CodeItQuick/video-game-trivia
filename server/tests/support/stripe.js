import crypto from 'node:crypto';

/**
The webhook secret that the billing tests sign with. Not a real secret.
*/
export const WEBHOOK_SECRET = 'whsec_test_secret';

/**
A `Stripe-Signature` header as Stripe makes one: an HMAC of `<timestamp>.<body>`.
*/
export function signatureFor(body, timestamp, secret = WEBHOOK_SECRET) {
    const digest = crypto.createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex');
    return `t=${timestamp},v1=${digest}`;
}
