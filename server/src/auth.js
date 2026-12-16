const { absent } = require('./absent.json');
/**
`jose` is ESM-only from version 6, and this file is CommonJS. `require` of an
ESM module works on Node 22.12 and later and throws `ERR_REQUIRE_ESM` before
that, which took down the whole serverless function on deploy while every
local test passed on Node 24.

A dynamic import is legal in CommonJS on every version, and the promise is
kept so the module is loaded once rather than per request.
*/
const jose = (() => {
    let josePromise;
    return () => (josePromise ??= import('jose'));
})();

/**
Who a request belongs to. QUIZ-135.

`/api/` and `/api/track` read `?player_id=` straight from the query string,
so any caller can name any id and read or extend that player's history.
Nothing identifying is stored against a GUID, which is why that has been
tolerable. An account changes it, so the hole closes in the same ticket that
opens the account.

The rules, in order:

- A verified Auth0 token means the player is its `sub`, and the query param
  is ignored. A caller cannot name someone else by asking.
- A token that does not verify is refused. Falling back to the query param
  would make a forged token *better* than no token at all.
- No token at all keeps the GUID exactly as it works today, because the
  anonymous path is the product for anyone who never logs in.
*/

/**
The tenant, or undefined when none is configured.
*/
function auth0Config(environment = process.env) {
    const rawDomain = environment.AUTH0_DOMAIN ?? '';
    const rawAudience = environment.AUTH0_AUDIENCE ?? '';
    const domain = rawDomain.trim();
    const audience = rawAudience.trim();
    return domain && audience ? { domain, audience } : undefined;
}

/**
Verifies a bearer token against the tenant's published keys.

The key set is fetched once and cached by `jose`, so a sitting does not cost
a round trip to Auth0 per request. The verifier is built lazily, because a
deployment with no tenant must not reach out to a domain that is not set.
*/
function createTokenVerifier({ env: environment = process.env, verify } = {}) {
    const config = auth0Config(environment);
    let keys;
    const isConfigured = Boolean(config) || Boolean(verify);

    return {
        /**
        True when tokens can be checked at all.
        */
        configured: isConfigured,

        /**
        The `sub` of a valid token, or undefined. Throws nothing: a caller must
        not have to tell a network failure from a forged signature, because
        the answer is the same either way.
        */
        async subjectOf(token) {
            if (!token) {return;}

            try {
                if (verify) {
                    const verified = await verify(token);
                    return verified.payload?.sub;
                }
                if (!config) {return;}

                const { createRemoteJWKSet, jwtVerify } = await jose();
                if (!keys) {
                    const jwksAddress = `https://${config.domain}/.well-known/jwks.json`;
                    const jwksUrl = new URL(jwksAddress);
                    keys = createRemoteJWKSet(jwksUrl);
                }
                const issuer = `https://${config.domain}/`;
                const claims = { issuer, audience: config.audience };
                const { payload } = await jwtVerify(token, keys, claims);
                return payload.sub;
            } catch {
                return;
            }
        },
    };
}

/**
The bearer token on a request, or null.
*/
function bearerToken(request) {
    const header = request.headers?.authorization ?? '';
    const [scheme, token] = header.split(' ', 2);
    const isBearer = scheme.toLowerCase() === 'bearer';
    if (!token || !isBearer) {
        return absent;
    }
    const trimmedToken = token.trim();
    return trimmedToken || absent;
}

/**
Resolves the player for a request.

Answers `{ playerId, refused }`. `refused` means a token was sent and did not
verify, which the route turns into a 401 rather than serving the anonymous
path: a caller holding a bad token has to be told, not quietly downgraded.
*/
async function resolvePlayer(request, verifier) {
    const token = bearerToken(request);

    // No token is the anonymous path. A token arriving at a server with no
    // tenant cannot be checked, and must not be believed. The request is
    // anonymous rather than refused, because the caller has done nothing
    // wrong: the deployment is unconfigured.
    if (!token || !verifier.configured) {
        return { playerId: request.query?.player_id || absent, refused: false };
    }

    const subject = await verifier.subjectOf(token);
    return subject ? { playerId: subject, refused: false } : { playerId: absent, refused: true };
}

/**
Deletes the Auth0 user behind a subject. QUIZ-138.

Needs a machine-to-machine application with `delete:users`, which is separate
configuration from the tenant the tokens are verified against. Without it,
this answers false rather than throwing: the local rows are still deleted,
and the caller reports honestly that the Auth0 user was not.

The token is fetched per call rather than cached. Deleting an account is rare
enough that one extra round trip costs nothing, and a cached management token
is a credential sitting in memory for no reason.
*/
async function deleteAuth0User(subject, { env: environment = process.env, fetchImpl = fetch } = {}) {
    const rawDomain = environment.AUTH0_DOMAIN ?? '';
    const rawClientId = environment.AUTH0_M2M_CLIENT_ID ?? '';
    const rawClientSecret = environment.AUTH0_M2M_CLIENT_SECRET ?? '';
    const domain = rawDomain.trim();
    const clientId = rawClientId.trim();
    const clientSecret = rawClientSecret.trim();
    const isMissingInput = !domain || !clientId || !clientSecret || !subject;
    if (isMissingInput) {return false;}

    try {
        const tokenUrl = `https://${domain}/oauth/token`;
        const managementAudience = `https://${domain}/api/v2/`;
        const credentials = {
            grant_type: 'client_credentials',
            client_id: clientId,
            client_secret: clientSecret,
            audience: managementAudience,
        };
        const credentialsBody = JSON.stringify(credentials);
        const tokenRequest = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: credentialsBody,
        };
        const tokenResponse = await fetchImpl(tokenUrl, tokenRequest);
        if (!tokenResponse.ok) {return false;}

        const { access_token: managementToken } = await tokenResponse.json();
        if (!managementToken) {return false;}

        const encodedSubject = encodeURIComponent(subject);
        const userUrl = `https://${domain}/api/v2/users/${encodedSubject}`;
        const authorization = `Bearer ${managementToken}`;
        const deleteRequest = { method: 'DELETE', headers: { Authorization: authorization } };
        const deleted = await fetchImpl(userUrl, deleteRequest);
        return deleted.ok;
    } catch {
        return false;
    }
}

module.exports = {
    createTokenVerifier,
    resolvePlayer,
    bearerToken,
    auth0Config,
    deleteAuth0User,
};
