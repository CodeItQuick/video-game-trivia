"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.masteryMap = masteryMap;
/**
The per-tag mastery map. QUIZ-076.

A score says how a sitting went. A map says what is left, and an unfinished
thing pulls where a number does not, so the tags a player has never met are
the point of this list and sort to the front of it.

`covered` counts every sitting, because that is what the answered-question
history holds. `correct` counts this sitting only, because correctness is
not stored. The two therefore disagree for a returning player, and the map
reads as coverage with the current run's accuracy beside it.
*/
function masteryMap(bank, performance) {
    const correctEntries = performance.map(tag => [tag.tag, tag.correct]);
    const correctByTag = new Map(correctEntries);
    const counts = new Map();
    for (const question of bank) {
        for (const tag of question.tags) {
            const current = counts.get(tag) ?? { questions: 0, covered: 0 };
            current.questions++;
            if (question.covered) {
                current.covered++;
            }
            counts.set(tag, current);
        }
    }
    const map = Array.from(counts, ([tag, count]) => {
        const correct = correctByTag.get(tag) ?? 0;
        return {
            tag,
            questions: count.questions,
            covered: count.covered,
            correct,
            untouched: count.covered === 0
        };
    });
    map.sort((first, second) => {
        const coverageOrder = first.covered / first.questions - second.covered / second.questions;
        if (coverageOrder) {
            return coverageOrder;
        }
        const tagOrder = first.tag.localeCompare(second.tag);
        return tagOrder;
    });
    return map;
}
