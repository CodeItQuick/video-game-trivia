import { describe, it, expect, beforeAll } from 'vitest';
import { SignJWT, generateKeyPair, jwtVerify } from 'jose';
import { createTokenVerifier, resolvePlayer, bearerToken } from '../src/auth.js';

/**
 * QUIZ-135. `?player_id=` is whatever the caller typed, so any request can name
 * any player and read or extend their history. A verified token closes that; a
 * token that does not verify must be refused rather than quietly downgraded to
 * the query param, which would make a forged token better than no token.
 *
 * The tests sign against a locally generated key pair rather than reaching the
 * tenant, so they prove the rules without a network or a secret.
 */
const ISSUER = 'https://tenant.example.com/';
const AUDIENCE = 'https://quiz.example.com/api';

let keys;
let otherKeys;

beforeAll(async () => {
    keys = await generateKeyPair('RS256');
    otherKeys = await generateKeyPair('RS256');
});

const token = async ({
    subject = 'auth0|abc123',
    key = null,
    audience = AUDIENCE,
    issuer = ISSUER,
    expiresIn = '5m',
} = {}) =>
    new SignJWT({})
        .setProtectedHeader({ alg: 'RS256' })
        .setSubject(subject)
        .setIssuer(issuer)
        .setAudience(audience)
        .setIssuedAt()
        .setExpirationTime(expiresIn)
        .sign(key ?? keys.privateKey);

/** A verifier that checks against the local key pair instead of a tenant. */
const localVerifier = () =>
    createTokenVerifier({
        verify: candidate =>
            jwtVerify(candidate, keys.publicKey, { issuer: ISSUER, audience: AUDIENCE }),
    });

const request = (headers = {}, query = {}) => ({ headers, query });
const withToken = (value, query = {}) => request({ authorization: `Bearer ${value}` }, query);

describe('reading the bearer token off a request', () => {
    it('finds the token', () => {
        expect(bearerToken(withToken('abc'))).toBe('abc');
    });

    it('accepts the scheme in any case, because clients differ', () => {
        expect(bearerToken(request({ authorization: 'bearer abc' }))).toBe('abc');
    });

    it('finds nothing when there is no header', () => {
        expect(bearerToken(request())).toBeNull();
    });

    it('ignores a scheme that is not bearer', () => {
        expect(bearerToken(request({ authorization: 'Basic abc' }))).toBeNull();
    });

    it('ignores a header with no token after the scheme', () => {
        expect(bearerToken(request({ authorization: 'Bearer' }))).toBeNull();
    });
});

describe('a request carrying a valid token', () => {
    it('is the token subject', async () => {
        const identity = await resolvePlayer(withToken(await token()), localVerifier());

        expect(identity.playerId).toBe('auth0|abc123');
    });

    it('ignores the query param, so nobody can name someone else', async () => {
        const identity = await resolvePlayer(
            withToken(await token(), { player_id: 'somebody-elses-guid' }),
            localVerifier(),
        );

        expect(identity.playerId).toBe('auth0|abc123');
    });

    it('is not refused', async () => {
        const identity = await resolvePlayer(withToken(await token()), localVerifier());

        expect(identity.refused).toBe(false);
    });
});

describe('a request carrying a token that does not verify', () => {
    it('is refused when the signature is forged', async () => {
        const forged = await token({ key: otherKeys.privateKey });

        const identity = await resolvePlayer(withToken(forged), localVerifier());

        expect(identity.refused).toBe(true);
    });

    it('is refused when the token has expired', async () => {
        const expired = await token({ expiresIn: '-1m' });

        const identity = await resolvePlayer(withToken(expired), localVerifier());

        expect(identity.refused).toBe(true);
    });

    it('is refused when the token was minted for another API', async () => {
        const wrongAudience = await token({ audience: 'https://someone-else/api' });

        const identity = await resolvePlayer(withToken(wrongAudience), localVerifier());

        expect(identity.refused).toBe(true);
    });

    it('is refused when the token came from another tenant', async () => {
        const wrongIssuer = await token({ issuer: 'https://attacker.example.com/' });

        const identity = await resolvePlayer(withToken(wrongIssuer), localVerifier());

        expect(identity.refused).toBe(true);
    });

    it('is refused when the token is not a token at all', async () => {
        const identity = await resolvePlayer(withToken('not-a-jwt'), localVerifier());

        expect(identity.refused).toBe(true);
    });

    it('names no player, so a refused request cannot fall through', async () => {
        const forged = await token({ key: otherKeys.privateKey });

        const identity = await resolvePlayer(
            withToken(forged, { player_id: 'a-guid' }),
            localVerifier(),
        );

        expect(identity.playerId).toBeNull();
    });
});

describe('a request carrying no token', () => {
    it('keeps the GUID, because the anonymous path is unchanged', async () => {
        const identity = await resolvePlayer(request({}, { player_id: 'a-guid' }), localVerifier());

        expect(identity.playerId).toBe('a-guid');
    });

    it('is a stranger when it sends no GUID either', async () => {
        const identity = await resolvePlayer(request(), localVerifier());

        expect(identity.playerId).toBeNull();
    });

    it('is never refused', async () => {
        const identity = await resolvePlayer(request(), localVerifier());

        expect(identity.refused).toBe(false);
    });
});

describe('a server with no tenant configured', () => {
    const unconfigured = () => createTokenVerifier({ env: {} });

    it('cannot check tokens', () => {
        expect(unconfigured().configured).toBe(false);
    });

    it('ignores a token rather than refusing it, because the fault is local', async () => {
        const identity = await resolvePlayer(
            withToken(await token(), { player_id: 'a-guid' }),
            unconfigured(),
        );

        expect(identity).toEqual({ playerId: 'a-guid', refused: false });
    });

    it('is configured once a domain and an audience are set', () => {
        const verifier = createTokenVerifier({
            env: { AUTH0_DOMAIN: 'tenant.example.com', AUTH0_AUDIENCE: AUDIENCE },
        });

        expect(verifier.configured).toBe(true);
    });

    it('is not configured on a domain alone, which mints unverifiable tokens', () => {
        const verifier = createTokenVerifier({ env: { AUTH0_DOMAIN: 'tenant.example.com' } });

        expect(verifier.configured).toBe(false);
    });
});

// ---------------------------------------------------------------------------
// The routes that read a player id
// ---------------------------------------------------------------------------

describe('the routes that read a player id', () => {
    it('refuses a bad token on /api/ rather than serving the anonymous path', async () => {
        const { readyApp } = await import('./support/app.js');
        process.env.AUTH0_DOMAIN = 'tenant.example.com';
        process.env.AUTH0_AUDIENCE = AUDIENCE;
        const { fastify } = await readyApp();

        const response = await fastify.inject({
            method: 'GET',
            url: '/api/?questioner_type=security&player_id=a-guid',
            headers: { authorization: 'Bearer not-a-jwt' },
        });

        delete process.env.AUTH0_DOMAIN;
        delete process.env.AUTH0_AUDIENCE;
        expect(response.statusCode).toBe(401);
    });

    it('refuses a bad token on /api/track as well', async () => {
        const { readyApp } = await import('./support/app.js');
        process.env.AUTH0_DOMAIN = 'tenant.example.com';
        process.env.AUTH0_AUDIENCE = AUDIENCE;
        const { fastify } = await readyApp();

        const response = await fastify.inject({
            method: 'GET',
            url: '/api/track?track=backend-developer&player_id=a-guid',
            headers: { authorization: 'Bearer not-a-jwt' },
        });

        delete process.env.AUTH0_DOMAIN;
        delete process.env.AUTH0_AUDIENCE;
        expect(response.statusCode).toBe(401);
    });

    it('serves a request with no token exactly as before', async () => {
        const { readyApp } = await import('./support/app.js');
        const { fastify } = await readyApp();

        const response = await fastify.inject({
            method: 'GET',
            url: '/api/?questioner_type=security&player_id=a-guid',
        });

        expect(JSON.parse(response.body).gameInstanceMade).toBe(true);
    });
});
