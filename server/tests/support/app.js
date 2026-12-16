import { createRequire } from 'node:module';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);

const isAppOrDomainModule = key => key.includes('app.js') || key.includes('domain/dist');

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
    const cachedModules = Object.keys(require.cache);
    for (const key of cachedModules) {
        if (isAppOrDomainModule(key)) {
            delete require.cache[key];
        }
    }
    const appModule = require('../../src/app.js');
    return appModule;
}

/**
The app alone, for a test that needs no store.
*/
export function buildApp() {
    const { fastify } = buildHandler();
    return fastify;
}

/**
The app, ready to inject into.
*/
export async function readyApp() {
    const handler = buildHandler();
    await handler.fastify.ready();
    return handler;
}
