import { createRequire } from 'node:module';
import { UNREACHABLE } from './database.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const { PostgresPlayerTier } = require('../../src/player-tier');

/**
A Postgres tier store pointed at nothing, with its fallback logging silenced.
*/
export function tierWithoutADatabase() {
    const silent = { error: () => {} };
    const tier = new PostgresPlayerTier({ connectionString: UNREACHABLE, logger: silent });
    return tier;
}

/**
The tier store the app would make now, read from the same environment.
*/
export const tierStore = () => {
    const playerTier = require('../../src/player-tier');
    const store = playerTier.createPlayerTier();
    return store;
};
