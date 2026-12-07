import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { claimHistory, forgetClaim } from '../src/claim-history';
import { HOST } from './support/api';
import { mockFetchJson } from './support/fetch-stubs';
import { signedOutToken } from './fixtures/auth.json';

/**
QUIZ-136. The moment a player logs in the server knows them by their account,
so the history this browser holds has to be handed over or the sitting they
just finished stops being theirs.
*/
const okClaim = (isClaimed = true) => mockFetchJson({ claimed: isClaimed });

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem('quiz.playerId', 'guid-1');
});

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe('claiming a browser history', () => {
  it('does nothing when nobody is logged in', async () => {
    okClaim();

    expect(await claimHistory(HOST, signedOutToken)).toBe(false);
    expect(vi.mocked(fetch)).not.toHaveBeenCalled();
  });

  it('sends the browser GUID to the claim endpoint', async () => {
    okClaim();

    await claimHistory(HOST, 'a-token');

    const claimBody = JSON.stringify({ playerId: 'guid-1' });
    const claimRequest = expect.objectContaining({ method: 'POST', body: claimBody });
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(`${HOST}/api/claim`, claimRequest);
  });

  it('sends the account token, because only it says who is claiming', async () => {
    okClaim();

    await claimHistory(HOST, 'a-token');

    const [, init] = vi.mocked(fetch).mock.calls[0]!;
    expect((init as RequestInit).headers).toMatchObject({ Authorization: 'Bearer a-token' });
  });

  it('reports the claim', async () => {
    okClaim();

    expect(await claimHistory(HOST, 'a-token')).toBe(true);
  });

  it('does not claim the same GUID twice', async () => {
    okClaim();
    await claimHistory(HOST, 'a-token');

    const again = await claimHistory(HOST, 'a-token');

    expect(again).toBe(false);
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('claims again after the marker is forgotten', async () => {
    okClaim();
    await claimHistory(HOST, 'a-token');
    forgetClaim();

    await claimHistory(HOST, 'a-token');

    expect(vi.mocked(fetch)).toHaveBeenCalledTimes(2);
  });

  it('does not mark a claim the server refused, so the next login retries', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 401 }));

    await claimHistory(HOST, 'a-token');
    okClaim();
    await claimHistory(HOST, 'a-token');

    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('reports nothing claimed when the request never lands', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')));

    expect(await claimHistory(HOST, 'a-token')).toBe(false);
  });

  it('does not mark a claim the server says it did not make', async () => {
    okClaim(false);

    await claimHistory(HOST, 'a-token');

    expect(localStorage.getItem('quiz.claimedBy')).toBeNull();
  });
});
