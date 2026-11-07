import { describe, it, expect } from 'vitest';
import { folkloreFor } from '../src/folklore.js';
import { citationsByStem } from '../src/generated/practice-citations.js';

describe('folkloreFor', () => {
    it('lists all 14 folklore claims of agentic_coding, including 5 that no question keys', () => {
        const keyed = new Set(Object.values(citationsByStem).flat().map(c => c.claimId));
        const claims = folkloreFor('agentic_coding');

        expect(claims).toHaveLength(14);
        expect(claims.filter(c => !keyed.has(c.claimId)).map(c => c.claimId)).toEqual([
            'agentic_coding-19', 'agentic_coding-55', 'agentic_coding-62', 'agentic_coding-66', 'agentic_coding-73',
        ]);
    });

    it('gives a claim with its text and boundary taken from the ledger', () => {
        expect(folkloreFor('agent_specs')[0]).toEqual({
            claimId: 'agent_specs-08',
            claim: 'A longer and more detailed task description gets better work from a coding agent',
            boundary: 'Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt',
        });
    });

    it('gives nothing for an area outside the AI track, though its ledger has folklore', () => {
        expect(folkloreFor('security')).toEqual([]);
    });

    it('gives nothing for an AI area with no folklore row', () => {
        expect(folkloreFor('prompting', { prompting: [] })).toEqual([]);
    });

    it('gives nothing for an unknown area', () => {
        expect(folkloreFor('nope')).toEqual([]);
    });

    it('carries no question text', () => {
        const stems = Object.keys(citationsByStem);
        const text = folkloreFor('prompting').map(c => c.claim + c.boundary);

        expect(text.filter(t => stems.some(stem => t.includes(stem)))).toEqual([]);
    });
});
