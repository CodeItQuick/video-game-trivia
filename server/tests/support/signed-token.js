import { SignJWT, exportJWK, generateKeyPair } from 'jose';
import { vi } from 'vitest';

/**
A tenant that the server trusts, for tests that need a verified account.
The key is local, and a stubbed fetch serves its key set as the tenant's.
Call `trustLocalTenant` in a test, and `vi.unstubAllEnvs` and
`vi.unstubAllGlobals` in an after-hook.
*/
const DOMAIN = 'tenant.test';
const AUDIENCE = 'https://api.test';
const KEY_ID = 'local-signing-key';

const keys = await generateKeyPair('RS256');
const jwk = await exportJWK(keys.publicKey);
const publicJwk = { ...jwk, kid: KEY_ID, alg: 'RS256', use: 'sig' };

export function trustLocalTenant() {
    vi.stubEnv('AUTH0_DOMAIN', DOMAIN);
    vi.stubEnv('AUTH0_AUDIENCE', AUDIENCE);
    vi.stubGlobal('fetch', async url => {
        const address = String(url);
        if (address === `https://${DOMAIN}/.well-known/jwks.json`) {return Response.json({ keys: [publicJwk] });}
        throw new Error(`no network in tests: ${address}`);
    });
}

export function signedTokenFor(subject) {
    const token = new SignJWT({});
    token.setProtectedHeader({ alg: 'RS256', kid: KEY_ID });
    token.setSubject(subject);
    token.setIssuer(`https://${DOMAIN}/`);
    token.setAudience(AUDIENCE);
    token.setIssuedAt();
    token.setExpirationTime('5m');
    return token.sign(keys.privateKey);
}
