/**
 * A connection string for a database that is never there. It resolves to
 * https://api.0.0.1/sql, which the driver rejects before it opens a socket, so
 * a Postgres store pointed at it falls back at no network wait.
 */
export const UNREACHABLE = 'postgresql://user:pass@127.0.0.1/neondb';
