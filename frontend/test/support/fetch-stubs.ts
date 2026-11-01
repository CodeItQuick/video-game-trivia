import { vi } from 'vitest';

/**
 * The three answers a component can get from `fetch`, as global stubs. Each one
 * answers every call the test makes, so a spec that needs a different response
 * per call builds its own sequence.
 *
 * Call `vi.unstubAllGlobals()` in `afterEach`, which every spec here does.
 */
export const mockFetchJson = (payload: Record<string, unknown>) => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(payload) }),
  );
};

/** A request that never lands, which is what a component sees when the server is down. */
export const mockFetchRejected = (message = 'network down') => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error(message)));
};

/**
 * Answers each call with the next response, then repeats the last one. Call
 * `held` (counted from 0) stays open until the returned release runs, which is
 * what a component sees while a request is in flight.
 */
export const mockFetchHolding = (responses: Record<string, unknown>[], held: number) => {
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => { release = resolve; });
  let call = 0;
  vi.stubGlobal('fetch', vi.fn().mockImplementation(async () => {
    const body = responses[Math.min(call, responses.length - 1)];
    if (call === held) await gate;
    call++;
    return { ok: true, json: () => Promise.resolve(body) };
  }));
  return () => release();
};

/** A response the server refused, with no body to read. */
export const mockFetchStatus = (status: number) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status }));
};
