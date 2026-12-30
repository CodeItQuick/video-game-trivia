// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Areas included: software_testing, security, system_design, agile, devops, code_quality, frontend, observability, databases, llm_fundamentals, ai_workflow, prompting, context_retrieval, llm_evaluation, llm_apis, ai_code_review, ai_governance, agentic_coding, ai_security, vibe_coding, agent_specs, systems_integration, customer_discovery, solution_scoping, pilot_delivery, api_design, concurrency

import { citations as software_testing } from './citations/software-testing.js';
import { citations as security } from './citations/security.js';
import { citations as system_design } from './citations/system-design.js';
import { citations as agile } from './citations/agile.js';
import { citations as devops } from './citations/devops.js';
import { citations as code_quality } from './citations/code-quality.js';
import { citations as frontend } from './citations/frontend.js';
import { citations as observability } from './citations/observability.js';
import { citations as databases } from './citations/databases.js';
import { citations as llm_fundamentals } from './citations/llm-fundamentals.js';
import { citations as ai_workflow } from './citations/ai-workflow.js';
import { citations as prompting } from './citations/prompting.js';
import { citations as context_retrieval } from './citations/context-retrieval.js';
import { citations as llm_evaluation } from './citations/llm-evaluation.js';
import { citations as llm_apis } from './citations/llm-apis.js';
import { citations as ai_code_review } from './citations/ai-code-review.js';
import { citations as ai_governance } from './citations/ai-governance.js';
import { citations as agentic_coding } from './citations/agentic-coding.js';
import { citations as ai_security } from './citations/ai-security.js';
import { citations as vibe_coding } from './citations/vibe-coding.js';
import { citations as agent_specs } from './citations/agent-specs.js';
import { citations as systems_integration } from './citations/systems-integration.js';
import { citations as customer_discovery } from './citations/customer-discovery.js';
import { citations as solution_scoping } from './citations/solution-scoping.js';
import { citations as pilot_delivery } from './citations/pilot-delivery.js';
import { citations as api_design } from './citations/api-design.js';
import { citations as concurrency } from './citations/concurrency.js';

export type EvidenceGrade =
    | 'strong'
    | 'moderate'
    | 'contested'
    | 'folklore'
    | 'unsupported'
    | 'retired';

// 'key' backs the correct answer; 'distractor' names folklore a wrong answer encodes.
export type CitationRole = 'key' | 'distractor';

export type CitationSource = {
    n: number;
    title: string;
    url: string;
    authors: string;
    // Absent when the ledger gives no year.
    year?: number;
};

export type PracticeCitation = {
    area: string;
    claimId: string;
    claim: string;
    grade: EvidenceGrade;
    // What the grade is bounded by, from the ledger. Empty when it records none.
    boundary: string;
    role: CitationRole;
    // Empty for folklore claims, which cite no papers by design.
    sources: CitationSource[];
};

// Keyed by the exact question stem. TieredQuestioner receives bare question
// arrays with no file identity, so the stem is what both sides can agree on.
// The generator fails if a ledger reference no longer resolves, which is what
// keeps this honest when a stem is reworded.
//
// A stem that two areas share holds the citations of both, so a reader takes
// the ones of its own area. QUIZ-247. The keys are sorted by stem, because
// gradedClaims() keeps the last citation it meets for each claim id.
const citationsPerArea = [
    software_testing,
    security,
    system_design,
    agile,
    devops,
    code_quality,
    frontend,
    observability,
    databases,
    llm_fundamentals,
    ai_workflow,
    prompting,
    context_retrieval,
    llm_evaluation,
    llm_apis,
    ai_code_review,
    ai_governance,
    agentic_coding,
    ai_security,
    vibe_coding,
    agent_specs,
    systems_integration,
    customer_discovery,
    solution_scoping,
    pilot_delivery,
    api_design,
    concurrency,
];
const mergedByStem = new Map<string, PracticeCitation[]>();
for (const areaCitations of citationsPerArea) {
    const areaEntries = Object.entries(areaCitations);
    for (const [stem, stemCitations] of areaEntries) {
        const earlierCitations = mergedByStem.get(stem) ?? [];
        const allCitations = [...earlierCitations, ...stemCitations];
        mergedByStem.set(stem, allCitations);
    }
}
const entriesByStem = [...mergedByStem];
entriesByStem.sort(([a], [b]) => {
    const order = a.localeCompare(b);
    return order;
});

export const citationsByStem: Readonly<Record<string, PracticeCitation[]>> = Object.fromEntries(entriesByStem);
