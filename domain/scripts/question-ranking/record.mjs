// The record of one question: what its author stated, and the technical depth that follows from it. QUIZ-1346.
//
// A value of `undefined` is unknown, because nobody stated it, and the JSON shows it as `null`.
import { createRequire } from 'node:module';

const { DIFFICULTY_OF_TIER, tierOf } = createRequire(import.meta.url)('../../../server/src/domain/dist/question-intent.js');

function statedOf({ bank, file, intent = {} }) {
    return {
        difficulty: DIFFICULTY_OF_TIER[tierOf(`${bank}/${file.split(/[\\/]/).at(-1)}`)],
        learningObjective: intent.learningObjective,
        needsSoftwareKnowledge: intent.needsSoftwareKnowledge,
        reasoning: intent.reasoning,
        requiredKnowledge: intent.requiredKnowledge,
        depthException: intent.depthException,
        distractorsWithReason: intent.distractors?.length,
    };
}

/**
The technical depth: `low` with its reasons, `enough`, or `unknown` when the author did not state it.
A written exception excuses recall and general knowledge.
*/
function depthOf({ needsSoftwareKnowledge, reasoning, depthException }) {
    const reasons = [
        ...(needsSoftwareKnowledge === false ? ['the intent says that it needs no software knowledge'] : []),
        ...(reasoning === 'recall' ? ['the intent asks only for recall'] : []),
    ];
    if (depthException === undefined && reasons.length > 0) {return { level: 'low', reasons };}
    const isUnknown = needsSoftwareKnowledge === undefined || reasoning === undefined;
    return { level: isUnknown ? 'unknown' : 'enough', reasons: [] };
}

export function recordOf(question) {
    const stated = statedOf(question);
    return { stated, depth: depthOf(stated) };
}
