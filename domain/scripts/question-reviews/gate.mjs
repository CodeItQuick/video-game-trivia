// Says which changed questions have no objective or no passed review of their present content. QUIZ-1332.
//
// A review counts only when its text, objective, claims, brief and rubric are the present ones. A question
// that the branch did not change is never a finding, also when an old review of it failed.
import { wordsOf } from '../read-bank.mjs';

const ASKS = new Map([
    ['revision', 'The review asks for a revision'],
    ['replacement', 'The review asks for a replacement'],
    ['person', 'The review needs the decision of a person'],
]);

/**
The words, the objective and the claims of a question. A change to one of them ends its approval.
*/
export function materialOf(raw) {
    const { learningObjective = '', assessmentType = '', evidenceClaimIds = [] } = raw.intent ?? {};
    return JSON.stringify([wordsOf(raw), learningObjective, assessmentType, evidenceClaimIds.toSorted((one, two) => one.localeCompare(two))]);
}

/**
The problem of the objective, or undefined. An area with no catalogue is not in the pilot, so it needs no mapping.
*/
function objectiveProblem({ catalogue, mapping = [] }, { questionKey, version }) {
    if (!catalogue) {return;}
    const entry = mapping.find(one => one.questionKey === questionKey);
    if (!entry) {return 'the mapping of the area gives the question no objective';}
    if (entry.version !== version) {return `the mapping holds the version ${entry.version}, and the present words have the version ${version}`;}
}

function reviewProblem({ status, why, promptVersion, rubricVersion }, present) {
    if (status === 'pending') {return { rule: 'QQ035', message: `no finished review approves the present question: ${why}` };}
    // The version comes before the result, because a rejection by an old brief is no reason to rewrite. E105, finding H4.
    if (promptVersion === present.promptVersion && rubricVersion === present.rubricVersion) {
        return ASKS.has(status) ? { rule: 'QQ036', message: `${ASKS.get(status)}. ${why}` } : undefined;
    }
    return { rule: 'QQ035', message: `${promptVersion} and ${rubricVersion ?? 'an unknown rubric'} ${ASKS.has(status) ? 'rejected' : 'approved'} it, and a changed question needs ${present.promptVersion} and ${present.rubricVersion}` };
}

/**
The findings of the materially changed questions. `reworded` holds the questions with new words, `objectivesOf`
gives the catalogue and the mapping of a bank, and `keysOf` the key and the version of a question. An old question
that no review read needs none when only its objective or its claims change, as in rule QQ031.
*/
export function gateFindings(statuses, { reworded, objectivesOf, keysOf, present }) {
    return statuses
        .filter(one => reworded.has(one.question) || one.isReviewed)
        .flatMap(status => {
            const { question } = status;
            const objective = objectiveProblem(objectivesOf(question.bank), keysOf(question.raw));
            const review = reviewProblem(status, present);
            return [...(objective ? [{ rule: 'QQ034', message: objective }] : []), ...(review ? [review] : [])].map(one => ({ question, ...one }));
        });
}
