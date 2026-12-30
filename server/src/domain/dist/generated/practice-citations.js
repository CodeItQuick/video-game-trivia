"use strict";
// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Areas included: software_testing, security, system_design, agile, devops, code_quality, frontend, observability, databases, llm_fundamentals, ai_workflow, prompting, context_retrieval, llm_evaluation, llm_apis, ai_code_review, ai_governance, agentic_coding, ai_security, vibe_coding, agent_specs, systems_integration, customer_discovery, solution_scoping, pilot_delivery, api_design, concurrency
Object.defineProperty(exports, "__esModule", { value: true });
exports.citationsByStem = void 0;
const software_testing_js_1 = require("./citations/software-testing.js");
const security_js_1 = require("./citations/security.js");
const system_design_js_1 = require("./citations/system-design.js");
const agile_js_1 = require("./citations/agile.js");
const devops_js_1 = require("./citations/devops.js");
const code_quality_js_1 = require("./citations/code-quality.js");
const frontend_js_1 = require("./citations/frontend.js");
const observability_js_1 = require("./citations/observability.js");
const databases_js_1 = require("./citations/databases.js");
const llm_fundamentals_js_1 = require("./citations/llm-fundamentals.js");
const ai_workflow_js_1 = require("./citations/ai-workflow.js");
const prompting_js_1 = require("./citations/prompting.js");
const context_retrieval_js_1 = require("./citations/context-retrieval.js");
const llm_evaluation_js_1 = require("./citations/llm-evaluation.js");
const llm_apis_js_1 = require("./citations/llm-apis.js");
const ai_code_review_js_1 = require("./citations/ai-code-review.js");
const ai_governance_js_1 = require("./citations/ai-governance.js");
const agentic_coding_js_1 = require("./citations/agentic-coding.js");
const ai_security_js_1 = require("./citations/ai-security.js");
const vibe_coding_js_1 = require("./citations/vibe-coding.js");
const agent_specs_js_1 = require("./citations/agent-specs.js");
const systems_integration_js_1 = require("./citations/systems-integration.js");
const customer_discovery_js_1 = require("./citations/customer-discovery.js");
const solution_scoping_js_1 = require("./citations/solution-scoping.js");
const pilot_delivery_js_1 = require("./citations/pilot-delivery.js");
const api_design_js_1 = require("./citations/api-design.js");
const concurrency_js_1 = require("./citations/concurrency.js");
// Keyed by the exact question stem. TieredQuestioner receives bare question
// arrays with no file identity, so the stem is what both sides can agree on.
// The generator fails if a ledger reference no longer resolves, which is what
// keeps this honest when a stem is reworded.
//
// A stem that two areas share holds the citations of both, so a reader takes
// the ones of its own area. QUIZ-247. The keys are sorted by stem, because
// gradedClaims() keeps the last citation it meets for each claim id.
const citationsPerArea = [
    software_testing_js_1.citations,
    security_js_1.citations,
    system_design_js_1.citations,
    agile_js_1.citations,
    devops_js_1.citations,
    code_quality_js_1.citations,
    frontend_js_1.citations,
    observability_js_1.citations,
    databases_js_1.citations,
    llm_fundamentals_js_1.citations,
    ai_workflow_js_1.citations,
    prompting_js_1.citations,
    context_retrieval_js_1.citations,
    llm_evaluation_js_1.citations,
    llm_apis_js_1.citations,
    ai_code_review_js_1.citations,
    ai_governance_js_1.citations,
    agentic_coding_js_1.citations,
    ai_security_js_1.citations,
    vibe_coding_js_1.citations,
    agent_specs_js_1.citations,
    systems_integration_js_1.citations,
    customer_discovery_js_1.citations,
    solution_scoping_js_1.citations,
    pilot_delivery_js_1.citations,
    api_design_js_1.citations,
    concurrency_js_1.citations,
];
const mergedByStem = new Map();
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
exports.citationsByStem = Object.fromEntries(entriesByStem);
