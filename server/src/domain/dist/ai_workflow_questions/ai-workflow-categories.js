"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AI_WORKFLOW_CATEGORIES = void 0;
/**
 * The five subcategories a player can draft an AI-Assisted Workflow sitting
 * from. QUIZ-410.
 *
 * The bank used to carry nine free first tags across forty questions. Every
 * question now carries exactly two tags: one of these categories, which
 * drives the topic picker, and one free descriptive tag, which keeps the
 * mastery map and the topic chips informative.
 *
 * The lines are cut by what a developer or a lead asks when an AI coding tool
 * enters the daily workflow: how large the gain is and how to measure it,
 * which tasks and settings gain, what happens to learning, what happens to
 * understanding of the code and to newcomers, and where the time and the
 * reliance go. Each one passes all three tests in CONTEXT.md.
 *
 * **Five and not six, because the ledger held 22 keyable claims when the
 * lines were cut (QUIZ-410).** A sixth line had no candidate with a keyable
 * claim of its own. On 2026-11-25 the ledger holds 113 keyable claims, and the
 * five lines stay.
 *
 * **Productivity was renamed** Productivity & Measurement. As a bare word it
 * covered every line, since the speed by task type moved to Task & Setting
 * Fit. The line holds the size of the effect and how a team measures it.
 *
 * **Trust was rejected as a line name.** It fails ADR 0003 as a name. The
 * ai_code_review bank owns Trust & Acceptance, which is trust as a review
 * decision. Reliance while authoring (ai_workflow-16, -29) stays here, inside
 * Workload & Reliance, and ai_code_review left those findings to this ledger.
 *
 * **Verification was rejected as a line.** It fails ADR 0003. The
 * ai_code_review bank owns Verification & Tests, which is what a check of AI
 * output catches. The time and load that verification takes
 * (ai_workflow-08, -09) stays here, inside Workload & Reliance.
 *
 * **Suggestion Acceptance & Pull Request Outcomes was rejected.** It fails
 * ADR 0003. QUIZ-493 gave both subjects to ai_code_review and retired
 * ai_workflow-22 and -31.
 *
 * **Quality of AI-Written Code was rejected.** It fails ADR 0003. The
 * code_quality ledger grades defect density, complexity and smells of
 * AI-written code (code_quality-29, -84, -104).
 *
 * **Security of Generated Code was rejected.** It fails ADR 0003. The
 * security ledger grades it (security-48, -68, -75, -135).
 *
 * **Agent Workflows was rejected.** It fails ADR 0003. The agentic_coding
 * ledger owns agent loops, guardrails and delegation. The workflow effect of
 * agent adoption on newcomers (ai_workflow-19) sits under Comprehension &
 * Onboarding.
 *
 * **Interaction Modes was rejected.** Inline completion and chat are tool
 * features, which is the second CONTEXT.md test. The choice of mode by task
 * (ai_workflow-25) is one facet of Task & Setting Fit.
 *
 * **Developer Experience was rejected as a line.** It names a survey
 * construct that spans every line. Its two questions sit under Task &
 * Setting Fit and Workload & Reliance by the claim each one keys.
 *
 * **Skill Atrophy was rejected as a line.** It is one facet of Learning &
 * Skill Formation, and no claim yet measures a professional who loses a
 * skill.
 *
 * **Hiring & Careers was rejected.** Its only row, ai_workflow-21, is
 * contested, so the line has no keyable claim. A labour market is not a
 * developer workflow.
 *
 * **AI Makes Experts Slower and Self-Estimates Mislead were rejected.** Each
 * one states a finding, the third CONTEXT.md test.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.AI_WORKFLOW_CATEGORIES = [
    'Productivity & Measurement',
    'Task & Setting Fit',
    'Learning & Skill Formation',
    'Comprehension & Onboarding',
    'Workload & Reliance',
];
