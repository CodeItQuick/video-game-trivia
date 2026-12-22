import { vi } from 'vitest';

export type StubbedReply = { status?: number; body?: unknown };

/**
Answers each request by its method and the end of its path, such as
`POST /api/practice`. A list is answered in order, and its last reply repeats.
A route that no test names answers `{}`, as `/api/lesson-index` does with no
lessons. For a request that never lands, give `status: 0`.
*/
export const stubApi = (routes: Record<string, StubbedReply | StubbedReply[]>) => {
  const counts = new Map<string, number>();
  const answer = async (address: string, init: RequestInit = {}) => {
    const { pathname } = new URL(address);
    const route = `${init.method ?? 'GET'} ${pathname}`;
    const replies = [routes[route] ?? { body: {} }].flat();
    const count = counts.get(route) ?? 0;
    counts.set(route, count + 1);
    const { status = 200, body } = replies[Math.min(count, replies.length - 1)]!;
    if (status === 0) {throw new Error('network down');}
    return { ok: status === 200, status, json: async () => body };
  };
  vi.stubGlobal('fetch', vi.fn(answer));
};

const requestsTo = (path: string) => vi.mocked(fetch).mock.calls.filter(([address]) => new URL(String(address)).pathname === path);

/**
The query of each request to a path, without the player.
*/
export const queriesTo = (path: string) => requestsTo(path).map(([address]) => {
  const { searchParams } = new URL(String(address));
  searchParams.delete('player_id');
  return Object.fromEntries(searchParams);
});

/**
The JSON body of each POST to a path.
*/
export const bodiesTo = (path: string) => requestsTo(path)
  .filter(([, init]) => init?.method === 'POST')
  .map(([, init]) => JSON.parse(String(init?.body)));

/**
Stands in for the address of the page, and answers what the page opens.
*/
export const stubLocation = (search = '') => {
  const assign = vi.fn();
  vi.stubGlobal('location', { search, assign });
  return assign;
};
