import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

/**
A Fastify instance that has never seen another test's state. app.js holds the
session store and the results store in module scope, so a fresh instance
needs the module registry cleared rather than a new object.

Clearing it also stands for a second serverless instance, which is what
session-continuity.test.js needs: the two apps disagree about the in-memory
session store while agreeing about the snapshots, the way two processes and
one database do in production.
*/
export function buildHandler() {
    for (const key of Object.keys(require.cache)) {
        if (key.includes('app.js') || key.includes('domain/dist')) {
            delete require.cache[key];
        }
    }
    return require('../../src/app.js');
}

/**
The app alone, for a test that needs no store.
*/
export function buildApp() {
    return buildHandler().fastify;
}

/**
The app, ready to inject into.
*/
export async function readyApp() {
    const handler = buildHandler();
    await handler.fastify.ready();
    return handler;
}
