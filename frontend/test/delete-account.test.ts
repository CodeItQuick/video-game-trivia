import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { didDeleteAccount } from '../src/delete-account';
import { HOST } from './support/api';
import { mockFetchJson, mockFetchRejected, mockFetchStatus } from './support/fetch-stubs';
import { signedOutToken } from './fixtures/auth.json';

/**
QUIZ-138. An account that cannot be deleted is a one-way door. This clears
what the browser holds once the server has deleted its side.
*/
const storedBrowser = () => {
  localStorage.setItem('quiz.playerId', 'guid-1');
  localStorage.setItem('quiz.claimedBy', 'guid-1');
};

const okDelete = () => mockFetchJson({ deleted: true, auth0Deleted: true });

beforeEach(() => {
  localStorage.clear();
  storedBrowser();
});

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe('deleting an account', () => {
  it('does nothing without a session, because there is no account to delete', async () => {
    okDelete();

    const reported = await didDeleteAccount(HOST, signedOutToken);
    expect(reported).toBe(false);
    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).not.toHaveBeenCalled();
  });

  it('asks the server to delete the account', async () => {
    okDelete();

    await didDeleteAccount(HOST, 'a-token');

    const fetchStub = vi.mocked(fetch);
    expect(fetchStub).toHaveBeenCalledWith('http://localhost:3000/api/me', {
      method: 'DELETE',
      headers: { Authorization: 'Bearer a-token' },
    });
  });

  it('reports the deletion', async () => {
    okDelete();

    const reported = await didDeleteAccount(HOST, 'a-token');
    expect(reported).toBe(true);
  });

  it('forgets the player id, so the browser is a stranger afterwards', async () => {
    okDelete();

    await didDeleteAccount(HOST, 'a-token');

    const storedPlayerId = localStorage.getItem('quiz.playerId');
    expect(storedPlayerId).toBeNull();
  });

  it('forgets the claim marker, so a new id can be claimed later', async () => {
    okDelete();

    await didDeleteAccount(HOST, 'a-token');

    const claimMarker = localStorage.getItem('quiz.claimedBy');
    expect(claimMarker).toBeNull();
  });

  it('keeps the browser intact when the server refuses', async () => {
    mockFetchStatus(401);

    const deleted = await didDeleteAccount(HOST, 'a-token');

    expect(deleted).toBe(false);
    const storedPlayerId = localStorage.getItem('quiz.playerId');
    expect(storedPlayerId).toBe('guid-1');
  });

  it('keeps the browser intact when the request never lands', async () => {
    mockFetchRejected();

    const deleted = await didDeleteAccount(HOST, 'a-token');

    expect(deleted).toBe(false);
    const claimMarker = localStorage.getItem('quiz.claimedBy');
    expect(claimMarker).toBe('guid-1');
  });
});
