// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadConfigFromFile } from 'vite';

const loadConfig = (command: 'build' | 'serve') =>
  loadConfigFromFile({ command, mode: 'production' }, 'vite.config.ts', undefined, 'silent');

/**
A stub wins over a `.env.local` on this computer, also when it is empty.
*/
const stubAuth0 = (domain: string, clientId: string, audience: string) => {
  vi.stubEnv('VITE_AUTH0_DOMAIN', domain);
  vi.stubEnv('VITE_AUTH0_CLIENT_ID', clientId);
  vi.stubEnv('VITE_AUTH0_AUDIENCE', audience);
};

describe('the Auth0 settings of a build (QUIZ-940)', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ['every setting', '', '', '', 'Set VITE_AUTH0_DOMAIN, VITE_AUTH0_CLIENT_ID, VITE_AUTH0_AUDIENCE in frontend/.env.local.'],
    ['the domain', ' ', 'client', 'audience', 'Set VITE_AUTH0_DOMAIN in frontend/.env.local.'],
    ['the client id', 'tenant.test', '', 'audience', 'Set VITE_AUTH0_CLIENT_ID in frontend/.env.local.'],
    ['the audience', 'tenant.test', 'client', '', 'Set VITE_AUTH0_AUDIENCE in frontend/.env.local.'],
  ])('fails a build without %s', async (_missing, domain, clientId, audience, message) => {
    stubAuth0(domain, clientId, audience);

    await expect(loadConfig('build')).rejects.toThrow(message);
  });

  it('builds into server/public with all three', async () => {
    stubAuth0('tenant.test', 'client', 'audience');

    const loaded = await loadConfig('build');

    expect(loaded?.config.build?.outDir).toBe('../server/public');
  });

  it('starts the dev server with none', async () => {
    stubAuth0('', '', '');

    const loaded = await loadConfig('serve');

    expect(loaded?.config.build?.outDir).toBe('../server/public');
  });
});
