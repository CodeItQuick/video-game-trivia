import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { claimHistory, forgetClaim } from '../src/claim-history';
import { HOST } from './support/api';
import { mockFetchJson, mockFetchRejected, mockFetchStatus } from './support/fetch-stubs';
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

    const reported = await claimHistory(HOST, signedOutToken);
    expect(reported).toBe(false);
    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).not.toHaveBeenCalled();
  });

  it('sends the browser GUID to the claim endpoint', async () => {
    okClaim();

    await claimHistory(HOST, 'a-token');

    const claimBody = JSON.stringify({ playerId: 'guid-1' });
    const claimRequest = expect.objectContaining({ method: 'POST', body: claimBody });
    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).toHaveBeenCalledWith('http://localhost:3000/api/claim', claimRequest);
  });

  it('sends the account token, because only it says who is claiming', async () => {
    okClaim();

    await claimHistory(HOST, 'a-token');

    const [, init] = vi.mocked(fetch).mock.calls[0]!;
    expect((init as RequestInit).headers).toMatchObject({ Authorization: 'Bearer a-token' });
  });

  it('reports the claim', async () => {
    okClaim();

    const reported = await claimHistory(HOST, 'a-token');
    expect(reported).toBe(true);
  });

  it('does not claim the same GUID twice', async () => {
    okClaim();
    await claimHistory(HOST, 'a-token');

    const again = await claimHistory(HOST, 'a-token');

    expect(again).toBe(false);
    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).toHaveBeenCalledOnce();
  });

  it('claims again after the marker is forgotten', async () => {
    okClaim();
    await claimHistory(HOST, 'a-token');
    forgetClaim();

    await claimHistory(HOST, 'a-token');

    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).toHaveBeenCalledTimes(2);
  });

  it('does not mark a claim the server refused, so the next login retries', async () => {
    mockFetchStatus(401);

    await claimHistory(HOST, 'a-token');
    okClaim();
    await claimHistory(HOST, 'a-token');

    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).toHaveBeenCalledOnce();
  });

  it('reports nothing claimed when the request never lands', async () => {
    mockFetchRejected();

    const reported = await claimHistory(HOST, 'a-token');
    expect(reported).toBe(false);
  });

  it('does not mark a claim the server says it did not make', async () => {
    okClaim(false);

    await claimHistory(HOST, 'a-token');

    const claimMarker = localStorage.getItem('quiz.claimedBy');
    expect(claimMarker).toBeNull();
  });
});
