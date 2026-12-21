import { playerId } from './player-identity';

const CLAIMED_KEY = 'quiz.claimedBy';

/**
Hands this browser's history to the account that just logged in. QUIZ-136.

A visitor sits the role test, likes the score, and registers. From that
moment the server knows them by the account, so without this the sitting they
just finished belongs to the GUID and the account starts empty.

It runs once per account per browser. The marker is local because the claim
is local: only this browser knows its GUID, and only this browser can be
wrong about having sent it.
*/
export async function didClaimHistory(
  hostAddress: string,
  token: string | null,
  onMoved: (moved: MovedCounts) => void = () => {},
): Promise<boolean> {
  if (!token) {return false;}

  const guid = playerId();
  if (hasNothingToClaim(guid)) {return false;}

  try {
    const claimUrl = `${hostAddress}/api/claim`;
    const claimPayload = { playerId: guid };
    const claimBody = JSON.stringify(claimPayload);
    const claimRequest = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: claimBody,
    };
    const response = await fetch(claimUrl, claimRequest);
    if (!response.ok) {return false;}

    const body = await response.json();
    const isClaimed = Boolean(body?.claimed);
    if (isClaimed) {
      markClaimed(guid);
      onMoved({ lessons: body.lessons ?? 0, quizzes: body.quizzes ?? 0 });
    }
    return isClaimed;
  } catch {
    // A claim that does not land is retried on the next login rather than
    // reported: the player has lost nothing yet, and the history is still there.
    return false;
  }
}

/**
QUIZ-1131. What a claim moved onto the account.
*/
export type MovedCounts = { lessons: number; quizzes: number };

const counted = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/**
QUIZ-1131. "Added 1 lesson and 2 quizzes from this device to your account."
Empty when nothing moved, so the page says nothing.
*/
export function movedMessage(moved: MovedCounts): string {
  const parts = [
    moved.lessons > 0 ? counted(moved.lessons, 'lesson', 'lessons') : '',
    moved.quizzes > 0 ? counted(moved.quizzes, 'quiz', 'quizzes') : '',
  ].filter(Boolean);
  return parts.length > 0 ? `Added ${parts.join(' and ')} from this device to your account.` : '';
}

function hasNothingToClaim(guid: string): boolean {
  if (!guid) {return true;}
  const isClaimed = isAlreadyClaimed(guid);
  return isClaimed;
}

/**
True when this browser has already handed this GUID over.

Storage that throws answers false, so the claim is attempted again. A second
claim moves nothing, because the first one moved the rows.
*/
function isAlreadyClaimed(guid: string): boolean {
  try {
    const claimedGuid = localStorage.getItem(CLAIMED_KEY);
    const isClaimed = claimedGuid === guid;
    return isClaimed;
  } catch {
    return false;
  }
}

function markClaimed(guid: string): void {
  try {
    localStorage.setItem(CLAIMED_KEY, guid);
  } catch {
    // Nothing to do: the next login claims again and moves nothing.
  }
}

/**
Forgets the claim marker, so a new GUID can be claimed. QUIZ-138.
*/
export function forgetClaim(): void {
  try {
    localStorage.removeItem(CLAIMED_KEY);
  } catch {
    // Nothing to do: there was nothing to forget.
  }
}
