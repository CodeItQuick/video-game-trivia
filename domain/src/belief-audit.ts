import { PracticeCitation } from './generated/practice-citations.js';

/**
The belief audit. QUIZ-082.

An LLM reproduces folklore as fluently as findings, so a player's confidence
says nothing about whether they are right. The audit names the questions a
player got wrong where the widely held belief is the one the research does
not support, and says what was measured instead.
*/

/**
One answered question, reduced to what the audit reads.
*/
export interface AuditedAnswer {
    question: string;
    correct: boolean;
    citations: PracticeCitation[];
}

export interface BeliefEntry {
    question: string;
    /**
    The claim the research does not support.
    */
    folklore: string;
    /**
    The graded claim that took its place, empty when the ledger cites no key.
    */
    measuredInstead: string;
    /**
    The sources behind `measuredInstead`. A folklore claim cites none by design.
    */
    sources: PracticeCitation['sources'];
}

/**
The wrong answers whose question carries a folklore-graded claim.

A right answer is never audited: the player already picked the measured one.
A question with no folklore claim is not audited either, because being wrong
about a contested claim is not the same as believing folklore.
*/
export function beliefAudit(answers: AuditedAnswer[]): BeliefEntry[] {
    const entries: BeliefEntry[] = [];
    for (const answer of answers) {
        if (answer.correct) {continue;}
        const folklore = answer.citations.find(citation => citation.grade === 'folklore');
        if (!folklore) {continue;}

        const key = answer.citations.find(citation => citation.role === 'key');
        const entry: BeliefEntry = {
            question: answer.question,
            folklore: folklore.claim,
            measuredInstead: key?.claim ?? '',
            sources: key?.sources ?? []
        };
        entries.push(entry);
    }
    return entries;
}
