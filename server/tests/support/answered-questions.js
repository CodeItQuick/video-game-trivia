/**
 * Puts a history in an answered-questions store without playing: each key is
 * recorded as asked and then marked answered wrongly.
 */
export async function recordWrongAnswers(store, playerId, questionerType, keys) {
    for (const key of keys) {
        await store.record(playerId, questionerType, key);
        await store.markAnswer(playerId, questionerType, key, false);
    }
}
