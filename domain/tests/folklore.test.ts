import { describe, it, expect } from 'vitest';
import { folkloreFor } from '../src/folklore.js';
import { citationsByStem } from '../src/generated/practice-citations.js';

describe('folkloreFor', () => {
    it('lists all 23 folklore claims of agentic_coding, where only the three from pass 8 wait for a question', () => {
        const citationLists = Object.values(citationsByStem);
        const allCitations = citationLists.flat();
        const keyedIds = allCitations.map(c => c.claimId);
        const keyed = new Set(keyedIds);
        const claims = folkloreFor('agentic_coding');

        expect(claims).toHaveLength(23);
        const unkeyed = claims.filter(c => {
            const isKeyed = keyed.has(c.claimId);
            return !isKeyed;
        });
        const unkeyedIds = unkeyed.map(c => c.claimId);
        expect(unkeyedIds).toEqual([
            'agentic_coding-135', 'agentic_coding-142', 'agentic_coding-146',
        ]);
    });

    it('gives a claim with its text and boundary taken from the ledger', () => {
        const [claim] = folkloreFor('agent_specs');

        expect(claim).toEqual({
            claimId: 'agent_specs-08',
            claim: 'A longer and more detailed task description gets better work from a coding agent',
            boundary: 'Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount',
        });
    });

    it('gives nothing for an area outside the AI track, though its ledger has folklore', () => {
        const claims = folkloreFor('security');

        expect(claims).toEqual([]);
    });

    it('gives nothing for an AI area with no folklore row', () => {
        const claims = folkloreFor('prompting', { prompting: [] });

        expect(claims).toEqual([]);
    });

    it('gives nothing for an unknown area', () => {
        const claims = folkloreFor('nope');

        expect(claims).toEqual([]);
    });

    it('carries no question text', () => {
        const stems = Object.keys(citationsByStem);
        const claims = folkloreFor('prompting');
        const text = claims.map(c => c.claim + c.boundary);

        const quoting = text.filter(t => {
            const hasStem = stems.some(stem => t.includes(stem));
            return hasStem;
        });

        expect(quoting).toEqual([]);
    });
});
