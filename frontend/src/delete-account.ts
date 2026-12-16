import { forgetClaim } from './claim-history';

/**
Deletes the account and everything this browser holds about it. QUIZ-138.

An account that cannot be deleted is a one-way door. The server deletes its
rows and the Auth0 user; this clears what the browser holds.

The browser is a stranger afterwards rather than a stranger carrying the old
id.
*/
export async function didDeleteAccount(
  hostAddress: string,
  token: string | null,
): Promise<boolean> {
  if (!token) {return false;}

  try {
    const deleteUrl = `${hostAddress}/api/me`;
    const deleteRequest = {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    };
    const response = await fetch(deleteUrl, deleteRequest);
    if (!response.ok) {return false;}

    forgetThisBrowser();
    return true;
  } catch {
    // Nothing was deleted, so nothing local is cleared either. Telling the
    // player their account is gone when the request never landed would be
    // worse than telling them it failed.
    return false;
  }
}

/**
Clears everything this browser knows about the player: the id and the claim
marker. A browser holding the old id would keep playing as a player the
server has just deleted.
*/
function forgetThisBrowser(): void {
  forgetClaim();
  try {
    localStorage.removeItem('quiz.playerId');
  } catch {
    // Nothing to do: a browser that will not forget is a private window, and
    // it forgets on its own when the window closes.
  }
}
