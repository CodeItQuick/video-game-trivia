const STORAGE_KEY = 'quiz.playerId';

/**
The id this browser is known by. QUIZ-074: it is what lets a second sitting
skip the questions the first one asked.

It is a GUID and nothing else. No name and no email are stored against it,
and clearing site data makes this browser a stranger again, which is the
intended way out rather than a fault.

Storage can throw or come back empty in a private window, so a browser that
refuses to remember gets a fresh id per visit rather than an error.
*/
export function playerId(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {return stored;}

    const created = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, created);
    return created;
  } catch {
    const freshId = crypto.randomUUID();
    return freshId;
  }
}
