"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AGENTIC_CODING_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft an Agents & Tool Use sitting
 * from. QUIZ-436.
 *
 * The bank used to carry seven free first tags across forty questions. Every
 * question now carries exactly two tags: one of these categories, which
 * drives the topic picker, and one free descriptive tag, which keeps the
 * mastery map and the topic chips informative.
 *
 * The lines are cut by what a developer decides when an agent acts with
 * tools: how the loop and its tools are built, how its success is checked,
 * what the environment lets it do, what it is told and remembers, how a
 * person hands it work and steps in, and how several agents share one task.
 * Each one passes all three tests in CONTEXT.md.
 *
 * **Tool Use was rejected as a line.** It fails ADR 0003. The llm_apis ledger
 * grades the single tool call and owns Tool Calling & Selection
 * (llm_apis-01, -02, -08, -13). Tool returns and tool servers stay here,
 * inside Agent Loops & Tools, because they are what the loop consumes.
 *
 * **MCP was rejected.** It names a protocol, which is the second CONTEXT.md
 * test, and its server-quality claims are one facet of Agent Loops & Tools.
 *
 * **Multi-Turn & Horizon was rejected.** It fails ADR 0003. The prompting
 * ledger owns multi-turn degradation and the decay of success with step
 * count (prompting-58 to -70), inside Multi-Turn & Long Runs. Regressions
 * across the turns of a coding session sit under Delegation & Oversight.
 *
 * **Task Horizon was rejected as a line.** It is one facet of Agent Loops &
 * Tools: how long a task an agent completes is a property of the loop.
 *
 * **Reward Hacking was rejected as a line.** It is one facet of Verification
 * & Benchmarks: an agent gaming its tests is one way a verifier fails.
 *
 * **Evaluation was renamed.** llm_evaluation owns eval sets and judges. This
 * bank keeps agent benchmarks and the verifiers an agent runs against.
 *
 * **Prompt Injection & Tool Poisoning was rejected.** It fails ADR 0003. The
 * ai_security ledger grades every claim whose outcome is an attack.
 *
 * **Agent Pull Request Review was rejected.** It fails ADR 0003. The
 * ai_code_review ledger owns merge and rejection rates of agent output.
 *
 * **Task Specifications & Plans was rejected.** It fails ADR 0003. The
 * agent_specs ledger owns the document written before the run.
 *
 * **Repository Retrieval was rejected.** It fails ADR 0003. The
 * context_retrieval ledger owns how an agent finds repository context.
 *
 * **Single Agents Beat Teams was rejected.** It states a finding, the third
 * test. The subject sits under Multi-Agent Coordination.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.AGENTIC_CODING_CATEGORIES = [
    'Agent Loops & Tools',
    'Verification & Benchmarks',
    'Guardrails & Permissions',
    'Context Files & Memory',
    'Delegation & Oversight',
    'Multi-Agent Coordination',
];
