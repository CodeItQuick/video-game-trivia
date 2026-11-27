import { createRequire } from 'node:module';
import { UNREACHABLE } from './database.js';

const require = createRequire(import.meta.url);
const { PostgresPlayerTier } = require('../../src/player-tier');

/**
A Postgres tier store pointed at nothing, with its fallback logging silenced.
*/
export function tierWithoutADatabase() {
    return new PostgresPlayerTier({ connectionString: UNREACHABLE, logger: { error: () => {} } });
}
