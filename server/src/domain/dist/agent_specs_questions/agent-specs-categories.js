"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AGENT_SPECS_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft an Agent Specs & Planning sitting
 * from. QUIZ-474.
 *
 * The bank used to carry five free first tags across forty questions. Every
 * question now carries exactly two tags: one of these categories, which
 * drives the topic picker, and one free descriptive tag, which keeps the
 * mastery map and the topic chips informative.
 *
 * The lines are cut by what a developer decides before an agent run: what the
 * specification says and how it is laid out, what it leaves out and how the
 * gap gets filled, how the work is planned and split, how success is checked,
 * who drafts and reviews the document, and how a team runs spec-first work.
 * Each one passes all three tests in CONTEXT.md.
 *
 * **Prompt Wording was rejected.** It fails ADR 0003. The prompting ledger
 * owns the wording and format of one prompt and the delivery of requirements
 * over the turns of a conversation (prompting-13 to -17, -58 to -62).
 *
 * **Checkpoints & Oversight was rejected.** It fails ADR 0003. The
 * agentic_coding ledger owns what the developer and the agent do while the
 * run goes on, and the context and rule files (agentic_coding-14 to -19,
 * -47, -50).
 *
 * **Reviewing Agent Output was rejected.** It fails ADR 0003. The
 * ai_code_review ledger owns tests that clarify intent for a reviewer and the
 * belief that passing tests mean correct code (ai_code_review-23, -39). This
 * bank keeps tests as the acceptance criteria handed to the agent.
 *
 * **Self-Correction was rejected.** It fails ADR 0003. The llm_fundamentals
 * ledger grades self-correction without outside feedback
 * (llm_fundamentals-31).
 *
 * **Prompt-Only Building was rejected.** It fails ADR 0003. The vibe_coding
 * ledger owns the outcome of building from prompts without reading the code.
 *
 * **Spec Kit was rejected.** It names a toolkit, the second test. Toolkits
 * are one facet of Spec-Driven Workflow.
 *
 * **Formal Specifications was rejected as a line.** It is one facet of
 * Acceptance Criteria & Tests when handed to the agent, and of Drafting &
 * Reviewing Specs when a model writes one.
 *
 * **Model Choice was rejected as a line.** It is one facet of Spec-Driven
 * Workflow: which model and effort a fixed specification is handed to.
 *
 * **Detail Beats Length was rejected.** It states a finding, the third test.
 * The subject sits under Spec Content & Structure.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.AGENT_SPECS_CATEGORIES = [
    'Spec Content & Structure',
    'Gaps & Clarification',
    'Plans & Decomposition',
    'Acceptance Criteria & Tests',
    'Drafting & Reviewing Specs',
    'Spec-Driven Workflow',
];
