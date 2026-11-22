"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VIBE_CODING_CATEGORIES = void 0;
/**
 * The five subcategories a player can draft a Vibe Coding sitting from.
 * QUIZ-461.
 *
 * The bank used to carry five free first tags across forty questions. Every
 * question now carries exactly two tags: one of these categories, which
 * drives the topic picker, and one free descriptive tag, which keeps the
 * mastery map and the topic chips informative.
 *
 * The lines are cut by what a person asks when they build software from
 * prompts and do not read the code: who succeeds at it, whether a model can
 * build the whole app, how they can tell that it works, how the loop of
 * prompting and repair goes, and whether the result can go to production.
 * Each one passes all three tests in CONTEXT.md.
 *
 * **Five and not six, because the ledger held 29 keyable claims on
 * 2026-11-11.** A sixth line had no candidate with a keyable claim of its own.
 * On 2026-11-22, 84 strong or moderate claims key a question in the 400.
 *
 * **Verification was renamed** Checking Unread Code. As a bare word it fails
 * ADR 0003: the ai_code_review bank owns Verification & Tests, which is what a
 * check of AI output catches when someone reads it. This line holds the check
 * made by a builder who does not read the code, which the vibe_coding ledger
 * header claims.
 *
 * **App Generation was renamed** Whole-App Generation. The agentic_coding bank
 * owns Verification & Benchmarks, which is benchmark validity and verifier
 * gaming. This line holds whether a model builds a working application from a
 * request, which the end-to-end benchmarks in the vibe_coding ledger measure.
 *
 * **When to Read Code was renamed** Iteration & Repair. The old name asked one
 * question of the line, and the line holds the whole loop of prompting,
 * re-prompting, debugging and hand edits.
 *
 * **Security of Vibe-Coded Apps was rejected.** It fails ADR 0003. The
 * security ledger grades the vulnerability rate of generated code
 * (security-48, -68, -75, -135).
 *
 * **Code Quality of Generated Apps was rejected.** It fails ADR 0003. The
 * code_quality ledger grades defect density, complexity and smells of
 * AI-written code (code_quality-29, -84, -104).
 *
 * **Productivity was rejected.** It fails ADR 0003. The ai_workflow ledger
 * grades speed-ups, time saved and skill atrophy.
 *
 * **Multi-Turn Conversations was rejected.** It fails ADR 0003. The prompting
 * bank owns Multi-Turn & Long Runs. The build loop here is the cycle of
 * generation, check and repair, not the drift of one conversation.
 *
 * **Agent Loops was rejected.** It fails ADR 0003. The agentic_coding bank
 * owns Agent Loops & Tools.
 *
 * **App Builder Platforms was rejected.** It names a product class, the second
 * CONTEXT.md test. Their measured output sits under Prototype to Production.
 *
 * **Learning to Code by Vibe Coding was rejected.** A learning outcome belongs
 * to the ai_workflow ledger, and no keyable claim here measures one.
 *
 * **Prompting Alone Never Works was rejected.** It states a finding, the third
 * CONTEXT.md test.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.VIBE_CODING_CATEGORIES = [
    'Builders & Skills',
    'Whole-App Generation',
    'Checking Unread Code',
    'Iteration & Repair',
    'Prototype to Production',
];
