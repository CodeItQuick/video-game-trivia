"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AI_CODE_REVIEW_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft a Reviewing AI-Generated Code
 * sitting from. QUIZ-397.
 *
 * The bank used to carry six free first tags across forty questions, four of
 * them already shaped like subjects. Every question now carries exactly two
 * tags: one of these categories, which drives the topic picker, and one free
 * descriptive tag, which keeps the mastery map and the topic chips
 * informative.
 *
 * The lines are cut by where a reviewer meets generated code: what is wrong
 * in it, how it is checked, how a person reads it, how far trust and
 * acceptance track its quality, what an AI reviewer adds, and what happens to
 * the pull request. Each one passes all three tests in CONTEXT.md.
 *
 * **Security of Generated Code was rejected.** It fails ADR 0003. The
 * security ledger grades every claim whose outcome is a vulnerability
 * (security-40, -48, -68, -75, -135) and owns Secure Code Review.
 *
 * **Code Quality Metrics was rejected.** It fails ADR 0003. The code_quality
 * ledger grades defect density, complexity and smells of AI-written code
 * (code_quality-29, -84, -104), and prompting grades repository quality costs
 * of agents (prompting-26, -27).
 *
 * **Productivity & Time Saved was rejected.** It fails ADR 0003. The
 * ai_workflow ledger owns measured productivity and skill atrophy.
 *
 * **Unreviewed Generated Apps was rejected.** It fails ADR 0003. The
 * vibe_coding ledger owns the outcome of never reading the code.
 *
 * **Benchmark & Verifier Gaming was rejected.** It fails ADR 0003. The
 * agentic_coding ledger owns how an agent games its own verifier, and
 * llm_evaluation owns benchmark validity.
 *
 * **Hallucinated APIs was rejected as a line.** It is one facet of Generated
 * Code Defects, and the invention rate itself is llm_fundamentals' subject.
 *
 * **Self-Review was rejected as a line.** It is one facet of Verification &
 * Tests: a model reviewing its own code is one verification step among
 * several.
 *
 * **Copilot & Review Bots was rejected.** It names products, which is the
 * second CONTEXT.md test.
 *
 * **Automation Bias was rejected as a name.** It states a finding, that
 * people over-rely on automation, which is the third CONTEXT.md test. The
 * subject sits under Human Review.
 *
 * **Human Review Still Matters was rejected.** It states a finding, the third
 * test.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.AI_CODE_REVIEW_CATEGORIES = [
    'Generated Code Defects',
    'Verification & Tests',
    'Human Review',
    'Trust & Acceptance',
    'AI Reviewers',
    'Pull Request Outcomes',
];
