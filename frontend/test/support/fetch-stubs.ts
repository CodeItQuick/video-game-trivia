import { vi } from 'vitest';

const okResponse = (body: Record<string, unknown> | undefined) => {
  const json = () => Promise.resolve(body);
  return { ok: true, json };
};

/**
The three answers a component can get from `fetch`, as global stubs. Each one
answers every call the test makes. For a different response per call, use
`mockFetchSequence` or `mockFetchByPath`.

Call `vi.unstubAllGlobals()` in `afterEach`, which every spec here does.
*/
export const mockFetchJson = (payload: Record<string, unknown>) => {
  const response = okResponse(payload);
  const fetchStub = vi.fn();
  fetchStub.mockResolvedValue(response);
  vi.stubGlobal('fetch', fetchStub);
};

/**
A request that never lands, which is what a component sees when the server is down.
*/
export const mockFetchRejected = (message = 'network down') => {
  const failure = new Error(message);
  const fetchStub = vi.fn();
  fetchStub.mockRejectedValue(failure);
  vi.stubGlobal('fetch', fetchStub);
};

/**
Answers each call with the next response, then repeats the last one. Call
`held` (counted from 0) stays open until the returned release runs, which is
what a component sees while a request is in flight.
*/
export const mockFetchHolding = (responses: Record<string, unknown>[], held: number) => {
  const { promise: gate, resolve: release } = Promise.withResolvers<void>();
  let call = 0;
  const lastIndex = responses.length - 1;
  const fetchStub = vi.fn();
  fetchStub.mockImplementation(async () => {
    const index = Math.min(call, lastIndex);
    const body = responses[index];
    if (call === held) {await gate;}
    call++;
    const response = okResponse(body);
    return response;
  });
  vi.stubGlobal('fetch', fetchStub);
  return () => release();
};

/**
A response the server refused, with no body to read.
*/
export const mockFetchStatus = (status: number) => {
  const fetchStub = vi.fn();
  fetchStub.mockResolvedValue({ ok: false, status });
  vi.stubGlobal('fetch', fetchStub);
};

/**
Answers `body` to every URL except the one that contains `failingPath`,
which is rejected like a server that is down.
*/
export const mockFetchRejectingPath = (failingPath: string, body: Record<string, unknown>) => {
  const answer = (url: string) => {
    const isFailingPath = url.includes(failingPath);
    if (isFailingPath) {
      const failure = new Error('network down');
      const refusal = Promise.reject(failure);
      return refusal;
    }
    const response = okResponse(body);
    const answered = Promise.resolve(response);
    return answered;
  };
  const fetchStub = vi.fn(answer);
  vi.stubGlobal('fetch', fetchStub);
};

/**
Answers each call with the next response, then repeats the last one.
*/
export const mockFetchSequence = (...responses: Record<string, unknown>[]) => {
  let call = 0;
  const lastIndex = responses.length - 1;
  const fetchStub = vi.fn();
  fetchStub.mockImplementation(() => {
    const index = Math.min(call, lastIndex);
    const body = responses[index];
    call++;
    const response = okResponse(body);
    const answered = Promise.resolve(response);
    return answered;
  });
  vi.stubGlobal('fetch', fetchStub);
};

/**
Answers each call with the body whose path the URL contains, and with
`otherwise` when no path matches. For a component that calls several
endpoints and needs a different body from each.
*/
export const mockFetchByPath = (
  bodies: Record<string, Record<string, unknown>>,
  otherwise: Record<string, unknown>,
) => {
  const paths = Object.keys(bodies);
  const fetchStub = vi.fn((url: string) => {
    const match = paths.find((path) => url.includes(path));
    const body = match === undefined ? otherwise : bodies[match];
    const response = okResponse(body);
    const answered = Promise.resolve(response);
    return answered;
  });
  vi.stubGlobal('fetch', fetchStub);
};

/**
Answers like `mockFetchByPath`, except that the URL that contains
`refusedPath` gets `status` with no body. QUIZ-1003.
*/
export const mockFetchByPathRefusing = (
  bodies: Record<string, Record<string, unknown>>,
  otherwise: Record<string, unknown>,
  refusedPath: string,
  status: number,
) => {
  const paths = Object.keys(bodies);
  const answer = (url: string) => {
    if (url.includes(refusedPath)) {
      const refusal = Promise.resolve({ ok: false, status });
      return refusal;
    }
    const match = paths.find((path) => url.includes(path));
    const body = match === undefined ? otherwise : bodies[match];
    const answered = Promise.resolve(okResponse(body));
    return answered;
  };
  vi.stubGlobal('fetch', vi.fn(answer));
};
