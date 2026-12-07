import { createRequire } from 'node:module';
import { UNREACHABLE } from './database.js';

const require = createRequire(import.meta.url);
const { PostgresPlayerTier } = require('../../src/player-tier');

/**
A Postgres tier store pointed at nothing, with its fallback logging silenced.
*/
export function tierWithoutADatabase() {
    const silent = { error: () => {} };
    return new PostgresPlayerTier({ connectionString: UNREACHABLE, logger: silent });
}

/**
The tier store the app would make now, read from the same environment.
*/
export const tierStore = () => require('../../src/player-tier').createPlayerTier();
