"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LLM_APIS_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft a Building on LLM APIs sitting
 * from. QUIZ-384.
 *
 * The bank used to carry seven free first tags, and eighteen tags in all,
 * across forty questions. Every question now carries exactly two tags: one of these
 * categories, which drives the topic picker, and one free descriptive tag,
 * which keeps the mastery map and the topic chips informative.
 *
 * The lines are cut by which part of an integration a developer builds: how
 * the model calls a tool, how it returns a structured answer, what a call
 * reuses, what a call costs and which model takes it, how long the user waits
 * and how the answer arrives, and what breaks once the integration runs.
 * Each one passes all three tests in CONTEXT.md.
 *
 * **Failures & Maintenance holds two facets on purpose.** The ledger grades
 * three claims on what a running integration costs to keep (unresolved
 * questions, technical debt, integration bugs). Three claims cannot reach the
 * gate as a line of their own, so they sit with rate limits, retries and
 * outages, which is what breaks after launch.
 *
 * **Agent Loops & Autonomy was rejected.** It fails ADR 0003. The
 * agentic_coding ledger owns the agent loop. Tool Calling & Selection holds
 * the single call and its failure semantics.
 *
 * **Prompt Wording was rejected.** It fails ADR 0003. The prompting ledger
 * owns the wording of a prompt. Structured Output & Schemas holds the format
 * a schema forces.
 *
 * **Retrieval Pipelines was rejected.** It fails ADR 0003. The
 * context_retrieval ledger owns retrieval, and it cedes tool retrieval here.
 *
 * **Temperature & Nondeterminism was rejected.** It fails ADR 0003. The
 * llm_fundamentals ledger owns sampling as a model property.
 *
 * **Prompt Injection & Tool Exfiltration was rejected.** It fails ADR 0003.
 * The ai_security ledger owns every attack.
 *
 * **Output Evaluation was rejected.** It fails ADR 0003. The llm_evaluation
 * ledger owns eval design.
 *
 * **Reasoning Models was rejected.** It names a product class, which is the
 * second CONTEXT.md test. The reasoning effort a call pays for sits under
 * Cost & Model Selection.
 *
 * **Model Context Protocol was rejected.** It names a protocol, which is the
 * second CONTEXT.md test. How many tools a model sees sits under Tool Calling
 * & Selection.
 *
 * **Semantic Caching was rejected as a line.** It names one technique. It is
 * a facet of Caching & Reuse.
 *
 * **Rate Limits was rejected as a line.** It names one setting on an
 * account, which is the second CONTEXT.md test. It is a facet of Failures &
 * Maintenance.
 *
 * **Cutting API Cost was rejected as a name.** It states a finding, which is
 * the third CONTEXT.md test: the ledger holds routing that cuts cost and
 * compression that raises it. Cost & Model Selection names the same subject.
 *
 * **Developer Challenges was rejected as a line.** It holds three claims, and
 * no entry-tier question a junior integrator meets, which is the first
 * CONTEXT.md test. Its claims sit under Failures & Maintenance.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.LLM_APIS_CATEGORIES = [
    'Tool Calling & Selection',
    'Structured Output & Schemas',
    'Caching & Reuse',
    'Cost & Model Selection',
    'Latency & Streaming',
    'Failures & Maintenance',
];
