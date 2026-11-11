"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AI_SECURITY_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft an AI Security sitting from.
 * QUIZ-448.
 *
 * The bank used to carry 22 free first tags across forty questions. Every
 * question now carries exactly two tags: one of these categories, which
 * drives the topic picker, and one free descriptive tag, which keeps the
 * mastery map and the topic chips informative.
 *
 * The lines are cut by where an attacker's input enters a system that runs a
 * model: the prompt, the tools an agent calls, the data a model reads,
 * remembers or trains on, the model file itself, and the packages a model
 * recommends. The sixth line is the defense a developer puts in front of the
 * first two. Each one passes all three tests in CONTEXT.md.
 *
 * **Training Data Extraction & Membership Inference was rejected.** It fails
 * ADR 0003. The ai_governance ledger grades memorization and the extraction
 * of training data as privacy (ai_governance-01, -09, -12, -14).
 *
 * **Vulnerable Generated Code was rejected.** It fails ADR 0003. The security
 * ledger owns the security of code a developer ships, including code an
 * assistant wrote (security-48, -68, -75, -135).
 *
 * **MCP was rejected.** It names a protocol, the second test. Tool poisoning
 * and malicious servers are one facet of Agent & Tool Attacks.
 *
 * **Coding Agents was rejected.** It names a product class, the second test.
 * Attacks through project files and CI sit under Agent & Tool Attacks.
 *
 * **RAG Poisoning and Agent Memory were rejected as lines.** Each one is a
 * facet of Data & Memory Poisoning: data an attacker writes for the model to
 * read later.
 *
 * **Jailbreaks and Multimodal Injection were rejected as lines.** Each one is
 * a facet of Prompt Injection & Leakage: a route by which instructions reach
 * the model.
 *
 * **Bigger Models Are Not Safer was rejected.** It states a finding, the
 * third test. The scale claims sit under Prompt Injection & Leakage and Data &
 * Memory Poisoning.
 *
 * **Slopsquatting was renamed** Hallucinated Packages. The attack is one facet
 * of the line, and the line also holds how often and why a model invents a
 * name.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.AI_SECURITY_CATEGORIES = [
    'Prompt Injection & Leakage',
    'Injection Defenses',
    'Agent & Tool Attacks',
    'Data & Memory Poisoning',
    'Model Supply Chain',
    'Hallucinated Packages',
];
