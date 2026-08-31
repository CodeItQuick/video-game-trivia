const STORAGE_KEY = 'quiz.playerId';
const LAST_VISIT_KEY = 'quiz.lastVisit';

/**
 * The id this browser is known by. QUIZ-074: it is what lets a second sitting
 * skip the questions the first one asked.
 *
 * It is a GUID and nothing else. No name and no email are stored against it,
 * and clearing site data makes this browser a stranger again, which is the
 * intended way out rather than a fault.
 *
 * Storage can throw or come back empty in a private window, so a browser that
 * refuses to remember gets a fresh id per visit rather than an error.
 */
export function playerId(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;

    const created = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, created);
    return created;
  } catch {
    return crypto.randomUUID();
  }
}

/**
 * When this browser last opened the lobby, or null on a first visit. QUIZ-085
 * reads it to mark only the banks that shipped since then.
 *
 * Storage that throws answers null, which reads as a first visit: the lobby
 * then marks whatever is recent, and never the whole list.
 */
export function lastVisit(): Date | null {
  try {
    const stored = localStorage.getItem(LAST_VISIT_KEY);
    return stored ? new Date(stored) : null;
  } catch {
    return null;
  }
}

/** Records this visit. A browser that refuses to remember stays a first visit. */
export function recordVisit(when: Date = new Date()): void {
  try {
    localStorage.setItem(LAST_VISIT_KEY, when.toISOString());
  } catch {
    // Nothing to do: the lobby works without it.
  }
}
