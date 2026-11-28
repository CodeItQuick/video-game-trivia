import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { deleteAccount } from '../src/delete-account';
import { HOST } from './support/api';
import { signedOutToken } from './fixtures/auth.json';

/**
QUIZ-138. An account that cannot be deleted is a one-way door. This clears
what the browser holds once the server has deleted its side.
*/
const storedBrowser = () => {
  localStorage.setItem('quiz.playerId', 'guid-1');
  localStorage.setItem('quiz.claimedBy', 'guid-1');
};

const okDelete = () =>
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve({ deleted: true, auth0Deleted: true }),
  }));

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

    expect(await deleteAccount(HOST, signedOutToken)).toBe(false);
    expect(vi.mocked(fetch)).not.toHaveBeenCalled();
  });

  it('asks the server to delete the account', async () => {
    okDelete();

    await deleteAccount(HOST, 'a-token');

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(`${HOST}/api/me`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer a-token' },
    });
  });

  it('reports the deletion', async () => {
    okDelete();

    expect(await deleteAccount(HOST, 'a-token')).toBe(true);
  });

  it('forgets the player id, so the browser is a stranger afterwards', async () => {
    okDelete();

    await deleteAccount(HOST, 'a-token');

    expect(localStorage.getItem('quiz.playerId')).toBeNull();
  });

  it('forgets the claim marker, so a new id can be claimed later', async () => {
    okDelete();

    await deleteAccount(HOST, 'a-token');

    expect(localStorage.getItem('quiz.claimedBy')).toBeNull();
  });

  it('keeps the browser intact when the server refuses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 401 }));

    const deleted = await deleteAccount(HOST, 'a-token');

    expect(deleted).toBe(false);
    expect(localStorage.getItem('quiz.playerId')).toBe('guid-1');
  });

  it('keeps the browser intact when the request never lands', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')));

    const deleted = await deleteAccount(HOST, 'a-token');

    expect(deleted).toBe(false);
    expect(localStorage.getItem('quiz.claimedBy')).toBe('guid-1');
  });
});
