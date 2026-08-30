"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.beliefAudit = beliefAudit;
/**
 * The wrong answers whose question carries a folklore-graded claim.
 *
 * A right answer is never audited: the player already picked the measured one.
 * A question with no folklore claim is not audited either, because being wrong
 * about a contested claim is not the same as believing folklore.
 */
function beliefAudit(answers) {
    return answers
        .filter(answer => !answer.correct)
        .flatMap(answer => {
        const folklore = answer.citations.find(citation => citation.grade === 'folklore');
        if (!folklore)
            return [];
        const key = answer.citations.find(citation => citation.role === 'key');
        return [{
                question: answer.question,
                folklore: folklore.claim,
                measuredInstead: key?.claim ?? '',
                sources: key?.sources ?? []
            }];
    });
}
