"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AI_GOVERNANCE_CATEGORIES = void 0;
/**
 * The five subcategories a player can draft a Responsible AI sitting from.
 * QUIZ-423.
 *
 * The bank used to carry seven free first tags across forty questions. Every
 * question now carries exactly two tags: one of these categories, which
 * drives the topic picker, and one free descriptive tag, which keeps the
 * mastery map and the topic chips informative.
 *
 * The lines are cut by what a developer must answer for when AI touches the
 * work: where the generated code came from, where the data goes, who is told
 * that AI was used, what the organization and the law require, and whom the
 * output treats unfairly. Each one passes all three tests in CONTEXT.md.
 *
 * **Bias & Fairness had no claim when it was drawn.** A probe of two queries
 * on 2026-11-11 returned a measured literature on social bias in generated
 * code and on fairness practice, so the line has a route to the gate.
 *
 * **EU AI Act was rejected as a line.** It names one statute, which is the
 * second test, and its claims are qualitative and few. Regulation sits under
 * Policy & Regulation beside workplace policy and ethics codes.
 *
 * **Ethics Codes was rejected as a line.** It is one facet of Policy &
 * Regulation: a code is one more rule an organization adopts.
 *
 * **Detection was rejected as a line.** It is one facet of Disclosure &
 * Detection: a detector is the way to learn of AI use that nobody disclosed.
 *
 * **Memorization was rejected.** It names a model mechanism, not a subject a
 * developer answers for, and it fails ADR 0003: the llm_fundamentals ledger
 * grades memorization as a property of the model (llm_fundamentals-104).
 * What memorized output costs sits under Licensing & Provenance and Privacy
 * & Data Use.
 *
 * **Copyright Ownership was rejected.** Who owns AI output is law, and the
 * ledger grades no statute text.
 *
 * **Shadow AI was rejected as a line.** It is one facet of Policy &
 * Regulation: the use that a policy does not reach.
 *
 * **Prompt Injection & Data Exfiltration was rejected.** It fails ADR 0003.
 * The ai_security ledger grades every claim whose outcome is an attack on a
 * system that runs a model.
 *
 * **Security of Generated Code was rejected.** It fails ADR 0003. The
 * security ledger owns the vulnerability rate of AI-written code.
 *
 * **AI Makes Code Unlicensed was rejected.** It states a belief, the third
 * test, and the ledger grades that belief as folklore.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.AI_GOVERNANCE_CATEGORIES = [
    'Licensing & Provenance',
    'Privacy & Data Use',
    'Disclosure & Detection',
    'Policy & Regulation',
    'Bias & Fairness',
];
