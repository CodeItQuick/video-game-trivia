/**
 * Which lessons a player has completed. QUIZ-658.
 *
 * Keyed like every other store here: by the browser GUID, or by the Auth0
 * subject once there is an account. It holds no wording of a lesson, only its
 * id, so a reworded lesson keeps its readers.
 *
 * Completion is never cleared. The lesson is reading, not a test, so a player
 * who reached the last step page has read it whatever the boss fight said.
 */
class InMemoryLessonProgress {
    #completed = new Set();

    #key(playerId, lessonId) {
        return `${playerId} ${lessonId}`;
    }

    async markCompleted(playerId, lessonId) {
        this.#completed.add(this.#key(playerId, lessonId));
    }

    /** 'completed' or null for each lesson id, in one read. */
    async statusesFor(playerId, lessonIds) {
        return Object.fromEntries(lessonIds.map(id => [
            id,
            this.#completed.has(this.#key(playerId, id)) ? 'completed' : null,
        ]));
    }

    async forget(playerId) {
        for (const key of [...this.#completed]) {
            if (key.startsWith(`${playerId} `)) this.#completed.delete(key);
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryLessonProgress();

/** Memory until QUIZ-659 adds the durable store. */
function createLessonProgress() {
    return sharedMemory;
}

module.exports = {
    InMemoryLessonProgress,
    createLessonProgress,
};
